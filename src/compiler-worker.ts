// 내장 C 컴파일러 워커: Clang 22(WebAssembly, YoWASP)를 CDN에서 한 번
// 내려받아 브라우저 캐시에 두고, 이 워커 안에서 컴파일·실행합니다.
// 작성한 코드는 외부로 전송되지 않습니다. 컴파일 결과(wasm32-wasi)는
// @bjorn3/browser_wasi_shim의 메모리 파일시스템 위에서 실행됩니다.

// 주 CDN(jsDelivr)이 막히면 같은 패키지를 unpkg에서 받습니다.
const CDN_SOURCES = [
  {
    clang:
      "https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20695-13/gen/bundle.js",
    shim: "https://cdn.jsdelivr.net/npm/@bjorn3/browser_wasi_shim@0.4.2/dist/index.js",
  },
  {
    clang: "https://unpkg.com/@yowasp/clang@22.0.0-git20695-13/gen/bundle.js",
    shim: "https://unpkg.com/@bjorn3/browser_wasi_shim@0.4.2/dist/index.js",
  },
];

interface RunResult {
  ok: boolean;
  didExecute: boolean;
  exitCode: number | null;
  stdout: string;
  stderr: string;
  compileLog: string;
  execTimeMs: number | null;
  error: string | null;
}

type Tree = { [name: string]: Tree | string | Uint8Array };
type ClangCommand = (
  args: string[] | null,
  files?: Tree,
  options?: {
    stdout?: (bytes: Uint8Array | null) => void;
    stderr?: (bytes: Uint8Array | null) => void;
    decodeASCII?: boolean;
    fetchProgress?: (event: {
      totalLength: number;
      doneLength: number;
    }) => void;
  },
) => Promise<Tree>;

interface ClangModule {
  commands: { clang: ClangCommand };
}

interface ShimModule {
  WASI: new (
    args: string[],
    env: string[],
    fds: unknown[],
    options?: { debug?: boolean },
  ) => {
    wasiImport: WebAssembly.ModuleImports;
    start: (instance: WebAssembly.Instance) => number;
  };
  File: new (data: Uint8Array) => unknown;
  OpenFile: new (file: unknown) => unknown;
  ConsoleStdout: new (write: (bytes: Uint8Array) => void) => unknown;
  PreopenDirectory: new (name: string, contents: Map<string, unknown>) => unknown;
}

const scope = self as unknown as {
  postMessage: (message: unknown) => void;
  onmessage: ((event: MessageEvent) => void) | null;
};

let toolchainPromise: Promise<{ clang: ClangModule; shim: ShimModule }> | null =
  null;

function loadToolchain(): Promise<{ clang: ClangModule; shim: ShimModule }> {
  if (!toolchainPromise) {
    toolchainPromise = (async () => {
      let lastError: unknown = null;
      for (const source of CDN_SOURCES) {
        try {
          const [clang, shim] = (await Promise.all([
            import(/* @vite-ignore */ source.clang),
            import(/* @vite-ignore */ source.shim),
          ])) as [ClangModule, ShimModule];
          // args=null 호출은 컴파일러 리소스(llvm.core.wasm 등)만 내려받습니다.
          // 첫 다운로드 진행률을 메인 스레드로 보냅니다.
          await clang.commands.clang(null, {}, {
            fetchProgress: ({ totalLength, doneLength }) => {
              scope.postMessage({
                type: "progress",
                percent:
                  totalLength > 0
                    ? Math.min(
                        100,
                        Math.floor((100 * doneLength) / totalLength),
                      )
                    : null,
              });
            },
          });
          return { clang, shim };
        } catch (e) {
          lastError = e;
        }
      }
      throw lastError instanceof Error
        ? lastError
        : new Error("컴파일러를 내려받지 못했어요.");
    })();
    // 실패하면 다음 시도에서 다시 받을 수 있게 비웁니다.
    toolchainPromise.catch(() => {
      toolchainPromise = null;
    });
  }
  return toolchainPromise;
}

