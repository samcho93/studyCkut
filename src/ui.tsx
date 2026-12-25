import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { runCode, type RunResult } from "./compile";

export type { RunResult };

/* ---------- 작은 인라인 아이콘 ---------- */
function icon(path: ReactNode) {
  return function Icon({ size = 18 }: { size?: number }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {path}
      </svg>
    );
  };
}
export const PlayIcon = icon(<polygon points="6 3 20 12 6 21 6 3" fill="currentColor" stroke="none" />);
export const PenIcon = icon(<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />);
export const HighlighterIcon = icon(
  <>
    <path d="m9 11-6 6v3h9l3-3" />
    <path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
  </>,
);
export const EraserIcon = icon(
  <>
    <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
    <path d="M22 21H7" />
    <path d="m5 11 9 9" />
  </>,
);
export const UndoIcon = icon(
  <>
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
  </>,
);
export const TrashIcon = icon(
  <>
    <path d="M3 6h18" />
    <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  </>,
);
export const MaximizeIcon = icon(
  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />,
);
export const MinimizeIcon = icon(
  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />,
);
export const ChevronLeftIcon = icon(<path d="m15 18-6-6 6-6" />);
export const ChevronRightIcon = icon(<path d="m9 18 6-6-6-6" />);
export const CheckIcon = icon(<path d="M20 6 9 17l-5-5" />);
export const BulbIcon = icon(
  <>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5A5.5 5.5 0 1 0 7.5 11.5c.8.8 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </>,
);
export const ResetIcon = icon(
  <>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </>,
);
export const HomeIcon = icon(
  <>
    <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    <path d="M9 22v-8h6v8" />
  </>,
);
export const MousePointerIcon = icon(
  <path d="m4 3 7.5 18 2.5-7.5L21.5 11Z" />,
);

/* ---------- C 코드 구문 강조 ---------- */
const KEYWORDS = new Set([
  "if", "else", "for", "while", "do", "switch", "case", "default", "break",
  "continue", "return", "sizeof", "typedef", "struct", "const", "static",
]);
const TYPES = new Set([
  "int", "double", "float", "char", "void", "long", "short", "unsigned",
  "size_t", "FILE", "NULL",
]);

export function highlightC(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])')|(#[a-z]+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(code)) !== null) {
    const [full, com, str, chr, pre, num, word] = m;
    let cls: string | undefined;
    if (com) cls = "tok-com";
    else if (str || chr) cls = "tok-str";
    else if (pre) cls = "tok-pre";
    else if (num) cls = "tok-num";
    else if (word) {
      if (KEYWORDS.has(word)) cls = "tok-kw";
      else if (TYPES.has(word)) cls = "tok-type";
      else if (code[re.lastIndex] === "(") cls = "tok-fn";
    }
    out.push(
      cls ? (
        <span key={key++} className={cls}>
          {full}
        </span>
      ) : (
        <span key={key++}>{full}</span>
      ),
    );
  }
  return out;
}

export function CodeBlock({
  code,
  className = "text-[13px]",
  style,
}: {
  code: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <pre
      style={style}
      className={`overflow-auto rounded-xl bg-[var(--code-bg)] p-3 font-mono leading-relaxed text-[var(--code-text)] ${className}`}
    >
      {/* flex 컨테이너(슬라이드)에서는 my-auto로 세로 중앙, 넘치면 위부터 스크롤 */}
      <code className="my-auto block">{highlightC(code)}</code>
    </pre>
  );
}

/* ---------- 코드 에디터 (줄 번호 + 강조 + Tab) ---------- */
export function CodeEditor({
  value,
  onChange,
  ariaLabel,
  minHeight = 220,
}: {
  value: string;
  onChange: (v: string) => void;
  ariaLabel: string;
  minHeight?: number;
}) {
  const taRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const lines = value.split("\n").length;

  const syncScroll = () => {
    const ta = taRef.current;
    if (!ta) return;
    if (preRef.current) {
      preRef.current.scrollTop = ta.scrollTop;
      preRef.current.scrollLeft = ta.scrollLeft;
    }
    if (gutterRef.current) gutterRef.current.scrollTop = ta.scrollTop;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const ta = e.currentTarget;
    const { selectionStart: s, selectionEnd: en } = ta;
    const next = value.slice(0, s) + "    " + value.slice(en);
    onChange(next);
    requestAnimationFrame(() => {
      ta.selectionStart = ta.selectionEnd = s + 4;
    });
  };

  const shared =
    "font-mono text-[13.5px] leading-[1.55] whitespace-pre p-3 pl-2";
  return (
    <div
      className="flex overflow-hidden rounded-xl bg-[var(--code-bg)] ring-1 ring-black/20 focus-within:ring-2 focus-within:ring-[var(--accent)]"
      style={{ minHeight }}
    >
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-10 shrink-0 overflow-hidden bg-black/25 py-3 text-right font-mono text-[13.5px] leading-[1.55] text-[#6f8b94] select-none"
      >
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="pr-2">
            {i + 1}
          </div>
        ))}
      </div>
      <div className="relative min-w-0 flex-1">
        <pre
          ref={preRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden text-[var(--code-text)] ${shared}`}
        >
          <code>{highlightC(value)}</code>
          {"\n"}
        </pre>
        <textarea
          ref={taRef}
          aria-label={ariaLabel}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className={`absolute inset-0 h-full w-full resize-none bg-transparent text-transparent caret-[#ffd479] outline-none selection:bg-[#2dd4bf]/30 ${shared}`}
        />
      </div>
    </div>
  );
}

