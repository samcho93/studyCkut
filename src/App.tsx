import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CHAPTERS,
  TOTAL_EXERCISES,
  type Chapter,
  type Exercise,
} from "./course";
import { IMAGES, CICI } from "./assets";
import { SlideDeck } from "./SlideDeck";
import {
  preloadCompiler,
  subscribeCompilerStatus,
  type CompilerStatus,
} from "./compile";
import { Diagram } from "./diagrams";
import {
  CodeBlock,
  CodeEditor,
  OutputView,
  RunButton,
  useRunCode,
  CheckIcon,
  BulbIcon,
  ResetIcon,
  HomeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./ui";

interface ProgressRow {
  chapterId: string;
  passed: boolean;
  draftCode: string;
  attempts: number;
}

/* 진행 기록·작성 중 코드는 이 브라우저의 localStorage에 저장됩니다. */
const PROGRESS_STORAGE_KEY = "studyCkut-progress-v1";

type SaveProgress = (
  chapterId: string,
  args: { draftCode: string; passed?: boolean; countAttempt?: boolean },
) => void;

function loadProgress(): ProgressRow[] {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is ProgressRow =>
        typeof r === "object" &&
        r !== null &&
        typeof (r as ProgressRow).chapterId === "string" &&
        typeof (r as ProgressRow).draftCode === "string",
    );
  } catch {
    return [];
  }
}

/* 실습 진행 기록 키: "챕터id:실습id". 확장 전 실습은 기존 챕터 id 기록을 이어받는다. */
function exerciseKey(chapterId: string, exerciseId: string): string {
  return `${chapterId}:${exerciseId}`;
}

function getExerciseProgress(
  progressMap: Map<string, ProgressRow>,
  chapter: Chapter,
  exercise: Exercise,
): ProgressRow | undefined {
  return (
    progressMap.get(exerciseKey(chapter.id, exercise.id)) ??
    (exercise.legacy ? progressMap.get(chapter.id) : undefined)
  );
}

function chapterPassedCount(
  progressMap: Map<string, ProgressRow>,
  chapter: Chapter,
): number {
  return chapter.exercises.filter(
    (ex) => getExerciseProgress(progressMap, chapter, ex)?.passed,
  ).length;
}

const LEVEL_STYLE: Record<Exercise["level"], string> = {
  기초: "bg-[#e2f5ec] text-[#14532d] ring-[#2f9e6e]/50",
  기본: "bg-[#e0f2fe] text-[#075985] ring-[#4aa8d8]/50",
  응용: "bg-[#fff3d6] text-[#8a5a00] ring-[#f2b33d]/60",
  도전: "bg-[#fdecec] text-[#7f1d2d] ring-[#e0567a]/50",
};

function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

