import type { DiagramKind } from "./course";

function Box({
  children,
  tone = "var(--surface-alt)",
  className = "",
}: {
  children: React.ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[0.85em] px-[0.85em] py-[0.55em] text-center text-[1em] font-semibold shadow-sm ring-1 ring-[var(--border)] ${className}`}
      style={{ background: tone }}
    >
      {children}
    </div>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center text-[var(--accent)]" aria-hidden="true">
      {label && <span className="text-[0.78em] font-bold">{label}</span>}
      <svg style={{ width: "1.85em", height: "1em" }} viewBox="0 0 26 14">
        <path d="M1 7h21M17 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Cell({
  top,
  bottom,
  tone,
}: {
  top: string;
  bottom: string;
  tone?: string;
}) {
  return (
    <div className="min-w-[3.6em] flex-1">
      <div
        className="rounded-[0.6em] px-[0.3em] py-[0.65em] text-center font-mono text-[1.15em] font-bold ring-2 ring-[var(--accent)]/50"
        style={{ background: tone ?? "var(--surface)" }}
      >
        {top}
      </div>
      <div className="mt-[0.35em] whitespace-nowrap text-center font-mono text-[0.72em] text-[var(--dim)]">
        {bottom}
      </div>
    </div>
  );
}

export function Diagram({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case "compile":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#ffe3d3">소스 코드<br /><span className="font-mono text-[0.85em]">hello.c</span></Box>
          <Arrow label="컴파일러" />
          <Box tone="#d7f0e8">기계어<br /><span className="font-mono text-[0.85em]">실행 파일</span></Box>
          <Arrow label="실행" />
          <Box tone="#dbeafe">화면 출력<br /><span className="font-mono text-[0.85em]">안녕하세요!</span></Box>
        </div>
      );
    case "memory":
      return (
        <div className="flex flex-wrap items-end justify-center gap-[0.8em]">
          <div>
            <div className="rounded-t-[0.85em] bg-[#ffd9c9] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#e0653a]/60">
              <div className="font-mono text-[1.7em] font-bold">17</div>
            </div>
            <div className="rounded-b-[0.85em] bg-[#e0653a] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white">
              int age
            </div>
          </div>
          <div>
            <div className="rounded-t-[0.85em] bg-[#cdeeda] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#2f9e6e]/60">
              <div className="font-mono text-[1.7em] font-bold">172.5</div>
            </div>
            <div className="rounded-b-[0.85em] bg-[#2f9e6e] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white">
              double height
            </div>
          </div>
          <div>
            <div className="rounded-t-[0.85em] bg-[#ffe9b8] px-[1.1em] py-[0.7em] text-center ring-2 ring-[#d99a26]/60">
              <div className="font-mono text-[1.7em] font-bold">'A'</div>
            </div>
            <div className="rounded-b-[0.85em] bg-[#d99a26] py-[0.3em] text-center font-mono text-[0.95em] font-bold text-white">
              char grade
            </div>
          </div>
        </div>
      );
    case "types":
      return (
        <div className="w-full space-y-[0.55em]">
          {[
            ["char", 1, "#f2b33d", "문자 하나"],
            ["int", 4, "#4aa8d8", "정수"],
            ["double", 8, "#7c5cd6", "실수"],
          ].map(([name, bytes, color, desc]) => (
            <div key={name as string} className="flex items-center gap-[0.55em]">
              <span className="w-[4.4em] shrink-0 text-right font-mono text-[0.95em] font-bold">{name}</span>
              <div
                className="h-[1.65em] shrink-0 rounded-[0.45em]"
                style={{ width: `${(bytes as number) * 9.5}%`, background: color as string }}
              />
              <span className="shrink-0 text-[0.82em] text-[var(--dim)]">
                {bytes}바이트 · {desc}
              </span>
            </div>
          ))}
        </div>
      );
    case "io":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#ffe3d3">키보드 입력<br /><span className="font-mono text-[0.85em]">7 5</span></Box>
          <Arrow label="scanf(&age)" />
          <Box tone="#d7f0e8">변수 상자<br /><span className="font-mono text-[0.85em]">age = 7</span></Box>
          <Arrow label="printf" />
          <Box tone="#dbeafe">화면 출력<br /><span className="font-mono text-[0.85em]">나이: 7</span></Box>
        </div>
      );
    case "precedence":
      return (
        <div className="w-full space-y-[0.45em]">
          {[
            ["1순위", "( ) 괄호", "#ff7a59"],
            ["2순위", "*  /  %  곱셈·나눗셈·나머지", "#f2b33d"],
            ["3순위", "+  -  덧셈·뺄셈", "#2f9e6e"],
            ["4순위", "비교  >  <  ==  !=", "#4aa8d8"],
            ["5순위", "논리  &&  ||", "#7c5cd6"],
          ].map(([rank, label, color]) => (
            <div key={rank} className="flex items-center gap-[0.55em]">
              <span
                className="w-[4.3em] shrink-0 rounded-full py-[0.18em] text-center text-[0.82em] font-bold text-white"
                style={{ background: color }}
              >
                {rank}
              </span>
              <span className="font-mono text-[0.95em]">{label}</span>
            </div>
          ))}
        </div>
      );
    case "branch":
      return (
        <div className="flex w-full flex-col items-center gap-[0.35em]">
          <div className="rounded-[0.85em] bg-[#e4defc] px-[1.2em] py-[0.65em] text-[1em] font-bold ring-2 ring-[#7c5cd6]/60">
            조건이 참인가요?
          </div>
          <div className="flex w-full max-w-[30em] justify-between px-[0.5em] text-[0.82em] font-bold">
            <span className="text-[#2f9e6e]">↙ 참 (1)</span>
            <span className="text-[#e0567a]">거짓 (0) ↘</span>
          </div>
          <div className="flex w-full max-w-[30em] gap-[0.8em]">
            <Box tone="#d7f0e8" className="flex-1">if 블록 실행</Box>
            <Box tone="#ffe0e8" className="flex-1">else 블록 실행</Box>
          </div>
        </div>
      );
    case "loop":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#ffe0e8">i = 1<br /><span className="text-[0.85em]">시작</span></Box>
          <Arrow />
          <Box tone="#ffe9b8">i &lt;= 10 ?<br /><span className="text-[0.85em]">조건 검사</span></Box>
          <Arrow label="참" />
          <Box tone="#d7f0e8">sum += i<br /><span className="text-[0.85em]">몸통 실행</span></Box>
          <Arrow label="i++" />
          <Box tone="#dbeafe">다시 검사 ↺</Box>
        </div>
      );
    case "array":
      return (
        <div>
          <div className="flex gap-[0.45em]">
            {[90, 85, 77, 92, 88].map((v, i) => (
              <Cell key={i} top={String(v)} bottom={`scores[${i}]`} tone={i === 0 ? "#ffe9b8" : undefined} />
            ))}
          </div>
          <p className="mt-[0.4em] text-center text-[0.82em] text-[var(--dim)]">
            인덱스는 0부터 시작해요
          </p>
        </div>
      );
    case "string":
      return (
        <div>
          <div className="flex gap-[0.45em]">
            <Cell top="'c'" bottom="[0]" />
            <Cell top="'a'" bottom="[1]" />
            <Cell top="'t'" bottom="[2]" />
            <Cell top="'\\0'" bottom="[3] 끝!" tone="#ffe0e8" />
          </div>
          <p className="mt-[0.4em] text-center text-[0.82em] text-[var(--dim)]">
            char word[] = "cat"; — 널 문자가 끝을 표시해요
          </p>
        </div>
      );
    case "function":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#ffe3d3">재료 넣기<br /><span className="font-mono text-[0.85em]">square(5)</span></Box>
          <Arrow />
          <Box tone="#e4defc">함수 몸통<br /><span className="font-mono text-[0.85em]">return x * x;</span></Box>
          <Arrow />
          <Box tone="#d7f0e8">결과 받기<br /><span className="font-mono text-[0.85em]">25</span></Box>
        </div>
      );
    case "pointer":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <div>
            <div className="rounded-[0.85em] bg-[#ffe9b8] px-[1em] py-[0.65em] text-center ring-2 ring-[#d99a26]/70">
              <div className="font-mono text-[0.82em] text-[var(--dim)]">int *p</div>
              <div className="font-mono text-[1.15em] font-bold">0x7f…a4</div>
            </div>
            <div className="mt-[0.35em] text-center text-[0.82em]">주소 보관</div>
          </div>
          <div className="flex flex-col items-center text-[var(--accent)]">
            <span className="font-mono text-[0.82em] font-bold">*p 로 찾아가기</span>
            <svg style={{ width: "5em", height: "1.1em" }} viewBox="0 0 72 16" aria-hidden="true">
              <path d="M2 8h62M56 2l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 4" />
            </svg>
          </div>
          <div>
            <div className="rounded-[0.85em] bg-[#d7f0e8] px-[1em] py-[0.65em] text-center ring-2 ring-[#2f9e6e]/70">
              <div className="font-mono text-[0.82em] text-[var(--dim)]">int age (0x7f…a4)</div>
              <div className="font-mono text-[1.15em] font-bold">17</div>
            </div>
            <div className="mt-[0.35em] text-center text-[0.82em]">원본 상자</div>
          </div>
        </div>
      );
    case "struct":
      return (
        <div className="mx-auto w-full max-w-[30em] overflow-hidden rounded-[1.1em] ring-2 ring-[#b3541e]/50">
          <div className="bg-[#b3541e] py-[0.45em] text-center font-mono text-[0.95em] font-bold text-white">
            Student s
          </div>
          <div className="grid grid-cols-3 divide-x divide-[var(--border)] bg-[var(--surface)] text-center">
            <div className="py-[0.8em]">
              <div className="font-mono text-[0.82em] text-[var(--dim)]">s.name</div>
              <div className="text-[1.05em] font-bold">"씨씨"</div>
            </div>
            <div className="py-[0.8em]">
              <div className="font-mono text-[0.82em] text-[var(--dim)]">s.age</div>
              <div className="text-[1.05em] font-bold">17</div>
            </div>
            <div className="py-[0.8em]">
              <div className="font-mono text-[0.82em] text-[var(--dim)]">s.score</div>
              <div className="text-[1.05em] font-bold">95</div>
            </div>
          </div>
        </div>
      );
    case "file":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#d7f0e8">프로그램<br /><span className="font-mono text-[0.85em]">fprintf(fp, …)</span></Box>
          <Arrow label="쓰기" />
          <Box tone="#ffe9b8">파일<br /><span className="font-mono text-[0.85em]">memo.txt</span></Box>
          <Arrow label="읽기" />
          <Box tone="#dbeafe">다음 실행<br /><span className="font-mono text-[0.85em]">fgets(…)</span></Box>
        </div>
      );
    case "heap":
      return (
        <div className="flex flex-wrap items-center justify-center gap-[0.55em]">
          <Box tone="#ffe3d3">malloc(n칸)<br /><span className="text-[0.85em]">힙에서 빌리기</span></Box>
          <Arrow />
          <Box tone="#d7f0e8">arr[i] 사용<br /><span className="text-[0.85em]">배열처럼 접근</span></Box>
          <Arrow />
          <Box tone="#dbeafe">free(arr)<br /><span className="text-[0.85em]">꼭 반납하기</span></Box>
        </div>
      );
  }
}
