import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { Chapter, Slide } from "./course";
import { IMAGES, CICI } from "./assets";
import { Diagram } from "./diagrams";
import {
  CodeBlock,
  OutputView,
  RunButton,
  useRunCode,
  PenIcon,
  HighlighterIcon,
  EraserIcon,
  MousePointerIcon,
  UndoIcon,
  TrashIcon,
  MaximizeIcon,
  MinimizeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./ui";

type Tool = "pointer" | "pen" | "highlighter" | "eraser";
interface Stroke {
  tool: Exclude<Tool, "pointer">;
  color: string;
  width: number;
  points: { x: number; y: number }[];
}

const PEN_COLORS = ["#e23b3b", "#2563eb", "#0f766e", "#f59e0b", "#263238"];

/* ---------- 슬라이드 채우기: 내용량(밀도)에 따른 폰트 크기 ----------
   폰트는 컨테이너 단위(cqw=슬라이드 너비 1%, cqh=높이 1%)로 지정해
   임베드·전체화면·모바일에서 같은 비율로 커지고, 내용이 적으면 크게,
   많으면 작게 맞춰 슬라이드 면적을 전체적으로 채운다.
   --fs는 모바일(세로 쌓기), --fs-md는 640px 이상 2단 배치 기준(theme.css). */
type Tier = "roomy" | "normal" | "dense";

function fsVars(fs: string, fsMd: string): CSSProperties {
  return { "--fs": fs, "--fs-md": fsMd } as CSSProperties;
}

function slideTier(slide: Slide): Tier {
  const hasVisual = !!(slide.code || slide.diagram || slide.image);
  if (!hasVisual) return "roomy";
  const lines = slide.code ? slide.code.code.split("\n").length : 0;
  const chars =
    slide.bullets.reduce((n, b) => n + b.length, 0) +
    (slide.cici?.length ?? 0);
  if (
    lines >= 15 ||
    (slide.code && (slide.diagram || slide.image)) ||
    chars > 185
  ) {
    return "dense";
  }
  return "normal";
}

const TITLE_FS: Record<Tier, [string, string]> = {
  roomy: ["max(20px,min(6.6cqw,8.4cqh))", "max(20px,min(5.4cqw,7.6cqh))"],
  normal: ["max(20px,min(6.2cqw,7.8cqh))", "max(20px,min(5cqw,7cqh))"],
  dense: ["max(19px,min(5.8cqw,7.2cqh))", "max(19px,min(4.6cqw,6.4cqh))"],
};

const BULLET_FS: Record<Tier, [string, string]> = {
  roomy: ["min(5.6cqw,5.6cqh)", "min(5cqw,4.9cqh)"],
  normal: ["min(4.7cqw,4.4cqh)", "min(4.2cqw,3.8cqh)"],
  dense: ["min(4.4cqw,4.1cqh)", "min(4cqw,3.5cqh)"],
};

/* 정리 슬라이드(항목 6개)는 2단이라 한 단계 작게,
   2배 확장으로 항목이 9개 이상인 정리·실수 슬라이드는 더 작게 */
const SUMMARY_FS: [string, string] = ["min(5.1cqw,5cqh)", "min(4.6cqw,4.5cqh)"];
const SUMMARY_FS_DENSE: [string, string] = [
  "min(4.3cqw,3.9cqh)",
  "min(3.9cqw,3.5cqh)",
];

function SlideCodeRunner({
  slide,
  shared,
  flex,
}: {
  slide: Slide;
  /** 도식/그림과 오른쪽 열을 나눠 쓰는지 */
  shared: boolean;
  flex: string;
}) {
  const { run, running, result } = useRunCode();
  if (!slide.code) return null;
  const codeLines = slide.code.code.split("\n");
  const lines = codeLines.length;
  /* 가장 긴 줄의 표시 폭: 한글 등 전각 문자는 모노스페이스에서 2칸 차지 */
  const maxChars = Math.max(
    ...codeLines.map((l) =>
      [...l].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x1100 ? 2 : 1), 0),
    ),
    1,
  );
  /* 코드 폰트: 줄 수로 높이 예산, 가장 긴 줄로 너비 예산을 나눠 맞춘다.
     예산(cqh)은 코드 박스가 차지할 슬라이드 높이 비율, 너비 계수는
     모바일 전체 너비(132) / 2단 오른쪽 열(70) 기준. */
  const codeFs = fsVars(
    `clamp(10.5px,min(${((shared ? 26 : 37) / (lines * 1.45)).toFixed(2)}cqh,${(132 / maxChars).toFixed(2)}cqw),3.4cqh)`,
    `clamp(11px,min(${((shared ? 40 : 63) / (lines * 1.45)).toFixed(2)}cqh,${(70 / maxChars).toFixed(2)}cqw),3.5cqh)`,
  );
  const chipFs = fsVars("min(3.6cqw,2.9cqh)", "min(2.2cqw,2.5cqh)");
  return (
    <div className="flex min-h-0 min-w-0 flex-col" style={{ flex }}>
      <div
        className="flex shrink-0 flex-wrap items-center gap-[0.6em]"
        style={{ ...chipFs, marginBottom: "1.4cqh" }}
      >
        <span className="fs-slide rounded-[0.5em] bg-[var(--code-bg)] px-[0.7em] py-[0.3em] font-mono font-bold text-[#ffd479]">
          {slide.code.title}
        </span>
        {slide.code.stdin !== undefined && (
          <span className="fs-slide rounded-[0.5em] bg-[var(--surface-alt)] px-[0.7em] py-[0.3em] font-mono text-[var(--dim)]">
            입력: {slide.code.stdin}
          </span>
        )}
        <RunButton
          label="예제 실행"
          running={running}
          onClick={() => run(slide.code!.code, slide.code!.stdin ?? "")}
          className="fs-slide"
          style={fsVars("min(4cqw,3.2cqh)", "min(2.4cqw,2.7cqh)")}
        />
      </div>
      <CodeBlock
        code={slide.code.code}
        className="fs-slide flex min-h-0 flex-1 flex-col rounded-[2cqh]"
        style={{ ...codeFs, padding: "0.85em 1em", lineHeight: 1.45 }}
      />
      {(result || running) && (
        <div
          className="max-h-[44%] shrink-0 overflow-auto rounded-[2cqh] bg-[var(--code-bg)]"
          style={{ marginTop: "1.6cqh", padding: "2cqh 2.4cqw" }}
        >
          <OutputView
            result={result}
            running={running}
            className="fs-slide"
            style={fsVars("min(3.9cqw,3.1cqh)", "min(2.3cqw,2.6cqh)")}
          />
        </div>
      )}
    </div>
  );
}