/* ---------- 실행 훅과 출력 화면 ---------- */
export function useRunCode() {
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const run = (code: string, stdin: string) => {
    setRunning(true);
    runCode(code, stdin)
      .then((data) => setResult(data))
      .catch(() =>
        setResult({
          ok: false,
          didExecute: false,
          exitCode: null,
          stdout: "",
          stderr: "",
          compileLog: "",
          execTimeMs: null,
          error: "실행 요청에 실패했어요. 잠시 후 다시 눌러 주세요.",
        }),
      )
      .finally(() => setRunning(false));
  };
  return {
    run,
    running,
    result,
    clear: () => setResult(null),
  };
}

export function OutputView({
  result,
  running,
  emptyText = "아직 실행하지 않았어요. 실행 버튼을 눌러 보세요.",
  className = "text-[13.5px]",
  style,
}: {
  result: RunResult | null;
  running: boolean;
  emptyText?: string;
  className?: string;
  style?: CSSProperties;
}) {
  if (running) {
    return (
      <div
        style={style}
        className={`flex items-center gap-[0.55em] font-mono text-[var(--code-text)] ${className}`}
      >
        <span className="inline-block h-[0.9em] w-[0.9em] shrink-0 animate-spin rounded-full border-2 border-[#2dd4bf] border-t-transparent" />
        컴파일하고 실행하는 중…
      </div>
    );
  }
  if (!result) {
    return (
      <p style={style} className={`font-mono text-[#8fb0b8] ${className}`}>
        {emptyText}
      </p>
    );
  }
  const compileFailed = !result.didExecute && !result.error;
  return (
    <div
      style={style}
      className={`space-y-[0.55em] font-mono leading-relaxed ${className}`}
    >
      {result.error && (
        <p className="rounded-[0.6em] bg-[#5b2b23] px-[0.85em] py-[0.55em] text-[#ffd9cf]">
          {result.error}
        </p>
      )}
      {compileFailed && (
        <p className="text-[#ffb59e]">
          컴파일 오류가 있어요. 아래 메시지의 줄 번호를 확인해 보세요.
        </p>
      )}
      {result.stdout && (
        <pre className="whitespace-pre-wrap break-words text-[var(--code-text)]">
          {result.stdout}
        </pre>
      )}
      {result.didExecute && !result.stdout && !result.stderr && (
        <p className="text-[#8fb0b8]">(출력 없음)</p>
      )}
      {result.stderr && (
        <pre className="whitespace-pre-wrap break-words text-[#ffb59e]">
          {result.stderr}
        </pre>
      )}
      {result.compileLog && (
        <details open={compileFailed}>
          <summary className="cursor-pointer text-[#f2b33d]">
            컴파일러 메시지 {compileFailed ? "" : "(경고)"}
          </summary>
          <pre className="mt-1 max-h-56 overflow-auto whitespace-pre-wrap break-words text-[#c9d8db]">
            {result.compileLog}
          </pre>
        </details>
      )}
      {result.didExecute && (
        <p className="text-[0.85em] text-[#6f8b94]">
          종료 코드 {result.exitCode ?? "-"}
          {result.execTimeMs != null ? ` · 실행 ${result.execTimeMs}ms` : ""}
          {" · GCC 13.2 (C17) · Wandbox"}
        </p>
      )}
    </div>
  );
}

export function RunButton({
  onClick,
  running,
  label = "실행",
  className = "text-sm",
  style,
}: {
  onClick: () => void;
  running: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={running}
      style={style}
      className={`inline-flex items-center gap-[0.45em] rounded-full bg-[var(--accent)] px-[1.15em] py-[0.55em] font-bold text-[var(--on-accent)] shadow-sm transition hover:brightness-110 disabled:opacity-50 ${className}`}
    >
      <span className="inline-flex h-[1.05em] w-[1.05em] [&>svg]:h-full [&>svg]:w-full">
        <PlayIcon size={15} />
      </span>
      {running ? "실행 중…" : label}
    </button>
  );
}