/* ---------- 예제 실행 패널 ---------- */
function ExamplePanel({ chapter }: { chapter: Chapter }) {
  const [code, setCode] = useState(chapter.example.code);
  const [stdin, setStdin] = useState(chapter.example.stdin ?? "");
  const { run, running, result } = useRunCode();
  return (
    <section aria-label={chapter.example.title} className="rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-5">
      <h3 className="text-lg font-extrabold">{chapter.example.title}</h3>
      <p className="mt-1 text-sm text-[var(--dim)]">{chapter.example.desc}</p>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div>
          <CodeEditor
            value={code}
            onChange={setCode}
            ariaLabel="예제 코드 편집기"
            minHeight={200}
          />
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <RunButton running={running} onClick={() => run(code, stdin)} />
            <button
              type="button"
              onClick={() => setCode(chapter.example.code)}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-2 text-sm font-bold"
            >
              <ResetIcon size={15} /> 원래 코드로
            </button>
            {chapter.example.stdin !== undefined && (
              <label className="flex items-center gap-1.5 text-sm text-[var(--dim)]">
                입력
                <input
                  aria-label="예제 입력값"
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  className="w-28 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono text-sm text-[var(--text)] outline-none ring-1 ring-[var(--border)] focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>
            )}
          </div>
        </div>
        <div className="flex min-h-40 flex-col rounded-xl bg-[var(--code-bg)] p-3.5">
          <div className="mb-2 text-xs font-bold tracking-wide text-[#8fb0b8]">
            출력 화면
          </div>
          <OutputView result={result} running={running} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 실습 과제 패널 (하단 에디터 + 우측 출력 + 채점) ---------- */
function ExercisePanel({
  chapter,
  exercise,
  progress,
  onSave,
}: {
  chapter: Chapter;
  exercise: Exercise;
  progress: ProgressRow | undefined;
  onSave: SaveProgress;
}) {
  const initial =
    progress && progress.draftCode.trim() ? progress.draftCode : exercise.starter;
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState(exercise.stdin);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [verdict, setVerdict] = useState<"pass" | "fail" | null>(
    progress?.passed ? "pass" : null,
  );
  const { run, running, result, clear } = useRunCode();
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gradedFor = useRef<string | null>(null);

  const save = {
    mutate: (args: {
      draftCode: string;
      passed?: boolean;
      countAttempt?: boolean;
    }) => onSave(exerciseKey(chapter.id, exercise.id), args),
  };

  const onCodeChange = (v: string) => {
    setCode(v);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => save.mutate({ draftCode: v }), 900);
  };

  // 채점: 실행 결과가 나오면 기대 출력과 비교
  useEffect(() => {
    if (!result || running) return;
    const key = `${result.stdout}|${result.exitCode}|${result.didExecute}`;
    if (gradedFor.current === key) return;
    gradedFor.current = key;
    const pass =
      result.didExecute &&
      normalizeOutput(result.stdout) === normalizeOutput(exercise.expected);
    setVerdict(pass ? "pass" : "fail");
    save.mutate({ draftCode: code, passed: pass, countAttempt: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, running]);

  return (
    <section
      aria-label={exercise.title}
      className="overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-2 ring-[var(--accent)]/40"
    >
      <div className="flex flex-wrap items-center gap-2 bg-[var(--accent)] px-4 py-3 text-[var(--on-accent)] sm:px-5">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ring-1 ${LEVEL_STYLE[exercise.level]}`}
        >
          {exercise.level}
        </span>
        <h3 className="text-lg font-extrabold">{exercise.title}</h3>
        {(progress?.passed || verdict === "pass") && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-xs font-bold">
            <CheckIcon size={13} /> 통과 완료
          </span>
        )}
        {progress && progress.attempts > 0 && (
          <span className="text-xs opacity-80">채점 {progress.attempts}회</span>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed">
          {exercise.task}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            aria-expanded={showHint}
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-[#fff3d6] px-3 py-1.5 text-sm font-bold text-[#8a5a00] ring-1 ring-[#f2b33d]/60"
          >
            <BulbIcon size={15} /> {showHint ? "힌트 닫기" : "힌트 보기"}
          </button>
          <button
            type="button"
            onClick={() => {
              setCode(exercise.starter);
              setVerdict(progress?.passed ? "pass" : null);
              clear();
              save.mutate({ draftCode: exercise.starter });
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold"
          >
            <ResetIcon size={15} /> 처음 코드로 되돌리기
          </button>
          <button
            type="button"
            aria-expanded={showSolution}
            onClick={() => setShowSolution((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold"
          >
            {showSolution ? "모범 답안 닫기" : "모범 답안 보기"}
          </button>
        </div>
        {showHint && (
          <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-[#fff8e6] p-3 ring-1 ring-[#f2b33d]/50">
            <img
              src={CICI.think}
              alt="생각하는 씨씨"
              className="h-12 w-12 shrink-0 rounded-xl object-cover"
            />
            <p className="text-sm leading-relaxed text-[#6b4e00]">
              <span className="font-extrabold">씨씨의 힌트: </span>
              {exercise.hint}
            </p>
          </div>
        )}
        {showSolution && (
          <div className="mt-3">
            <div className="mb-1.5 text-sm font-extrabold">모범 답안</div>
            <CodeBlock code={exercise.solution} />
          </div>
        )}

        {/* 하단 에디터(좌) + 출력(우) */}
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-sm font-extrabold">내 코드 에디터</span>
              <span className="font-mono text-xs text-[var(--dim)]">
                main.c · 자동 저장됨
              </span>
            </div>
            <CodeEditor
              value={code}
              onChange={onCodeChange}
              ariaLabel="실습 코드 에디터"
              minHeight={260}
            />
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <RunButton
                label="실행하고 채점하기"
                running={running}
                onClick={() => {
                  gradedFor.current = null;
                  run(code, stdin);
                }}
              />
              <label className="flex items-center gap-1.5 text-sm text-[var(--dim)]">
                입력
                <input
                  aria-label="실습 입력값"
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="(없음)"
                  className="w-28 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 font-mono text-sm text-[var(--text)] outline-none ring-1 ring-[var(--border)] focus:ring-2 focus:ring-[var(--accent)]"
                />
              </label>
            </div>
          </div>
          <div>
            <div className="mb-1.5 text-sm font-extrabold">출력 화면</div>
            <div className="flex min-h-[260px] flex-col rounded-xl bg-[var(--code-bg)] p-3.5">
              <OutputView
                result={result}
                running={running}
                emptyText="코드를 작성하고 '실행하고 채점하기'를 눌러 보세요."
              />
            </div>
            {verdict === "pass" && result && (
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#e2f5ec] p-3 ring-1 ring-[#2f9e6e]/50">
                <img
                  src={CICI.cheer}
                  alt="축하하는 씨씨"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <p className="text-sm font-bold text-[#14532d]">
                  정답이에요! 기대 출력과 정확히 일치해요. 다음 실습으로
                  넘어가도 좋아요.
                </p>
              </div>
            )}
            {verdict === "fail" && result && (
              <div className="mt-3 rounded-2xl bg-[#fdecec] p-3 ring-1 ring-[#e0567a]/40">
                <p className="text-sm font-bold text-[#7f1d2d]">
                  아직 기대 출력과 달라요. 아래와 비교해 보세요.
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-bold text-[#7f1d2d]">
                      기대 출력
                    </div>
                    <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-2 font-mono text-[13px] text-[#263238]">
                      {exercise.expected}
                    </pre>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#7f1d2d]">
                      내 출력
                    </div>
                    <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-2 font-mono text-[13px] text-[#263238]">
                      {result.stdout.trim() || "(출력 없음)"}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 실습 목록 (난이도 단계 선택) ---------- */
function ExercisesSection({
  chapter,
  progressMap,
  onSave,
}: {
  chapter: Chapter;
  progressMap: Map<string, ProgressRow>;
  onSave: SaveProgress;
}) {
  const passed = chapterPassedCount(progressMap, chapter);
  const firstUnpassed = chapter.exercises.findIndex(
    (ex) => !getExerciseProgress(progressMap, chapter, ex)?.passed,
  );
  const [selected, setSelected] = useState(
    firstUnpassed === -1 ? 0 : firstUnpassed,
  );
  const exercise = chapter.exercises[selected] ?? chapter.exercises[0]!;
  return (
    <section aria-label="실습 과제 목록" className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h3 className="text-xl font-extrabold">
          실습 과제 {chapter.exercises.length}개
          <span className="ml-2 text-sm font-bold text-[var(--dim)]">
            기초부터 도전까지 · {passed}/{chapter.exercises.length} 통과
          </span>
        </h3>
        {passed === chapter.exercises.length && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e2f5ec] px-3 py-1 text-sm font-bold text-[#14532d] ring-1 ring-[#2f9e6e]/50">
            <CheckIcon size={14} /> 이 챕터 실습 완주!
          </span>
        )}
      </div>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {chapter.exercises.map((ex, i) => {
          const p = getExerciseProgress(progressMap, chapter, ex);
          const active = i === selected;
          return (
            <li key={ex.id}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-pressed={active}
                aria-label={`실습 ${i + 1} ${ex.level} ${ex.title}${p?.passed ? " (통과)" : ""}`}
                className={`flex h-full w-full flex-col items-start gap-1.5 rounded-2xl p-3 text-left ring-1 transition ${
                  active
                    ? "bg-[var(--surface)] shadow-md ring-2 ring-[var(--accent)]"
                    : "bg-[var(--surface)] ring-[var(--border)] hover:shadow-sm"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ring-1 ${LEVEL_STYLE[ex.level]}`}
                  >
                    {ex.level}
                  </span>
                  {p?.passed && (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#2f9e6e]">
                      <CheckIcon size={12} /> 통과
                    </span>
                  )}
                  {!p?.passed && p && p.attempts > 0 && (
                    <span className="text-[11px] font-bold text-[var(--dim)]">
                      채점 {p.attempts}회
                    </span>
                  )}
                </span>
                <span className="text-sm font-extrabold leading-snug">
                  {i + 1}. {ex.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <ExercisePanel
        key={`${chapter.id}:${exercise.id}`}
        chapter={chapter}
        exercise={exercise}
        progress={getExerciseProgress(progressMap, chapter, exercise)}
        onSave={onSave}
      />
    </section>
  );
}

/* ---------- 강의 본문 ---------- */
function LectureSectionView({ chapter }: { chapter: Chapter }) {
  return (
    <section
      aria-label="강의 본문"
      className="rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-6"
    >
      <h3 className="text-xl font-extrabold">강의 본문</h3>
      <div className="mt-4 space-y-7">
        {chapter.lecture.map((section, i) => (
          <article key={section.heading}>
            <h4 className="flex items-center gap-2 text-lg font-extrabold">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white"
                style={{ background: chapter.color }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              {section.heading}
            </h4>
            <div
              className={`mt-2.5 grid gap-4 ${
                section.code || section.diagram || section.image
                  ? "lg:grid-cols-[1.25fr_1fr]"
                  : ""
              }`}
            >
              <div className="space-y-2.5">
                {section.body.map((p, j) => (
                  <p key={j} className="leading-relaxed text-[15px]">
                    {p}
                  </p>
                ))}
              </div>
              {(section.code || section.diagram || section.image) && (
                <div className="min-w-0 space-y-3">
                  {section.image && (
                    <img
                      src={IMAGES[section.image]}
                      alt={`${section.heading} 일러스트`}
                      className="mx-auto max-h-56 w-auto rounded-2xl object-contain"
                    />
                  )}
                  {section.diagram && (
                    <div className="rounded-2xl bg-[var(--surface-alt)]/60 p-3 text-sm ring-1 ring-[var(--border)]">
                      <Diagram kind={section.diagram} />
                    </div>
                  )}
                  {section.code && (
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[var(--code-bg)] px-2 py-0.5 font-mono text-xs font-bold text-[#ffd479]">
                          {section.code.title}
                        </span>
                        {section.code.stdin !== undefined && (
                          <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-xs text-[var(--dim)]">
                            입력: {section.code.stdin}
                          </span>
                        )}
                      </div>
                      <CodeBlock code={section.code.code} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 흔한 실수와 주의점 ---------- */
function PitfallsView({ chapter }: { chapter: Chapter }) {
  return (
    <section
      aria-label="흔한 실수와 주의점"
      className="rounded-3xl bg-[#fff8e6] p-4 ring-1 ring-[#f2b33d]/50 sm:p-5"
    >
      <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#6b4e00]">
        <BulbIcon size={19} /> 흔한 실수와 주의점
      </h3>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {chapter.pitfalls.map((p) => (
          <li
            key={p.title}
            className="rounded-2xl bg-white/70 p-3.5 ring-1 ring-[#f2b33d]/40"
          >
            <div className="font-extrabold text-[#7f1d2d]">{p.title}</div>
            <p className="mt-1 text-sm leading-relaxed text-[#5c4a12]">
              {p.desc}
            </p>
            <p className="mt-2 flex gap-1.5 text-sm font-bold text-[#14532d]">
              <span className="mt-0.5 shrink-0">
                <CheckIcon size={14} />
              </span>
              {p.fix}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 챕터 화면 ---------- */
function ChapterView({
  chapter,
  index,
  progressMap,
  onSave,
  onNavigate,
  onHome,
}: {
  chapter: Chapter;
  index: number;
  progressMap: Map<string, ProgressRow>;
  onSave: SaveProgress;
  onNavigate: (i: number) => void;
  onHome: () => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <button
          type="button"
          onClick={onHome}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-3 py-1.5 text-sm font-bold ring-1 ring-[var(--border)]"
        >
          <HomeIcon size={15} /> 학습 지도
        </button>
        <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span
            className="rounded-full px-3 py-1 text-sm font-extrabold text-white"
            style={{ background: chapter.color }}
          >
            {index + 1}챕터
          </span>
          <h2 className="text-3xl font-extrabold leading-tight">
            {chapter.title}
          </h2>
          <span className="pb-1 text-[var(--dim)]">{chapter.subtitle}</span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {chapter.goals.map((g) => (
            <li
              key={g}
              className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-[13px] font-semibold ring-1 ring-[var(--border)]"
            >
              {g}
            </li>
          ))}
        </ul>
      </div>

      <SlideDeck key={chapter.id} chapter={chapter} />

      <LectureSectionView chapter={chapter} />

      {/* 씨씨의 상세 설명 */}
      <section
        aria-label={chapter.ciciDetail.title}
        className="rounded-3xl bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--border)] sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="shrink-0 text-center">
            <img
              src={CICI[chapter.ciciDetail.pose]}
              alt="씨씨 캐릭터"
              className="cici-bob mx-auto h-36 w-36 rounded-3xl object-cover ring-1 ring-[var(--border)]"
            />
            <div className="mt-1.5 text-sm font-extrabold text-[var(--accent)]">
              안내 고양이 씨씨
            </div>
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold">{chapter.ciciDetail.title}</h3>
            {chapter.ciciDetail.paragraphs.map((p, i) => (
              <p key={i} className="mt-2.5 leading-relaxed text-[15px]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <PitfallsView chapter={chapter} />

      <ExamplePanel key={`ex-${chapter.id}`} chapter={chapter} />
      <ExercisesSection
        key={`tasks-${chapter.id}`}
        chapter={chapter}
        progressMap={progressMap}
        onSave={onSave}
      />

      {/* 핵심 정리 + 이동 */}
      <section
        aria-label="핵심 정리"
        className="rounded-3xl p-4 ring-1 ring-[var(--border)] sm:p-5"
        style={{ background: "var(--surface-alt)" }}
      >
        <h3 className="font-extrabold">{index + 1}챕터 핵심 정리</h3>
        <ul className="mt-2 space-y-1.5">
          {chapter.summary.map((s) => (
            <li key={s} className="flex gap-2 text-[15px]">
              <span className="mt-0.5 text-[var(--accent)]">
                <CheckIcon size={16} />
              </span>
              {s}
            </li>
          ))}
        </ul>
      </section>
      <nav aria-label="챕터 이동" className="flex items-center justify-between gap-2 pb-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => onNavigate(index - 1)}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-4 py-2.5 font-bold ring-1 ring-[var(--border)] disabled:opacity-35"
        >
          <ChevronLeftIcon size={17} /> 이전 챕터
        </button>
        {index < CHAPTERS.length - 1 ? (
          <button
            type="button"
            onClick={() => onNavigate(index + 1)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]"
          >
            다음 챕터: {CHAPTERS[index + 1]!.title}
            <ChevronRightIcon size={17} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2.5 font-bold text-[var(--on-accent)]"
          >
            <HomeIcon size={16} /> 학습 지도로 돌아가기
          </button>
        )}
      </nav>
    </div>
  );
}

/* ---------- 홈: 학습 지도 ---------- */
function HomeView({
  progressMap,
  onOpen,
}: {
  progressMap: Map<string, ProgressRow>;
  onOpen: (i: number) => void;
}) {
  const passedCount = CHAPTERS.reduce(
    (n, c) => n + chapterPassedCount(progressMap, c),
    0,
  );
  const nextIndex = CHAPTERS.findIndex(
    (c) => chapterPassedCount(progressMap, c) < c.exercises.length,
  );
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]">
        <img
          src={IMAGES.hero}
          alt="씨씨와 컴퓨터가 있는 아기자기한 공부방 일러스트"
          className="aspect-[16/8] w-full object-cover sm:aspect-[16/6]"
        />
        <div className="p-4 sm:p-6">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            씨씨와 함께하는 C언어 여행
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-[var(--dim)]">
            슬라이드를 넘기며 배우고, 판서로 표시하고, 그 자리에서 코드를
            실행해 보세요. 챕터마다 강의 본문 6절과 기초부터 도전까지 실습
            과제 10개가 기다리고 있어요. 모든 코드는 브라우저에 내장된
            실제 Clang 컴파일러로 컴파일되어 실행됩니다.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpen(nextIndex === -1 ? 0 : nextIndex)}
              className="rounded-full bg-[var(--accent)] px-5 py-2.5 font-extrabold text-[var(--on-accent)] shadow-sm transition hover:brightness-110"
            >
              {passedCount === 0
                ? "1챕터부터 시작하기"
                : nextIndex === -1
                  ? "처음부터 복습하기"
                  : `${nextIndex + 1}챕터 이어서 학습하기`}
            </button>
            <div className="min-w-44 flex-1">
              <div className="mb-1 flex justify-between text-xs font-bold text-[var(--dim)]">
                <span>실습 통과</span>
                <span>
                  {passedCount} / {TOTAL_EXERCISES} 실습
                </span>
              </div>
              <div
                className="h-3 overflow-hidden rounded-full bg-[var(--surface-alt)]"
                role="progressbar"
                aria-valuenow={passedCount}
                aria-valuemin={0}
                aria-valuemax={TOTAL_EXERCISES}
                aria-label="실습 통과 진행률"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all"
                  style={{
                    width: `${(passedCount / TOTAL_EXERCISES) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
          {passedCount === TOTAL_EXERCISES && (
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#e2f5ec] p-3 ring-1 ring-[#2f9e6e]/50">
              <img
                src={CICI.cheer}
                alt="축하하는 씨씨"
                className="h-14 w-14 rounded-xl object-cover"
              />
              <p className="font-bold text-[#14532d]">
                모든 챕터의 실습 {TOTAL_EXERCISES}개를 전부 통과했어요.
                C언어 졸업 축하해요!
              </p>
            </div>
          )}
        </div>
      </section>

      <section aria-label="챕터 목록">
        <h3 className="mb-3 text-xl font-extrabold">학습 지도 · 12개 챕터</h3>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((c, i) => {
            const passedInChapter = chapterPassedCount(progressMap, c);
            const attemptsInChapter = c.exercises.reduce(
              (n, ex) =>
                n + (getExerciseProgress(progressMap, c, ex)?.attempts ?? 0),
              0,
            );
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  aria-label={`${i + 1}챕터 ${c.title} 열기 (실습 ${passedInChapter}/${c.exercises.length} 통과)`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-[var(--surface)] text-left shadow-sm ring-1 ring-[var(--border)] transition hover:shadow-md"
                >
                  {c.image ? (
                    <img
                      src={IMAGES[c.image]}
                      alt=""
                      className="h-32 w-full object-cover object-center"
                    />
                  ) : (
                    <div
                      className="dot-grid flex h-32 items-center justify-center"
                      style={{ background: "var(--surface-alt)" }}
                      aria-hidden="true"
                    >
                      <span
                        className="font-mono text-5xl font-extrabold"
                        style={{ color: c.color }}
                      >
                        {["{ }", "int", "printf", "+ %", "if", "for", "[ ]", "f(x)", "*p", "struct", "FILE", "malloc"][i]}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-extrabold text-white"
                        style={{ background: c.color }}
                      >
                        {i + 1}챕터
                      </span>
                      {passedInChapter === c.exercises.length ? (
                        <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#2f9e6e]">
                          <CheckIcon size={13} /> 실습 완주
                        </span>
                      ) : passedInChapter > 0 ? (
                        <span className="text-xs font-bold text-[#2f9e6e]">
                          실습 {passedInChapter}/{c.exercises.length} 통과
                        </span>
                      ) : attemptsInChapter > 0 ? (
                        <span className="text-xs font-bold text-[var(--dim)]">
                          도전 중 · 채점 {attemptsInChapter}회
                        </span>
                      ) : null}
                    </div>
                    <span className="mt-2 text-lg font-extrabold leading-snug">
                      {c.title}
                    </span>
                    <span className="mt-0.5 text-sm text-[var(--dim)]">
                      {c.subtitle}
                    </span>
                    <span className="mt-auto pt-3 text-sm font-bold text-[var(--accent)]">
                      슬라이드 {c.slides.length}장 · 강의 {c.lecture.length}절 · 실습 {c.exercises.length}개 →
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="flex flex-col items-center gap-4 rounded-3xl bg-[var(--surface)] p-5 ring-1 ring-[var(--border)] sm:flex-row">
        <img
          src={CICI.wave}
          alt="손 흔드는 씨씨"
          className="cici-bob h-28 w-28 rounded-3xl object-cover"
        />
        <div>
          <h3 className="font-extrabold">안내 고양이 씨씨를 소개해요</h3>
          <p className="mt-1 leading-relaxed text-[var(--dim)]">
            몸통이 C 모양인 씨씨는 각 챕터의 핵심 개념을 비유와 함께 자세히
            설명해 줘요. 슬라이드에서는 판서 도구로 직접 표시하며 공부할 수
            있고, 최대 화면 버튼을 누르면 발표 화면처럼 크게 볼 수 있어요.
          </p>
        </div>
      </section>
    </div>
  );
}

export function App() {
  const [chapterIndex, setChapterIndex] = useState<number | null>(null);
  const [compilerStatus, setCompilerStatus] = useState<CompilerStatus>({
    state: "idle",
    percent: null,
  });
  useEffect(() => {
    const unsubscribe = subscribeCompilerStatus(setCompilerStatus);
    preloadCompiler();
    return unsubscribe;
  }, []);
  const [progressRows, setProgressRows] = useState<ProgressRow[]>(loadProgress);
  const progressMap = useMemo(() => {
    const map = new Map<string, ProgressRow>();
    for (const row of progressRows) {
      map.set(row.chapterId, row);
    }
    return map;
  }, [progressRows]);

  const saveProgress = useCallback<SaveProgress>((chapterId, args) => {
    setProgressRows((prev) => {
      const existing = prev.find((r) => r.chapterId === chapterId);
      const nextRow: ProgressRow = {
        chapterId,
        draftCode: args.draftCode,
        passed: args.passed === true ? true : (existing?.passed ?? false),
        attempts: (existing?.attempts ?? 0) + (args.countAttempt ? 1 : 0),
      };
      const next = existing
        ? prev.map((r) => (r.chapterId === chapterId ? nextRow : r))
        : [...prev, nextRow];
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* 저장 공간이 막힌 환경에서는 화면 상태만 유지 */
      }
      return next;
    });
  }, []);

  const openChapter = (i: number) => {
    setChapterIndex(i);
    window.scrollTo({ top: 0 });
  };

  const passedCount = CHAPTERS.reduce(
    (n, c) => n + chapterPassedCount(progressMap, c),
    0,
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/92 pt-safe backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2.5 px-4 py-2">
          <button
            type="button"
            onClick={() => setChapterIndex(null)}
            aria-label="학습 지도로 이동"
            className="flex items-center gap-2.5 rounded-full pr-2 text-left"
          >
            <img
              src={CICI.wave}
              alt=""
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[var(--accent)]/40"
            />
            <span className="leading-tight">
              <span className="block font-extrabold">C언어 강좌</span>
              <span className="hidden whitespace-nowrap text-xs text-[var(--dim)] min-[430px]:block">
                씨씨와 함께하는 코딩 여행
              </span>
            </span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="chapter-select">
              챕터 선택
            </label>
            <select
              id="chapter-select"
              value={chapterIndex ?? -1}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (v === -1) setChapterIndex(null);
                else openChapter(v);
              }}
              className="max-w-44 rounded-full bg-[var(--surface)] px-3 py-2 text-sm font-bold ring-1 ring-[var(--border)] outline-none"
            >
              <option value={-1}>학습 지도</option>
              {CHAPTERS.map((c, i) => (
                <option key={c.id} value={i}>
                  {i + 1}. {c.title} ({chapterPassedCount(progressMap, c)}/
                  {c.exercises.length})
                </option>
              ))}
            </select>
            <span
              className="whitespace-nowrap rounded-full bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)] sm:text-sm"
              role="status"
              aria-label="내장 컴파일러 준비 상태"
            >
              {compilerStatus.state === "ready"
                ? "내장 Clang 22 준비 완료"
                : compilerStatus.state === "error"
                  ? "컴파일러 로드 실패"
                  : compilerStatus.percent != null
                    ? `컴파일러 준비 중… ${compilerStatus.percent}%`
                    : "컴파일러 준비 중…"}
            </span>
            <a
              href="https://samcho93.github.io/studyCkutTest/"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[var(--surface)] px-3 py-2 text-xs font-bold ring-1 ring-[var(--border)] transition hover:ring-[var(--accent)] sm:text-sm"
            >
              <span className="hidden sm:inline">문제풀이 사이트</span>
              <span className="sm:hidden">문제풀이</span>
            </a>
            <span className="hidden rounded-full bg-[var(--surface)] px-3 py-2 text-sm font-bold ring-1 ring-[var(--border)] sm:inline">
              통과 {passedCount}/{TOTAL_EXERCISES}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-10 pt-4">
        {chapterIndex === null ? (
          <HomeView progressMap={progressMap} onOpen={openChapter} />
        ) : (
          <ChapterView
            chapter={CHAPTERS[chapterIndex]!}
            index={chapterIndex}
            progressMap={progressMap}
            onSave={saveProgress}
            onNavigate={openChapter}
            onHome={() => setChapterIndex(null)}
          />
        )}
        <footer className="mt-8 text-center text-xs leading-relaxed text-[var(--dim)]">
          코드는 내장 Clang 22 · C17 표준으로 이 브라우저 안에서
          컴파일되어 실행돼요. 코드가 외부로 전송되지 않습니다. 학습
          기록과 작성 중인 코드는 이 브라우저에 자동 저장됩니다.
        </footer>
      </main>
    </div>
  );
}