function CiciBubble({
  text,
  wide,
}: {
  text: string;
  /** 텍스트 전용 슬라이드의 하단 전체 너비 띠인지 */
  wide: boolean;
}) {
  const fs = wide
    ? fsVars("min(4.5cqw,3.6cqh)", "min(3.4cqw,3.25cqh)")
    : fsVars("min(4.3cqw,3.4cqh)", "min(3.1cqw,2.95cqh)");
  return (
    <div
      className="fs-slide flex w-full shrink-0 items-center gap-[0.8em]"
      style={{ ...fs, marginTop: "2.4cqh" }}
    >
      <img
        src={CICI.point}
        alt="씨씨 캐릭터"
        className={`cici-bob shrink-0 rounded-[1.1em] object-cover ring-1 ring-[var(--border)] ${
          wide
            ? "h-[min(13cqh,76px)] w-[min(13cqh,76px)] sm:h-[13cqh] sm:w-[13cqh]"
            : "h-[min(11cqh,60px)] w-[min(11cqh,60px)] sm:h-[11.5cqh] sm:w-[11.5cqh]"
        }`}
      />
      <div
        className="min-w-0 flex-1 rounded-[1.1em] rounded-tl-[0.3em] bg-[var(--surface-alt)] px-[1em] py-[0.75em] leading-[1.4]"
        style={{ wordBreak: "keep-all", overflowWrap: "break-word" }}
      >
        <span className="mb-[0.25em] block text-[0.75em] font-extrabold text-[var(--accent)]">
          씨씨의 한마디
        </span>
        {text}
      </div>
    </div>
  );
}