function collect() {
  const chunks: Uint8Array[] = [];
  return {
    write: (bytes: Uint8Array | null) => {
      if (bytes) chunks.push(new Uint8Array(bytes));
    },
    text: () => {
      const total = chunks.reduce((n, c) => n + c.length, 0);
      const all = new Uint8Array(total);
      let offset = 0;
      for (const chunk of chunks) {
        all.set(chunk, offset);
        offset += chunk.length;
      }
      return new TextDecoder().decode(all);
    },
  };
}

async function compileAndRun(code: string, stdin: string): Promise<RunResult> {
  const { clang, shim } = await loadToolchain();

  const compileOut = collect();
  const compileErr = collect();
  let wasm: Uint8Array;
  try {
    const files = await clang.commands.clang(
      [
        "-std=c17",
        "-Wall",
        "-Wextra",
        "-fno-color-diagnostics",
        "main.c",
        "-lm",
        "-o",
        "main.wasm",
      ],
      { "main.c": code },
      {
        stdout: compileOut.write,
        stderr: compileErr.write,
        decodeASCII: false,
      },
    );
    const output = files["main.wasm"];
    if (!(output instanceof Uint8Array)) {
      throw new Error("컴파일 결과 파일을 만들지 못했어요.");
    }
    wasm = output;
  } catch (e) {
    const compileLog = (compileOut.text() + compileErr.text()).trimEnd();
    if (compileLog) {
      return {
        ok: false,
        didExecute: false,
        exitCode: null,
        stdout: "",
        stderr: "",
        compileLog,
        execTimeMs: null,
        error: null,
      };
    }
    throw e;
  }
  const compileLog = (compileOut.text() + compileErr.text()).trimEnd();

  scope.postMessage({ type: "phase", phase: "running" });

  const stdout = collect();
  const stderr = collect();
  const wasi = new shim.WASI(
    ["main"],
    [],
    [
      new shim.OpenFile(new shim.File(new TextEncoder().encode(stdin))),
      new shim.ConsoleStdout(stdout.write),
      new shim.ConsoleStdout(stderr.write),
      // 파일 입출력 챕터용 메모리 파일시스템 (실행이 끝나면 사라짐)
      new shim.PreopenDirectory(".", new Map()),
    ],
    { debug: false },
  );
  const startedAt = performance.now();
  let exitCode: number | null = null;
  let trapNote = "";
  try {
    const module = await WebAssembly.compile(wasm as BufferSource);
    const instance = await WebAssembly.instantiate(module, {
      wasi_snapshot_preview1: wasi.wasiImport,
    });
    exitCode = wasi.start(instance);
  } catch {
    trapNote =
      "(프로그램이 비정상 종료됐어요. 0으로 나누기나 잘못된 메모리 접근이 없는지 확인해 보세요)";
  }
  const execTimeMs = Math.max(0, Math.round(performance.now() - startedAt));
  return {
    ok: exitCode === 0,
    didExecute: true,
    exitCode,
    stdout: stdout.text().replace(/\n$/, ""),
    stderr: [stderr.text().trimEnd(), trapNote].filter(Boolean).join("\n"),
    compileLog,
    execTimeMs,
    error: null,
  };
}

// 실행 요청은 한 번에 하나씩 처리합니다.
let queue: Promise<void> = Promise.resolve();

scope.onmessage = (event: MessageEvent) => {
  const data = event.data as
    | { type: "preload" }
    | { type: "run"; id: number; code: string; stdin: string };
  if (data.type === "preload") {
    loadToolchain().then(
      () => scope.postMessage({ type: "ready" }),
      (e: unknown) =>
        scope.postMessage({
          type: "load-error",
          message: e instanceof Error ? e.message : String(e),
        }),
    );
    return;
  }
  if (data.type === "run") {
    const { id, code, stdin } = data;
    queue = queue.then(async () => {
      try {
        const result = await compileAndRun(code, stdin);
        scope.postMessage({ type: "result", id, result });
      } catch (e) {
        scope.postMessage({
          type: "result",
          id,
          result: {
            ok: false,
            didExecute: false,
            exitCode: null,
            stdout: "",
            stderr: "",
            compileLog: "",
            execTimeMs: null,
            error:
              "내장 컴파일러를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요." +
              (e instanceof Error && e.message ? ` (${e.message})` : ""),
          } satisfies RunResult,
        });
      }
    });
  }
};
