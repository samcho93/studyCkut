// 내장 C 컴파일러(Clang 22, WebAssembly) 실행 관리.
// 컴파일러 본체는 CDN에서 한 번 내려받아 브라우저 캐시에 두고,
// Web Worker 안에서 컴파일·실행합니다. 작성한 코드와 입력값은
// 외부로 전송되지 않습니다.

export interface RunResult {
  ok: boolean;
  didExecute: boolean;
  exitCode: number | null;
  stdout: string;
  stderr: string;
  compileLog: string;
  execTimeMs: number | null;
  error: string | null;
}

export interface CompilerStatus {
  state: "idle" | "loading" | "ready" | "error";
  /** 첫 다운로드 진행률(0~100). 알 수 없으면 null */
  percent: number | null;
}

const RUN_TIMEOUT_MS = 5000;

let status: CompilerStatus = { state: "idle", percent: null };
const listeners = new Set<(status: CompilerStatus) => void>();

function setStatus(next: CompilerStatus) {
  status = next;
  for (const listener of listeners) listener(status);
}

export function subscribeCompilerStatus(
  listener: (status: CompilerStatus) => void,
): () => void {
  listeners.add(listener);
  listener(status);
  return () => {
    listeners.delete(listener);
  };
}

interface PendingRun {
  resolve: (result: RunResult) => void;
  runTimer: ReturnType<typeof setTimeout> | null;
}

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, PendingRun>();
// 실행은 한 번에 하나씩만 워커에 보냅니다.
let runQueue: Promise<void> = Promise.resolve();

function errorResult(error: string): RunResult {
  return {
    ok: false,
    didExecute: false,
    exitCode: null,
    stdout: "",
    stderr: "",
    compileLog: "",
    execTimeMs: null,
    error,
  };
}

function ensureWorker(): Worker {
  if (worker) return worker;
  const created = new Worker(new URL("./compiler-worker.js", import.meta.url), {
    type: "module",
  });
  created.onmessage = (event: MessageEvent) => {
    const data = event.data as
      | { type: "progress"; percent: number | null }
      | { type: "ready" }
      | { type: "load-error"; message: string }
      | { type: "phase"; phase: "running" }
      | { type: "result"; id: number; result: RunResult };
    if (data.type === "progress") {
      if (status.state !== "ready") {
        setStatus({ state: "loading", percent: data.percent });
      }
    } else if (data.type === "ready") {
      setStatus({ state: "ready", percent: 100 });
    } else if (data.type === "load-error") {
      setStatus({ state: "error", percent: null });
      // 다음 시도에서 워커를 새로 만들어 다시 받습니다.
      created.terminate();
      if (worker === created) worker = null;
    } else if (data.type === "phase") {
      // 프로그램 실행 단계부터 5초 제한을 겁니다.
      for (const [id, run] of pending) {
        if (run.runTimer) continue;
        run.runTimer = setTimeout(() => {
          pending.delete(id);
          created.terminate();
          if (worker === created) worker = null;
          setStatus({ state: "idle", percent: null });
          // 캐시된 컴파일러로 워커를 다시 준비해 둡니다.
          preloadCompiler();
          run.resolve(
            errorResult(
              "실행 시간이 5초를 넘어 중단됐어요. 무한 반복문이 없는지 확인하고 다시 실행해 주세요.",
            ),
          );
        }, RUN_TIMEOUT_MS);
      }
    } else if (data.type === "result") {
      const run = pending.get(data.id);
      if (run) {
        pending.delete(data.id);
        if (run.runTimer) clearTimeout(run.runTimer);
        if (status.state !== "ready") {
          setStatus({ state: "ready", percent: 100 });
        }
        run.resolve(data.result);
      }
    }
  };
  created.onerror = () => {
    created.terminate();
    if (worker === created) worker = null;
    setStatus({ state: "error", percent: null });
    for (const [id, run] of pending) {
      pending.delete(id);
      if (run.runTimer) clearTimeout(run.runTimer);
      run.resolve(
        errorResult(
          "내장 컴파일러를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 실행해 주세요.",
        ),
      );
    }
  };
  worker = created;
  return created;
}

/** 페이지 진입 시 컴파일러를 미리 내려받습니다. */
export function preloadCompiler(): void {
  if (status.state === "loading" || status.state === "ready") return;
  setStatus({ state: "loading", percent: null });
  ensureWorker().postMessage({ type: "preload" });
}

export function runCode(code: string, stdin: string): Promise<RunResult> {
  const task = runQueue.then(
    () =>
      new Promise<RunResult>((resolve) => {
        if (status.state !== "ready") {
          setStatus({ state: "loading", percent: status.percent });
        }
        const id = nextId++;
        pending.set(id, { resolve, runTimer: null });
        ensureWorker().postMessage({ type: "run", id, code, stdin });
      }),
  );
  runQueue = task.then(
    () => undefined,
    () => undefined,
  );
  return task;
}