export function SlideDeck({ chapter }: { chapter: Chapter }) {
  const [index, setIndex] = useState(0);
  const [tool, setTool] = useState<Tool>("pointer");
  const [color, setColor] = useState(PEN_COLORS[0]!);
  const [width, setWidth] = useState(3);
  const [strokesBySlide, setStrokesBySlide] = useState<Record<number, Stroke[]>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef<Stroke | null>(null);

  const slide = chapter.slides[index] ?? chapter.slides[0]!;
  const strokes = strokesBySlide[index] ?? [];

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const all = drawingRef.current ? [...strokes, drawingRef.current] : strokes;
    for (const s of all) {
      if (s.points.length === 0) continue;
      ctx.globalCompositeOperation =
        s.tool === "eraser" ? "destination-out" : "source-over";
      ctx.strokeStyle = s.color;
      ctx.globalAlpha = s.tool === "highlighter" ? 0.35 : 1;
      ctx.lineWidth =
        (s.tool === "highlighter" ? s.width * 4 : s.tool === "eraser" ? s.width * 6 : s.width) * dpr;
      ctx.beginPath();
      const first = s.points[0]!;
      ctx.moveTo(first.x * w, first.y * h);
      if (s.points.length === 1) ctx.lineTo(first.x * w + 0.1, first.y * h + 0.1);
      for (const p of s.points.slice(1)) ctx.lineTo(p.x * w, p.y * h);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }, [strokes]);

  useEffect(() => {
    redraw();
    const stage = stageRef.current;
    if (!stage) return;
    const ro = new ResizeObserver(() => redraw());
    ro.observe(stage);
    return () => ro.disconnect();
  }, [redraw, index]);

  useEffect(() => {
    const onFs = () =>
      setIsFullscreen(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await wrapRef.current?.requestFullscreen();
    } catch {
      /* 전체화면이 막힌 환경에서는 무시 */
    }
  };

  const pos = (e: ReactPointerEvent) => {
    const rect = stageRef.current!.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (tool === "pointer") return;
    e.preventDefault();
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    drawingRef.current = { tool, color, width, points: [pos(e)] };
    redraw();
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current.points.push(pos(e));
    redraw();
  };
  const onPointerUp = () => {
    const stroke = drawingRef.current;
    if (!stroke) return;
    drawingRef.current = null;
    setStrokesBySlide((prev) => ({
      ...prev,
      [index]: [...(prev[index] ?? []), stroke],
    }));
  };

  const undo = () =>
    setStrokesBySlide((prev) => ({
      ...prev,
      [index]: (prev[index] ?? []).slice(0, -1),
    }));
  const clearSlide = () =>
    setStrokesBySlide((prev) => ({ ...prev, [index]: [] }));

  const go = (next: number) =>
    setIndex(Math.min(chapter.slides.length - 1, Math.max(0, next)));

  const tier = slideTier(slide);
  const hasVisual = !!(slide.code || slide.diagram || slide.image);
  const isSummary = !hasVisual && slide.bullets.length >= 5;
  const bulletFs = isSummary
    ? slide.bullets.length >= 9
      ? SUMMARY_FS_DENSE
      : SUMMARY_FS
    : BULLET_FS[tier];
  const diagramShared = !!(slide.diagram && (slide.code || slide.image));
  const diagramFs = diagramShared
    ? fsVars("min(4.3cqw,4cqh)", "min(2.9cqw,3.6cqh)")
    : fsVars("min(4.7cqw,4.6cqh)", "min(3.3cqw,4.3cqh)");

  const bulletList = (className: string, gap: string) => (
    <ul
      className={`fs-slide ${className}`}
      style={{ ...fsVars(bulletFs[0], bulletFs[1]), gap, lineHeight: 1.4 }}
    >
      {slide.bullets.map((b, i) => (
        <li key={i} className="flex gap-[0.45em]">
          <span
            className="mt-[0.42em] h-[0.34em] w-[0.34em] shrink-0 rounded-full"
            style={{ background: chapter.color }}
            aria-hidden="true"
          />
          <span
            className="min-w-0"
            style={{
              textWrap: "balance",
              wordBreak: "keep-all",
              overflowWrap: "break-word",
            }}
          >
            {b}
          </span>
        </li>
      ))}
    </ul>
  );

  const toolBtn = (t: Tool, label: string, icon: React.ReactNode) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={tool === t}
      title={label}
      onClick={() => setTool(t)}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition ${
        tool === t
          ? "bg-[var(--accent)] text-[var(--on-accent)]"
          : "text-[var(--dim)] hover:bg-[var(--surface-alt)]"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <div
      ref={wrapRef}
      className={`overflow-hidden rounded-3xl bg-[var(--surface)] shadow-md ring-1 ring-[var(--border)] ${
        isFullscreen ? "flex h-full flex-col" : ""
      }`}
    >
      {/* 판서 도구 모음 (상단) */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] bg-[var(--surface)] px-2 py-1.5">
        <span className="mr-1 hidden text-xs font-bold text-[var(--dim)] sm:inline">
          판서
        </span>
        {toolBtn("pointer", "포인터 (판서 끄기)", <MousePointerIcon size={17} />)}
        {toolBtn("pen", "펜", <PenIcon size={17} />)}
        {toolBtn("highlighter", "형광펜", <HighlighterIcon size={17} />)}
        {toolBtn("eraser", "지우개", <EraserIcon size={17} />)}
        <span className="mx-1 h-6 w-px bg-[var(--border)]" aria-hidden="true" />
        {PEN_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`펜 색상 ${c}`}
            aria-pressed={color === c}
            onClick={() => {
              setColor(c);
              if (tool === "pointer" || tool === "eraser") setTool("pen");
            }}
            className={`h-7 min-h-0 w-7 shrink-0 rounded-full ring-2 ring-offset-2 ring-offset-[var(--surface)] transition ${
              color === c ? "ring-[var(--accent)]" : "ring-transparent"
            }`}
            style={{ background: c }}
          />
        ))}
        <label className="ml-1 flex items-center gap-1 text-xs text-[var(--dim)]">
          굵기
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={width}
            aria-label="펜 굵기"
            onChange={(e) => setWidth(Number(e.target.value))}
            className="w-16 accent-[var(--accent)]"
          />
        </label>
        <span className="mx-1 h-6 w-px bg-[var(--border)]" aria-hidden="true" />
        <button
          type="button"
          aria-label="판서 실행 취소"
          title="실행 취소"
          onClick={undo}
          disabled={strokes.length === 0}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--dim)] transition hover:bg-[var(--surface-alt)] disabled:opacity-35"
        >
          <UndoIcon size={17} />
        </button>
        <button
          type="button"
          aria-label="이 슬라이드 판서 지우기"
          title="판서 모두 지우기"
          onClick={clearSlide}
          disabled={strokes.length === 0}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--dim)] transition hover:bg-[var(--surface-alt)] disabled:opacity-35"
        >
          <TrashIcon size={17} />
        </button>
        <div className="ml-auto flex items-center gap-1">
          <span className="mr-1 font-mono text-xs text-[var(--dim)]">
            {index + 1} / {chapter.slides.length}
          </span>
          <button
            type="button"
            aria-label={isFullscreen ? "전체화면 종료" : "전체화면으로 보기"}
            title={isFullscreen ? "전체화면 종료" : "최대 화면"}
            onClick={toggleFullscreen}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--surface-alt)] px-3 text-sm font-bold text-[var(--text)] transition hover:brightness-95"
          >
            {isFullscreen ? <MinimizeIcon size={16} /> : <MaximizeIcon size={16} />}
            {isFullscreen ? "닫기" : "최대 화면"}
          </button>
        </div>
      </div>

      {/* 슬라이드 무대 */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-label={`${chapter.title} 슬라이드 ${index + 1}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === " ") {
            e.preventDefault();
            go(index + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(index - 1);
          }
        }}
        className={`dot-grid relative overflow-hidden bg-[var(--surface)] outline-none ${
          isFullscreen ? "min-h-0 flex-1" : "h-[80dvh] sm:aspect-video sm:h-auto"
        }`}
        style={{ containerType: "size" }}
      >
        <div
          className="absolute inset-x-0 top-0"
          style={{ background: chapter.color, height: "max(6px,1.2cqh)" }}
          aria-hidden="true"
        />
        {/* 내용은 스크롤 없이 슬라이드 면적을 채운다: 본문 영역이 남은 높이를
            모두 차지하고, 항목·도식·코드 박스가 그 안에서 분산·확장된다. */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden"
          style={{ padding: "3.6cqh 4.2cqw 3.8cqh" }}
        >
          <div className="shrink-0" style={{ marginBottom: "2.4cqh" }}>
            <div
              className="fs-slide font-bold tracking-wide"
              style={{
                ...fsVars("min(3.8cqw,3cqh)", "min(2.1cqw,2.7cqh)"),
                color: chapter.color,
                marginBottom: "0.6cqh",
              }}
            >
              {chapter.title} · {index + 1}번째 슬라이드
            </div>
            <h3
              className="fs-slide font-extrabold leading-[1.14]"
              style={{
                ...fsVars(TITLE_FS[tier][0], TITLE_FS[tier][1]),
                wordBreak: "keep-all",
              }}
            >
              {slide.title}
            </h3>
          </div>

          {hasVisual ? (
            <div
              className="grid min-h-0 flex-1 grid-rows-[minmax(0,auto)_minmax(0,1fr)] sm:grid-cols-[0.92fr_1.08fr] sm:grid-rows-1"
              style={{ gap: "2.2cqh 3.4cqw" }}
            >
              <div className="flex min-h-0 flex-col">
                {bulletList(
                  "flex min-h-0 flex-1 flex-col justify-evenly",
                  "1.2cqh",
                )}
                {slide.cici && <CiciBubble text={slide.cici} wide={false} />}
              </div>
              <div
                className="flex min-h-0 min-w-0 flex-col"
                style={{ gap: "2cqh" }}
              >
                {slide.image && (
                  <div
                    className="min-h-0"
                    style={{
                      flex: slide.code
                        ? "0.85 1 0"
                        : slide.diagram
                          ? "1.05 1 0"
                          : "1 1 0",
                    }}
                  >
                    <img
                      src={IMAGES[slide.image]}
                      alt={`${slide.title} 일러스트`}
                      className="h-full w-full rounded-[2cqh] object-contain"
                    />
                  </div>
                )}
                {slide.diagram && (
                  <div
                    className="flex min-h-0 items-center justify-center rounded-[2.2cqh] bg-[var(--surface)]/80 ring-1 ring-[var(--border)]"
                    style={{ flex: "1 1 0", padding: "2.2cqh 2.4cqw" }}
                  >
                    <div className="fs-slide w-full" style={diagramFs}>
                      <Diagram kind={slide.diagram} />
                    </div>
                  </div>
                )}
                {slide.code && (
                  <SlideCodeRunner
                    key={index}
                    slide={slide}
                    shared={!!(slide.diagram || slide.image)}
                    flex={
                      slide.diagram || slide.image ? "1.45 1 0" : "1 1 0"
                    }
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col">
              {isSummary
                ? bulletList(
                    "grid min-h-0 flex-1 content-evenly sm:grid-cols-2",
                    "1.6cqh 3.4cqw",
                  )
                : bulletList(
                    "flex min-h-0 flex-1 flex-col justify-evenly",
                    "1.6cqh",
                  )}
              {slide.cici && <CiciBubble text={slide.cici} wide />}
            </div>
          )}
        </div>
        <canvas
          ref={canvasRef}
          aria-label="판서 캔버스"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="absolute inset-0 h-full w-full"
          style={{
            pointerEvents: tool === "pointer" ? "none" : "auto",
            touchAction: tool === "pointer" ? "auto" : "none",
            cursor: tool === "pointer" ? "default" : "crosshair",
          }}
        />
      </div>

      {/* 슬라이드 이동 */}
      <div className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 pb-safe">
        <button
          type="button"
          aria-label="이전 슬라이드"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-bold transition hover:bg-[var(--surface-alt)] disabled:opacity-35"
        >
          <ChevronLeftIcon size={18} /> 이전
        </button>
        <div className="flex-1 text-center text-sm font-bold text-[var(--dim)] sm:hidden">
          {index + 1} / {chapter.slides.length}
        </div>
        <div className="hidden flex-1 flex-wrap justify-center gap-1 sm:flex sm:gap-1.5">
          {chapter.slides.map((s, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}번째 슬라이드: ${s.title}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="h-8 min-w-0 rounded-full px-[3px] sm:px-2"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  i === index ? "w-7" : "w-2.5 opacity-40"
                }`}
                style={{ background: chapter.color }}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="다음 슬라이드"
          onClick={() => go(index + 1)}
          disabled={index === chapter.slides.length - 1}
          className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm font-bold transition hover:bg-[var(--surface-alt)] disabled:opacity-35"
        >
          다음 <ChevronRightIcon size={18} />
        </button>
      </div>
    </div>
  );
}
