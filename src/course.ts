// C언어 강좌 커리큘럼 데이터: 12개 챕터, 슬라이드 18~19장, 강의 본문 6절,
// 씨씨의 상세 설명 10문단, 흔한 실수 6개, 난이도별 실습 과제 10개.
// 기본 골격은 이 파일에, 1차 확장 콘텐츠는 expansion*.ts에,
// 2배 확장 콘텐츠(하위 개념 슬라이드·강의·실수·실습)는 expansion2*.ts에 있다.

import { EXPANSION } from "./expansion";
import { EXPANSION2 } from "./expansion2";

export type DiagramKind =
  | "compile"
  | "memory"
  | "types"
  | "io"
  | "precedence"
  | "branch"
  | "loop"
  | "array"
  | "string"
  | "function"
  | "pointer"
  | "struct"
  | "file"
  | "heap";

export type ImageKey =
  | "hero"
  | "mailbox"
  | "carousel"
  | "train"
  | "map"
  | "vending"
  | "bento";

export type CiciPose = "wave" | "point" | "think" | "cheer";

export interface SlideCode {
  title: string;
  code: string;
  stdin?: string;
}

export interface Slide {
  title: string;
  bullets: string[];
  code?: SlideCode;
  diagram?: DiagramKind;
  image?: ImageKey;
  cici?: string;
}

export type ExerciseLevel = "기초" | "기본" | "응용" | "도전";

export interface Exercise {
  id: string;
  level: ExerciseLevel;
  title: string;
  task: string;
  starter: string;
  stdin: string;
  expected: string;
  hint: string;
  solution: string;
  /** 확장 전부터 있던 실습: 기존 진행 기록(챕터 id 키)을 이어받는다 */
  legacy?: boolean;
}

export interface LectureSection {
  heading: string;
  body: string[];
  code?: SlideCode;
  diagram?: DiagramKind;
  image?: ImageKey;
}

export interface Pitfall {
  title: string;
  desc: string;
  fix: string;
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  image?: ImageKey;
  goals: string[];
  slides: Slide[];
  lecture: LectureSection[];
  ciciDetail: { title: string; pose: CiciPose; paragraphs: string[] };
  pitfalls: Pitfall[];
  example: { title: string; desc: string; code: string; stdin?: string };
  exercises: Exercise[];
  summary: string[];
}

/** 확장 콘텐츠 한 챕터 분량 (expansion*.ts) */
export interface ChapterExpansion {
  extraGoals: string[];
  extraSlides: Slide[];
  lecture: LectureSection[];
  pitfalls: Pitfall[];
  extraCici: string[];
  extraSummary: string[];
  /** 기존 실습의 난이도와 삽입 위치(0~4), 모범 답안 */
  legacyLevel: ExerciseLevel;
  legacyIndex: number;
  legacySolution: string;
  /** 새로 추가되는 실습 4개 (기존 실습과 합쳐 챕터당 5개) */
  exercises: Exercise[];
}

/** 2배 확장 콘텐츠 한 챕터 분량 (expansion2*.ts) */
export interface ChapterExpansion2 {
  extraGoals: string[];
  extraSlides: Slide[];
  lecture: LectureSection[];
  pitfalls: Pitfall[];
  extraCici: string[];
  extraSummary: string[];
  /** 새로 추가되는 실습 5개 (기존 5개와 합쳐 챕터당 10개) */
  exercises: Exercise[];
}

interface BaseChapter {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  image?: ImageKey;
  goals: string[];
  slides: Slide[];
  ciciDetail: { title: string; pose: CiciPose; paragraphs: string[] };
  example: { title: string; desc: string; code: string; stdin?: string };
  exercise: {
    title: string;
    task: string;
    starter: string;
    stdin: string;
    expected: string;
    hint: string;
  };
  summary: string[];
}

const BASE_CHAPTERS: BaseChapter[] = [
  {
    id: "ch01",
    title: "C언어 시작하기",
    subtitle: "첫 프로그램과 컴파일의 비밀",
    color: "#0f766e",
    image: "hero",
    goals: [
      "C 프로그램의 기본 구조를 설명할 수 있다",
      "소스 코드가 실행 파일이 되는 과정을 안다",
      "printf로 화면에 글자를 출력할 수 있다",
    ],
    slides: [
      {
        title: "C언어는 어떤 언어일까?",
        bullets: [
          "1972년, 유닉스 운영체제를 만들기 위해 태어난 언어예요",
          "컴퓨터 하드웨어와 가까워서 빠르고 가벼워요",
          "운영체제, 임베디드, 게임 엔진의 뼈대에 지금도 쓰여요",
          "한 번 익히면 C++, Java, C# 등 다른 언어도 쉽게 읽혀요",
        ],
        cici: "안녕! 나는 씨씨야. C언어의 'C' 모양 몸통을 가진 안내 고양이지. 12개 챕터를 함께 여행하자!",
      },
      {
        title: "코드가 실행되기까지",
        bullets: [
          "우리가 쓰는 글(소스 코드)은 컴퓨터가 바로 못 읽어요",
          "컴파일러가 기계어로 번역해 실행 파일을 만들어요",
          "문법 오류가 있으면 컴파일 단계에서 알려줘요",
          "이 강좌의 실행 버튼도 실제 Clang 컴파일러를 사용해요",
        ],
        diagram: "compile",
      },
      {
        title: "첫 번째 프로그램",
        bullets: [
          "#include <stdio.h> : 입출력 도구 상자를 가져와요",
          "main 함수 : 프로그램이 시작되는 입구예요",
          "printf : 화면에 글자를 찍는 함수예요",
          "return 0 : '정상 종료'라는 약속의 신호예요",
        ],
        code: {
          title: "hello.c",
          code: `#include <stdio.h>

int main(void) {
    printf("안녕하세요, C언어!\\n");
    printf("저는 씨씨입니다.\\n");
    return 0;
}`,
        },
      },
      {
        title: "문장의 끝에는 세미콜론 ;",
        bullets: [
          "C에서 문장 하나가 끝나면 반드시 ; 를 찍어요",
          "\\n 은 '줄 바꾸기'라는 뜻의 특수 문자예요",
          "// 뒤의 글은 주석이라 실행되지 않아요",
          "{ } 중괄호는 코드 덩어리의 시작과 끝을 묶어요",
        ],
        code: {
          title: "주석과 줄바꿈",
          code: `#include <stdio.h>

int main(void) {
    // 이 줄은 설명이라 실행되지 않아요
    printf("첫째 줄\\n");   /* 블록 주석도 가능해요 */
    printf("둘째 줄\\n");
    printf("줄바꿈 없이 이어서 ");
    printf("출력돼요\\n");
    return 0;
}`,
        },
        cici: "세미콜론을 빼먹는 건 초보자의 단골 실수! 오류 메시지가 나오면 그 줄 바로 위를 먼저 살펴봐.",
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 왜 main부터 시작할까?",
      pose: "point",
      paragraphs: [
        "프로그램을 실행하면 운영체제는 약속된 입구인 main 함수를 찾아 그 안의 문장을 위에서 아래로 차례차례 실행해요. 그래서 어떤 C 프로그램이든 main이 딱 하나 있어야 해요.",
        "#include <stdio.h>는 '표준 입출력(standard input/output) 도구 상자를 가져오라'는 전처리기 지시문이에요. printf 같은 함수는 이 상자 안에 들어 있어서, 가져오지 않으면 컴파일러가 'printf가 뭐예요?'라고 오류를 내요. 직접 지워 보고 실행해 보면 오류 메시지를 눈으로 확인할 수 있어요.",
        "return 0의 0은 운영체제에게 보내는 종료 코드예요. 0이면 정상 종료, 0이 아니면 문제가 생겼다는 뜻이죠. 지금은 습관처럼 적어 두면 돼요.",
      ],
    },
    example: {
      title: "예제: 씨씨의 자기소개 카드",
      desc: "printf를 여러 번 사용해 카드 모양으로 출력해 보세요. 글자를 바꿔서 실행해 봐도 좋아요.",
      code: `#include <stdio.h>

int main(void) {
    printf("================\\n");
    printf("  이름 : 씨씨\\n");
    printf("  취미 : 코딩\\n");
    printf("  목표 : C언어 마스터\\n");
    printf("================\\n");
    return 0;
}`,
    },
    exercise: {
      title: "실습 1: 세 줄 자기소개",
      task: "아래와 똑같이 세 줄을 출력하는 프로그램을 완성하세요.\n\n안녕하세요!\nC언어를 배우고 있어요.\n잘 부탁드립니다!",
      starter: `#include <stdio.h>

int main(void) {
    // 여기에 printf를 세 번 써 보세요

    return 0;
}`,
      stdin: "",
      expected: "안녕하세요!\nC언어를 배우고 있어요.\n잘 부탁드립니다!",
      hint: "printf(\"안녕하세요!\\n\"); 처럼 한 줄씩 출력하면 돼요. \\n을 빼먹으면 줄이 붙어 나와요.",
    },
    summary: [
      "C 프로그램은 main 함수에서 시작해 위에서 아래로 실행된다",
      "#include <stdio.h>로 입출력 도구를 가져온다",
      "문장 끝에는 세미콜론, 줄바꿈은 \\n",
    ],
  },
  {
    id: "ch02",
    title: "변수와 자료형",
    subtitle: "값을 담는 상자 만들기",
    color: "#e0653a",
    goals: [
      "변수를 선언하고 값을 대입할 수 있다",
      "int, double, char의 차이를 안다",
      "const 상수와 sizeof를 사용할 수 있다",
    ],
    slides: [
      {
        title: "변수는 이름표 붙은 상자",
        bullets: [
          "변수는 값을 저장하는 메모리 상자예요",
          "상자마다 이름(변수명)과 종류(자료형)가 있어요",
          "선언: int age;  → 정수 상자를 만들어요",
          "대입: age = 17;  → 상자에 값을 넣어요",
        ],
        diagram: "memory",
        cici: "상자에 이름표를 붙여 두면, 나중에 이름만 불러서 값을 꺼내 쓸 수 있어!",
      },
      {
        title: "대표 자료형 3총사",
        bullets: [
          "int : 정수 (예: 17, -3, 2026) — 보통 4바이트",
          "double : 실수 (예: 3.14, 175.5) — 8바이트",
          "char : 문자 하나 (예: 'A', '가' 아님 주의) — 1바이트",
          "종류에 맞는 값을 넣어야 정확히 저장돼요",
        ],
        diagram: "types",
      },
      {
        title: "선언과 동시에 초기화",
        bullets: [
          "int score = 95; 처럼 만들면서 값을 넣을 수 있어요",
          "초기화하지 않은 변수에는 쓰레기 값이 들어 있어요",
          "변수 이름은 영문, 숫자, _ 로 짓고 숫자로 시작 못 해요",
          "score, totalCount처럼 뜻이 드러나는 이름이 좋아요",
        ],
        code: {
          title: "변수 사용하기",
          code: `#include <stdio.h>

int main(void) {
    int age = 17;
    double height = 172.5;
    char grade = 'A';

    printf("나이: %d살\\n", age);
    printf("키: %.1fcm\\n", height);
    printf("등급: %c\\n", grade);
    return 0;
}`,
        },
      },
      {
        title: "바꾸지 않을 값은 const",
        bullets: [
          "const double PI = 3.14159; 처럼 상수로 선언해요",
          "상수는 중간에 바꾸려 하면 컴파일 오류가 나요",
          "sizeof(변수)는 상자의 크기(바이트)를 알려줘요",
          "원주율, 최대 인원처럼 고정값에 쓰면 실수가 줄어요",
        ],
        code: {
          title: "상수와 크기 확인",
          code: `#include <stdio.h>

int main(void) {
    const double PI = 3.14159;
    int radius = 5;

    printf("원의 넓이: %.2f\\n", PI * radius * radius);
    printf("int 크기: %zu바이트\\n", sizeof(int));
    printf("double 크기: %zu바이트\\n", sizeof(double));
    printf("char 크기: %zu바이트\\n", sizeof(char));
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 자료형이 왜 필요할까?",
      pose: "think",
      paragraphs: [
        "컴퓨터 메모리는 0과 1의 나열일 뿐이라, 같은 비트 패턴도 '정수로 읽을지 실수로 읽을지'를 정해 줘야 해요. 자료형은 바로 그 읽는 방법과 상자의 크기를 정하는 약속이에요.",
        "예를 들어 int 상자에 3.9를 넣으면 소수점 아래가 잘려 3이 돼요. 반대로 double 상자에 정수를 넣으면 3.0처럼 실수로 저장되죠. 그래서 '무엇을 담을지'를 먼저 생각하고 자료형을 고르는 습관이 중요해요.",
        "char는 문자 하나를 담지만 사실은 작은 정수예요. 'A'는 숫자 65로 저장되거든요. 그래서 char 변수에 1을 더하면 'B'가 되는 재미있는 계산도 가능해요. 다음 챕터의 서식 문자 %c와 %d로 두 얼굴을 모두 확인할 수 있어요.",
      ],
    },
    example: {
      title: "예제: 내 정보 상자 열기",
      desc: "변수 값을 바꿔 가며 실행해 보세요. char를 %d로 출력하면 어떤 숫자가 나올까요?",
      code: `#include <stdio.h>

int main(void) {
    int level = 7;
    double exp = 82.5;
    char rank = 'B';

    printf("레벨 %d, 경험치 %.1f%%, 랭크 %c\\n", level, exp, rank);
    printf("랭크 %c의 숫자 코드: %d\\n", rank, rank);
    printf("다음 랭크 문자: %c\\n", rank - 1);
    return 0;
}`,
    },
    exercise: {
      title: "실습 2: 변수로 출력하기",
      task: "int 변수 year에 2026, double 변수 temp에 36.5, char 변수 mark에 'O'를 저장한 뒤 아래와 같이 출력하세요.\n\n연도: 2026\n체온: 36.5도\n표시: O",
      starter: `#include <stdio.h>

int main(void) {
    // 변수 세 개를 선언하고 초기화하세요

    // printf로 출력하세요 (실수는 %.1f)
    return 0;
}`,
      stdin: "",
      expected: "연도: 2026\n체온: 36.5도\n표시: O",
      hint: "printf(\"연도: %d\\n\", year); 처럼 서식 문자 자리에 변수 값이 끼워져요.",
    },
    summary: [
      "변수는 자료형과 이름을 가진 메모리 상자다",
      "int는 정수, double은 실수, char는 문자 하나",
      "const 상수는 바꿀 수 없고, sizeof로 크기를 잰다",
    ],
  },
  {
    id: "ch03",
    title: "입력과 출력",
    subtitle: "printf와 scanf로 대화하기",
    color: "#d99a26",
    image: "mailbox",
    goals: [
      "서식 문자 %d, %f, %c, %s를 구분해 쓴다",
      "scanf로 키보드 입력을 받을 수 있다",
      "scanf에서 &가 왜 필요한지 설명할 수 있다",
    ],
    slides: [
      {
        title: "출력의 달인 printf",
        bullets: [
          "%d 정수, %f 실수, %c 문자, %s 문자열",
          "%.2f 처럼 소수점 자리수를 정할 수 있어요",
          "%5d 처럼 너비를 정하면 표처럼 정렬돼요",
          "%% 를 쓰면 % 기호 자체가 출력돼요",
        ],
        code: {
          title: "서식 문자 연습",
          code: `#include <stdio.h>

int main(void) {
    printf("정수: %d\\n", 42);
    printf("실수: %f / %.2f\\n", 3.14159, 3.14159);
    printf("문자: %c, 문자열: %s\\n", 'C', "언어");
    printf("너비 맞추기: [%5d][%-5d]\\n", 42, 42);
    printf("진행률: %d%%\\n", 80);
    return 0;
}`,
        },
      },
      {
        title: "입력받는 scanf",
        bullets: [
          "scanf(\"%d\", &age); 로 정수를 입력받아요",
          "변수 앞의 &는 '이 상자의 주소'라는 뜻이에요",
          "주소를 알려줘야 scanf가 상자에 값을 넣을 수 있어요",
          "실수는 %lf, 문자는 %c를 써요 (printf와 조금 달라요)",
        ],
        diagram: "io",
        image: "mailbox",
        cici: "우체통에 편지를 넣으려면 주소가 필요하잖아? scanf의 &가 바로 그 주소야!",
      },
      {
        title: "입력받아 계산하기",
        bullets: [
          "아래 예제는 입력 칸에 미리 적힌 값을 읽어요",
          "실행하면 두 수의 합이 계산되어 출력돼요",
          "입력 칸의 숫자를 바꿔서 다시 실행해 보세요",
          "공백이나 줄바꿈으로 입력이 구분돼요",
        ],
        code: {
          title: "두 수 더하기",
          stdin: "7 5",
          code: `#include <stdio.h>

int main(void) {
    int a, b;
    printf("두 정수를 입력하세요: ");
    scanf("%d %d", &a, &b);
    printf("%d + %d = %d\\n", a, b, a + b);
    return 0;
}`,
        },
      },
      {
        title: "문자열 입력받기",
        bullets: [
          "char name[20]; 처럼 문자 상자를 여러 개 이어요",
          "scanf(\"%s\", name); — 문자열은 &를 붙이지 않아요",
          "공백이 있는 문장은 fgets가 더 안전해요",
          "배열과 문자열은 7챕터에서 자세히 만나요",
        ],
        code: {
          title: "이름 묻기",
          stdin: "씨씨",
          code: `#include <stdio.h>

int main(void) {
    char name[20];
    printf("이름이 뭐예요? ");
    scanf("%19s", name);
    printf("반가워요, %s님!\\n", name);
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: &를 빼먹으면 어떻게 될까?",
      pose: "point",
      paragraphs: [
        "scanf는 값을 '어디에' 넣을지 알아야 해요. 변수 이름만 주면 그 안에 든 옛날 값을 주소로 착각해서, 엉뚱한 메모리에 쓰려다 프로그램이 죽을 수 있어요. &age는 'age 상자가 있는 주소'를 건네는 것이죠.",
        "반면 printf는 값을 읽기만 하면 되니 주소가 필요 없어요. printf(\"%d\", age)는 상자 속 값을 복사해서 보여주는 거예요. '읽을 때는 값, 쓸 때는 주소'라고 기억하면 헷갈리지 않아요.",
        "문자열 배열 name은 이름 자체가 첫 칸의 주소 역할을 해서 &를 붙이지 않아요. 이 비밀은 포인터 챕터에서 풀리니, 지금은 규칙으로 익혀 두세요.",
      ],
    },
    example: {
      title: "예제: 거스름돈 계산기",
      desc: "입력 칸의 금액을 바꿔 보세요. 낸 돈과 물건 값의 차이를 계산합니다.",
      stdin: "10000 7300",
      code: `#include <stdio.h>

int main(void) {
    int paid, price;
    printf("낸 돈과 물건 값을 입력하세요: ");
    scanf("%d %d", &paid, &price);
    printf("거스름돈은 %d원입니다.\\n", paid - price);
    return 0;
}`,
    },
    exercise: {
      title: "실습 3: 곱셈 계산기",
      task: "입력으로 주어지는 두 정수(입력 칸: 6 7)를 읽어 아래 형식으로 출력하세요.\n\n6 x 7 = 42",
      starter: `#include <stdio.h>

int main(void) {
    int a, b;
    // scanf로 두 정수를 입력받으세요

    // \"a x b = 곱\" 형식으로 출력하세요
    return 0;
}`,
      stdin: "6 7",
      expected: "6 x 7 = 42",
      hint: "scanf(\"%d %d\", &a, &b); 로 읽고 printf(\"%d x %d = %d\\n\", a, b, a * b); 로 출력해요.",
    },
    summary: [
      "printf 서식: %d 정수, %f 실수, %c 문자, %s 문자열",
      "scanf는 변수 주소(&변수)를 받아 값을 채운다",
      "실수 입력은 %lf, 문자열 배열은 & 없이 쓴다",
    ],
  },
  {
    id: "ch04",
    title: "연산자",
    subtitle: "계산하고, 비교하고, 판단하기",
    color: "#4aa8d8",
    goals: [
      "산술 연산과 나머지 %를 활용할 수 있다",
      "증감 연산자 ++, --의 동작을 안다",
      "비교·논리 연산으로 참과 거짓을 만들 수 있다",
    ],
    slides: [
      {
        title: "산술 연산자 다섯 형제",
        bullets: [
          "+ 더하기, - 빼기, * 곱하기, / 나누기",
          "% 는 나눈 나머지예요 (7 % 3 = 1)",
          "정수끼리 나누면 소수점이 버려져요 (7 / 2 = 3)",
          "실수가 섞이면 실수 나눗셈이 돼요 (7.0 / 2 = 3.5)",
        ],
        code: {
          title: "나눗셈의 두 얼굴",
          code: `#include <stdio.h>

int main(void) {
    printf("7 / 2 = %d\\n", 7 / 2);
    printf("7 %% 2 = %d\\n", 7 % 2);
    printf("7.0 / 2 = %.1f\\n", 7.0 / 2);
    printf("(double)7 / 2 = %.1f\\n", (double)7 / 2);
    return 0;
}`,
        },
        cici: "정수 나눗셈에서 소수점이 사라지는 것, 시험에도 실무에도 자주 나오는 함정이야!",
      },
      {
        title: "1씩 늘리고 줄이기",
        bullets: [
          "x++ 는 x를 1 증가, x-- 는 1 감소시켜요",
          "x += 5 는 x = x + 5 의 줄임말이에요",
          "++x와 x++는 '먼저 늘릴지, 나중에 늘릴지'가 달라요",
          "반복문에서 카운터를 셀 때 매일 쓰여요",
        ],
        code: {
          title: "증감 연산자",
          code: `#include <stdio.h>

int main(void) {
    int x = 10;
    x++;            // 11
    printf("x = %d\\n", x);
    x += 5;         // 16
    printf("x = %d\\n", x);
    printf("x++ 출력: %d, 이후 x = %d\\n", x++, x);
    printf("++x 출력: %d\\n", ++x);
    return 0;
}`,
        },
      },
      {
        title: "비교와 논리",
        bullets: [
          "== 같다, != 다르다, > < >= <= 크기 비교",
          "비교 결과는 참이면 1, 거짓이면 0이에요",
          "&& 그리고(AND), || 또는(OR), ! 부정(NOT)",
          "= 대입과 == 비교를 헷갈리지 마세요!",
        ],
        code: {
          title: "참과 거짓",
          code: `#include <stdio.h>

int main(void) {
    int score = 85;
    printf("60점 이상? %d\\n", score >= 60);
    printf("만점? %d\\n", score == 100);
    printf("B학점 구간? %d\\n", score >= 80 && score < 90);
    printf("짝수? %d\\n", score % 2 == 0);
    return 0;
}`,
        },
      },
      {
        title: "연산자 우선순위",
        bullets: [
          "* / % 가 + - 보다 먼저 계산돼요",
          "비교는 산술보다 나중, 논리는 그보다 나중이에요",
          "헷갈리면 괄호 ( ) 로 순서를 직접 정하세요",
          "괄호는 공짜예요. 읽기 쉬운 코드가 좋은 코드!",
        ],
        diagram: "precedence",
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 나머지는 어디에 쓸까?",
      pose: "think",
      paragraphs: [
        "% 연산자는 생각보다 쓸 곳이 많아요. n % 2 == 0이면 짝수, n % 10이면 마지막 자리 숫자, 초를 60으로 나눈 나머지는 '초' 부분이죠. 시계, 달력, 자리수 분리 같은 문제의 핵심 도구예요.",
        "또 하나, 정수 나눗셈은 버림이에요. 평균을 구할 때 sum / count가 정수끼리면 소수점이 사라져요. (double)sum / count처럼 한쪽을 실수로 바꿔 주는 형변환(casting)을 기억하세요.",
        "++x와 x++의 차이는 '값이 사용되는 시점'이에요. 단독 문장으로 쓸 때는 같지만, printf 안에 넣으면 결과가 달라져요. 헷갈리는 코드를 피하려면 증감은 따로 한 줄로 쓰는 습관이 좋아요.",
      ],
    },
    example: {
      title: "예제: 초를 분과 초로",
      desc: "입력 칸의 초를 바꿔 보세요. 나눗셈과 나머지가 짝을 이뤄 동작합니다.",
      stdin: "200",
      code: `#include <stdio.h>

int main(void) {
    int total;
    printf("초를 입력하세요: ");
    scanf("%d", &total);
    printf("%d초 = %d분 %d초\\n", total, total / 60, total % 60);
    return 0;
}`,
    },
    exercise: {
      title: "실습 4: 시간 변환기",
      task: "입력으로 주어지는 초(입력 칸: 3725)를 시·분·초로 바꿔 아래 형식으로 출력하세요.\n\n1시간 2분 5초",
      starter: `#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);
    // 시 = total / 3600, 분과 초는 나머지를 이용해 구하세요

    return 0;
}`,
      stdin: "3725",
      expected: "1시간 2분 5초",
      hint: "분은 (total % 3600) / 60, 초는 total % 60 이에요.",
    },
    summary: [
      "정수 나눗셈은 소수점을 버리고, %는 나머지를 준다",
      "x++, x += 5 같은 줄임 표현을 익힌다",
      "비교 결과는 1(참) 또는 0(거짓), && || ! 로 조합한다",
    ],
  },
  {
    id: "ch05",
    title: "조건문",
    subtitle: "갈림길에서 선택하기",
    color: "#7c5cd6",
    goals: [
      "if와 if-else로 흐름을 나눌 수 있다",
      "else if 사다리로 구간을 판정할 수 있다",
      "switch와 삼항 연산자를 상황에 맞게 쓴다",
    ],
    slides: [
      {
        title: "if: 조건이 참일 때만",
        bullets: [
          "if (조건) { ... } — 조건이 참(0이 아님)일 때 실행돼요",
          "else를 붙이면 거짓일 때의 길도 만들 수 있어요",
          "실행할 문장이 하나여도 { }를 쓰는 습관이 안전해요",
          "조건 안의 ==와 =를 꼭 구분하세요",
        ],
        diagram: "branch",
        code: {
          title: "합격 판정",
          stdin: "72",
          code: `#include <stdio.h>

int main(void) {
    int score;
    printf("점수를 입력하세요: ");
    scanf("%d", &score);
    if (score >= 60) {
        printf("합격입니다!\\n");
    } else {
        printf("조금만 더 힘내요.\\n");
    }
    return 0;
}`,
        },
      },
      {
        title: "else if 사다리",
        bullets: [
          "위에서부터 검사해 처음 참인 구간만 실행돼요",
          "구간 순서를 큰 값부터(또는 작은 값부터) 정렬하세요",
          "마지막 else는 '그 외 전부'를 받아요",
          "학점, 등급, 요금 구간 판정에 딱이에요",
        ],
        code: {
          title: "학점 계산",
          stdin: "87",
          code: `#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 90)      printf("A학점\\n");
    else if (score >= 80) printf("B학점\\n");
    else if (score >= 70) printf("C학점\\n");
    else if (score >= 60) printf("D학점\\n");
    else                  printf("F학점\\n");
    return 0;
}`,
        },
        cici: "사다리는 위에서부터 한 칸씩! 87점은 90 구간을 지나 80 구간에서 멈춰.",
      },
      {
        title: "switch: 값으로 고르기",
        bullets: [
          "정수·문자 값에 따라 case로 점프해요",
          "각 case 끝에는 break를 잊지 마세요",
          "break가 없으면 다음 case까지 흘러내려요",
          "default는 맞는 case가 없을 때 실행돼요",
        ],
        code: {
          title: "요일 메뉴",
          stdin: "3",
          code: `#include <stdio.h>

int main(void) {
    int day;
    scanf("%d", &day);
    switch (day) {
        case 1: printf("월요일: 국밥\\n"); break;
        case 2: printf("화요일: 비빔밥\\n"); break;
        case 3: printf("수요일: 돈가스\\n"); break;
        default: printf("오늘은 자유 메뉴\\n"); break;
    }
    return 0;
}`,
        },
      },
      {
        title: "삼항 연산자 ? :",
        bullets: [
          "조건 ? 참일 때 값 : 거짓일 때 값",
          "짧은 선택을 한 줄로 표현해요",
          "예: int max = (a > b) ? a : b;",
          "길어지면 if-else가 더 읽기 쉬워요",
        ],
        code: {
          title: "큰 수 고르기",
          code: `#include <stdio.h>

int main(void) {
    int a = 12, b = 25;
    int max = (a > b) ? a : b;
    printf("큰 수는 %d\\n", max);
    printf("%d는 %s입니다.\\n", a, (a % 2 == 0) ? "짝수" : "홀수");
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 조건문은 프로그램의 판단력",
      pose: "point",
      paragraphs: [
        "지금까지의 프로그램은 항상 같은 길만 걸었어요. 조건문이 생기면 입력에 따라 다른 행동을 하는, 진짜 '판단하는' 프로그램이 돼요. 게임의 승패, 로그인 성공 여부, 요금 계산이 전부 조건문의 조합이죠.",
        "자주 하는 실수 두 가지: 첫째, if (score = 60)처럼 =를 쓰면 대입이 일어나 조건이 항상 참(60)이 돼요. 둘째, else if 사다리에서 구간 순서를 섞으면 도달할 수 없는 구간이 생겨요. 예를 들어 score >= 60을 먼저 검사하면 90점도 거기서 걸려 A학점에 영영 못 가요.",
        "switch는 '값이 딱 떨어지는 경우'에, if-else는 '범위나 복합 조건'에 강해요. 상황에 맞는 도구를 고르는 눈을 길러 보세요.",
      ],
    },
    example: {
      title: "예제: 놀이기구 탑승 검사",
      desc: "키와 나이를 바꿔 입력해 보세요. &&로 두 조건을 동시에 검사합니다.",
      stdin: "135 9",
      code: `#include <stdio.h>

int main(void) {
    int height, age;
    printf("키(cm)와 나이를 입력하세요: ");
    scanf("%d %d", &height, &age);
    if (height >= 130 && age >= 8) {
        printf("탑승할 수 있어요!\\n");
    } else {
        printf("아쉽지만 다음에 만나요.\\n");
    }
    return 0;
}`,
    },
    exercise: {
      title: "실습 5: 윤년 판정기",
      task: "입력으로 주어지는 연도(입력 칸: 2024)가 윤년이면 \"윤년\", 아니면 \"평년\"을 출력하세요. 윤년 규칙: 4로 나누어떨어지고, 100으로는 나누어떨어지지 않거나, 400으로 나누어떨어지는 해.",
      starter: `#include <stdio.h>

int main(void) {
    int year;
    scanf("%d", &year);
    // 윤년 조건을 if로 검사하세요

    return 0;
}`,
      stdin: "2024",
      expected: "윤년",
      hint: "조건은 (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 이에요.",
    },
    summary: [
      "if-else로 참과 거짓의 길을 나눈다",
      "else if 사다리는 위에서부터 처음 참인 구간만 실행",
      "switch는 break를 잊지 말고, 짧은 선택은 삼항 연산자",
    ],
  },
  {
    id: "ch06",
    title: "반복문",
    subtitle: "같은 일을 지치지 않고",
    color: "#e0567a",
    image: "carousel",
    goals: [
      "for문으로 횟수가 정해진 반복을 만든다",
      "while과 do-while의 차이를 안다",
      "break와 continue로 흐름을 조절한다",
    ],
    slides: [
      {
        title: "for: 횟수가 정해진 반복",
        bullets: [
          "for (시작; 조건; 증감) { ... } 세 칸이 한 세트예요",
          "예: for (int i = 1; i <= 5; i++) — 1부터 5까지",
          "i는 반복 횟수를 세는 카운터예요",
          "회전목마처럼 정해진 바퀴 수를 돌아요",
        ],
        image: "carousel",
        code: {
          title: "1부터 5까지 세기",
          code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d번째 바퀴\\n", i);
    }
    printf("회전목마 종료!\\n");
    return 0;
}`,
        },
      },
      {
        title: "누적 합 구하기",
        bullets: [
          "sum = 0으로 시작해 매 바퀴 값을 더해요",
          "sum += i; 는 sum = sum + i; 와 같아요",
          "곱셈 누적은 1부터 시작해야 해요 (0이면 계속 0)",
          "개수 세기, 평균 구하기의 기본 패턴이에요",
        ],
        diagram: "loop",
        code: {
          title: "1부터 10까지 합",
          code: `#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum += i;
    }
    printf("합계: %d\\n", sum);
    return 0;
}`,
        },
      },
      {
        title: "while과 do-while",
        bullets: [
          "while: 조건을 먼저 보고, 참일 때만 반복해요",
          "do-while: 일단 한 번 실행하고 조건을 봐요",
          "횟수를 모를 때(입력 종료까지 등) while이 어울려요",
          "조건이 영원히 참이면 무한 반복! 탈출구를 챙기세요",
        ],
        code: {
          title: "카운트다운",
          code: `#include <stdio.h>

int main(void) {
    int n = 5;
    while (n > 0) {
        printf("%d...\\n", n);
        n--;
    }
    printf("발사!\\n");
    return 0;
}`,
        },
        cici: "while문 안에서 조건을 바꾸는 문장(n--)을 빼먹으면 영원히 돌아. 무한 반복은 Ctrl+C로 멈추지만, 이 강좌에서는 시간 초과로 중단돼!",
      },
      {
        title: "break와 continue",
        bullets: [
          "break: 반복문을 즉시 빠져나와요",
          "continue: 이번 바퀴만 건너뛰고 다음으로 가요",
          "찾는 값을 발견하면 break로 일찍 끝낼 수 있어요",
          "중첩 반복문에서는 가장 안쪽만 빠져나와요",
        ],
        code: {
          title: "홀수만 출력하다 멈추기",
          code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 20; i++) {
        if (i % 2 == 0) continue;  // 짝수는 건너뛰기
        if (i > 9) break;          // 9를 넘으면 종료
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "중첩 반복문: 구구단",
        bullets: [
          "반복문 안에 반복문을 넣을 수 있어요",
          "바깥이 한 바퀴 돌 때 안쪽은 전부 돌아요",
          "표, 격자, 별 찍기 패턴의 기본이에요",
          "안쪽 카운터는 바깥과 다른 이름을 쓰세요 (i, j)",
        ],
        code: {
          title: "구구단 2단~4단",
          code: `#include <stdio.h>

int main(void) {
    for (int dan = 2; dan <= 4; dan++) {
        for (int i = 1; i <= 9; i++) {
            printf("%d x %d = %2d  ", dan, i, dan * i);
        }
        printf("\\n");
    }
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 반복문 선택 가이드",
      pose: "think",
      paragraphs: [
        "횟수가 정해져 있으면 for, 조건이 핵심이면 while, 최소 한 번은 실행해야 하면 do-while을 고르세요. 메뉴를 보여주고 선택을 받는 프로그램은 do-while의 대표 사례예요. 일단 메뉴를 띄워야 하니까요.",
        "반복문을 짤 때는 세 가지를 점검하세요. 시작값이 맞는가, 종료 조건이 맞는가, 카운터가 조건을 향해 움직이는가. 특히 i <= 10과 i < 10의 차이(포함 여부)는 '하나 차이 오류(off-by-one)'의 단골 원인이에요.",
        "누적 변수(sum, count, max)는 반복문 밖에서 초기화하고, 안에서 갱신하고, 끝난 뒤 사용해요. 이 패턴 하나면 합계, 평균, 최대값, 개수 세기가 전부 해결돼요.",
      ],
    },
    example: {
      title: "예제: 별 삼각형 찍기",
      desc: "입력 칸의 숫자를 바꿔 크기를 조절해 보세요. 중첩 반복문의 대표 패턴입니다.",
      stdin: "5",
      code: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    },
    exercise: {
      title: "실습 6: 팩토리얼 계산",
      task: "입력으로 주어지는 정수 n(입력 칸: 5)에 대해 n! (1부터 n까지의 곱)을 아래 형식으로 출력하세요.\n\n5! = 120",
      starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fact = 1;
    // 반복문으로 1부터 n까지 곱하세요

    printf("%d! = %d\\n", n, fact);
    return 0;
}`,
      stdin: "5",
      expected: "5! = 120",
      hint: "for (int i = 1; i <= n; i++) fact *= i; 가 핵심이에요.",
    },
    summary: [
      "for는 시작·조건·증감 세 칸, while은 조건 중심",
      "누적 변수는 밖에서 초기화, 안에서 갱신",
      "break는 탈출, continue는 이번 바퀴 건너뛰기",
    ],
  },
  {
    id: "ch07",
    title: "배열과 문자열",
    subtitle: "기차처럼 이어진 상자들",
    color: "#2f9e6e",
    image: "train",
    goals: [
      "배열을 선언하고 인덱스로 접근할 수 있다",
      "반복문으로 배열 전체를 순회할 수 있다",
      "문자열과 '\\0', string.h 함수를 안다",
    ],
    slides: [
      {
        title: "배열: 같은 상자의 기차",
        bullets: [
          "int scores[5]; — 정수 상자 5개가 한 줄로 이어져요",
          "번호(인덱스)는 0부터 시작해요: scores[0] ~ scores[4]",
          "선언과 초기화: int scores[5] = {90, 85, 77, 92, 88};",
          "범위를 벗어난 인덱스는 위험한 오류의 원인이에요",
        ],
        diagram: "array",
        image: "train",
        cici: "기차 칸 번호가 0번부터 시작한다는 것만 기억하면 배열은 쉬워!",
      },
      {
        title: "반복문으로 순회하기",
        bullets: [
          "for (int i = 0; i < 5; i++) 로 모든 칸을 방문해요",
          "합계, 평균, 최대값을 한 바퀴로 구할 수 있어요",
          "칸 수는 sizeof(scores)/sizeof(scores[0])로 계산해요",
          "i < 5 처럼 '<'를 쓰는 것이 관례예요 (0부터니까)",
        ],
        code: {
          title: "점수 통계",
          code: `#include <stdio.h>

int main(void) {
    int scores[5] = {90, 85, 77, 92, 88};
    int sum = 0, max = scores[0];
    for (int i = 0; i < 5; i++) {
        sum += scores[i];
        if (scores[i] > max) max = scores[i];
    }
    printf("합계 %d, 평균 %.1f, 최고 %d\\n",
           sum, (double)sum / 5, max);
    return 0;
}`,
        },
      },
      {
        title: "문자열은 문자 배열 + \\0",
        bullets: [
          "char word[] = \"cat\"; 은 'c','a','t','\\0' 네 칸이에요",
          "\\0(널 문자)이 문자열의 끝을 표시해요",
          "%s는 \\0을 만날 때까지 출력해요",
          "한글 한 글자는 UTF-8에서 보통 3바이트를 차지해요",
        ],
        diagram: "string",
        code: {
          title: "문자열 해부",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "cat";
    printf("문자열: %s\\n", word);
    printf("길이: %zu, 배열 크기: %zu\\n", strlen(word), sizeof(word));
    printf("첫 글자: %c, 마지막 글자: %c\\n", word[0], word[2]);
    word[0] = 'b';
    printf("바꾸면: %s\\n", word);
    return 0;
}`,
        },
      },
      {
        title: "string.h 도구 상자",
        bullets: [
          "strlen(s): 문자열 길이 (\\0 제외)",
          "strcpy(dst, src): 문자열 복사",
          "strcat(dst, src): 뒤에 이어 붙이기",
          "strcmp(a, b): 같으면 0을 반환해요 (== 아님!)",
        ],
        code: {
          title: "문자열 다루기",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char msg[30] = "안녕";
    strcat(msg, ", C언어!");
    printf("%s (길이 %zu)\\n", msg, strlen(msg));
    if (strcmp(msg, "안녕, C언어!") == 0) {
        printf("같은 문자열이에요.\\n");
    }
    return 0;
}`,
        },
      },
      {
        title: "2차원 배열: 표 만들기",
        bullets: [
          "int grid[2][3]; — 행 2개, 열 3개의 표예요",
          "grid[행][열] 순서로 접근해요",
          "중첩 반복문으로 전체를 순회해요",
          "게임판, 이미지 픽셀, 행렬 계산에 쓰여요",
        ],
        code: {
          title: "좌석표 출력",
          code: `#include <stdio.h>

int main(void) {
    int seats[2][3] = {{1, 0, 1}, {0, 1, 1}};
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%s ", seats[r][c] ? "■" : "□");
        }
        printf("\\n");
    }
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 인덱스가 0부터인 이유",
      pose: "point",
      paragraphs: [
        "배열 이름은 첫 칸의 주소를 가리켜요. scores[i]는 사실 '첫 칸 주소에서 i칸만큼 떨어진 곳'이라는 뜻이라, 첫 칸은 0칸 떨어져 있으니 인덱스가 0인 거예요. 포인터 챕터에서 이 그림이 완성돼요.",
        "C는 인덱스 범위를 검사하지 않아요. scores[5]나 scores[100]에 써도 컴파일은 되지만, 남의 메모리를 건드려 프로그램이 죽거나 이상하게 동작할 수 있어요. 그래서 반복 조건 i < 칸수 를 지키는 습관이 정말 중요해요.",
        "문자열 비교에 ==를 쓰면 주소끼리 비교하게 돼서 항상 다르다고 나와요. strcmp가 0을 반환하는지 확인하는 것이 올바른 방법이에요. 초보자가 가장 많이 틀리는 부분 중 하나랍니다.",
      ],
    },
    example: {
      title: "예제: 거꾸로 출력하기",
      desc: "배열을 뒤에서부터 순회하면 역순 출력이 됩니다. 문자열도 같은 원리예요.",
      code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "programming";
    int len = strlen(word);
    printf("원본: %s\\n", word);
    printf("역순: ");
    for (int i = len - 1; i >= 0; i--) {
        printf("%c", word[i]);
    }
    printf("\\n");
    return 0;
}`,
    },
    exercise: {
      title: "실습 7: 최솟값 찾기",
      task: "배열 {42, 17, 88, 5, 63}에서 가장 작은 값을 찾아 아래 형식으로 출력하세요.\n\n최솟값: 5",
      starter: `#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int min = nums[0];
    // 반복문으로 더 작은 값을 찾으세요

    printf("최솟값: %d\\n", min);
    return 0;
}`,
      stdin: "",
      expected: "최솟값: 5",
      hint: "if (nums[i] < min) min = nums[i]; 를 반복문 안에 넣으세요.",
    },
    summary: [
      "배열 인덱스는 0부터, 범위를 벗어나면 위험하다",
      "문자열은 \\0으로 끝나는 문자 배열이다",
      "길이·복사·비교는 string.h의 strlen, strcpy, strcmp",
    ],
  },
  {
    id: "ch08",
    title: "함수",
    subtitle: "자판기처럼 재사용하기",
    color: "#c2517d",
    image: "vending",
    goals: [
      "함수를 정의하고 호출할 수 있다",
      "매개변수와 반환값의 흐름을 안다",
      "지역 변수와 재귀의 개념을 이해한다",
    ],
    slides: [
      {
        title: "함수는 자판기",
        bullets: [
          "재료(매개변수)를 넣으면 결과(반환값)가 나와요",
          "한 번 만들어 두면 몇 번이고 다시 쓸 수 있어요",
          "큰 프로그램을 작은 부품으로 나누는 핵심 기술이에요",
          "printf, scanf도 남이 만든 함수예요",
        ],
        image: "vending",
        diagram: "function",
      },
      {
        title: "함수 정의하고 호출하기",
        bullets: [
          "반환형 이름(매개변수) { ... return 값; }",
          "호출하면 실행 흐름이 함수로 점프했다 돌아와요",
          "반환값이 없으면 void라고 적어요",
          "main보다 아래에 정의하면 위에 선언(원형)이 필요해요",
        ],
        code: {
          title: "제곱 함수",
          code: `#include <stdio.h>

int square(int x) {
    return x * x;
}

void greet(void) {
    printf("함수 세계에 온 걸 환영해요!\\n");
}

int main(void) {
    greet();
    printf("5의 제곱: %d\\n", square(5));
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`,
        },
        cici: "자판기에 동전을 넣듯 square(5)라고 부르면 25가 툭 떨어져!",
      },
      {
        title: "값 복사 전달",
        bullets: [
          "매개변수는 원본의 복사본이에요",
          "함수 안에서 바꿔도 호출한 쪽 변수는 그대로예요",
          "원본을 바꾸려면 주소(포인터)를 넘겨야 해요 — 다음 챕터!",
          "지역 변수는 함수 안에서만 살아 있어요",
        ],
        code: {
          title: "복사본 실험",
          code: `#include <stdio.h>

void tryChange(int x) {
    x = 999;
    printf("함수 안 x = %d\\n", x);
}

int main(void) {
    int a = 10;
    tryChange(a);
    printf("main의 a = %d (그대로!)\\n", a);
    return 0;
}`,
        },
      },
      {
        title: "재귀: 자기 자신을 부르기",
        bullets: [
          "함수가 자기 자신을 호출하는 기법이에요",
          "반드시 멈추는 조건(기저 조건)이 있어야 해요",
          "팩토리얼, 피보나치, 폴더 탐색에 쓰여요",
          "멈추지 않으면 스택이 넘쳐 프로그램이 죽어요",
        ],
        code: {
          title: "재귀 팩토리얼",
          code: `#include <stdio.h>

int factorial(int n) {
    if (n <= 1) return 1;          // 멈추는 조건
    return n * factorial(n - 1);   // 자기 자신 호출
}

int main(void) {
    printf("5! = %d\\n", factorial(5));
    printf("7! = %d\\n", factorial(7));
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 좋은 함수의 조건",
      pose: "think",
      paragraphs: [
        "좋은 함수는 한 가지 일만 하고, 이름만 봐도 하는 일을 알 수 있어요. calculateAverage, printReport처럼 동사로 시작하는 이름이 관례예요. 함수가 길어지면 더 작은 함수로 쪼갤 신호예요.",
        "지역 변수는 함수가 호출될 때 생기고 반환될 때 사라져요. 그래서 서로 다른 함수가 같은 이름의 변수를 써도 충돌하지 않죠. 반대로 함수 밖에 선언하는 전역 변수는 어디서든 접근할 수 있지만, 누가 바꿨는지 추적하기 어려워 남용하면 코드가 엉켜요.",
        "재귀는 '큰 문제를 같은 모양의 작은 문제로 줄이는' 사고방식이에요. factorial(5) = 5 × factorial(4)처럼요. 기저 조건까지 줄어들면 거꾸로 곱해지며 답이 완성돼요. 반복문으로 바꿀 수 있는 경우도 많으니, 읽기 쉬운 쪽을 고르면 돼요.",
      ],
    },
    example: {
      title: "예제: 평균 계산 함수",
      desc: "배열과 개수를 넘겨 평균을 구합니다. 배열을 함수에 넘기는 패턴을 눈여겨보세요.",
      code: `#include <stdio.h>

double average(int arr[], int count) {
    int sum = 0;
    for (int i = 0; i < count; i++) {
        sum += arr[i];
    }
    return (double)sum / count;
}

int main(void) {
    int scores[4] = {80, 92, 76, 88};
    printf("평균: %.1f점\\n", average(scores, 4));
    return 0;
}`,
    },
    exercise: {
      title: "실습 8: 절댓값 함수",
      task: "정수를 받아 절댓값을 반환하는 함수 absValue를 완성하고, 아래 형식으로 출력하세요.\n\n-7의 절댓값: 7\n3의 절댓값: 3",
      starter: `#include <stdio.h>

int absValue(int x) {
    // x가 음수면 -x, 아니면 x를 반환하세요

}

int main(void) {
    printf("-7의 절댓값: %d\\n", absValue(-7));
    printf("3의 절댓값: %d\\n", absValue(3));
    return 0;
}`,
      stdin: "",
      expected: "-7의 절댓값: 7\n3의 절댓값: 3",
      hint: "return (x < 0) ? -x : x; 한 줄이면 충분해요.",
    },
    summary: [
      "함수는 매개변수를 받아 반환값을 돌려주는 부품이다",
      "매개변수는 복사본이라 원본은 바뀌지 않는다",
      "재귀에는 반드시 멈추는 조건이 필요하다",
    ],
  },
  {
    id: "ch09",
    title: "포인터",
    subtitle: "보물 지도의 주소 읽기",
    color: "#8a5a2b",
    image: "map",
    goals: [
      "&(주소)와 *(역참조)를 구분해 쓸 수 있다",
      "포인터로 원본 변수의 값을 바꿀 수 있다",
      "포인터와 배열의 관계를 설명할 수 있다",
    ],
    slides: [
      {
        title: "주소라는 개념",
        bullets: [
          "모든 변수는 메모리 어딘가에 주소(번지)를 가져요",
          "&변수 는 그 변수의 주소를 알려줘요",
          "포인터 변수는 주소를 저장하는 상자예요",
          "int *p = &age; — p에 age의 주소를 담아요",
        ],
        image: "map",
        diagram: "pointer",
        cici: "보물이 묻힌 곳의 지도 좌표가 포인터야. 좌표만 있으면 찾아가서 꺼낼 수 있지!",
      },
      {
        title: "역참조: 주소로 찾아가기",
        bullets: [
          "*p 는 p가 가리키는 곳의 값을 뜻해요",
          "*p를 읽으면 원본 값, *p에 쓰면 원본이 바뀌어요",
          "선언할 때의 *와 사용할 때의 *는 역할이 달라요",
          "주소 출력은 %p 서식을 써요",
        ],
        code: {
          title: "포인터 첫걸음",
          code: `#include <stdio.h>

int main(void) {
    int age = 17;
    int *p = &age;

    printf("age 값: %d\\n", age);
    printf("*p 값: %d (같은 상자!)\\n", *p);
    *p = 18;
    printf("바꾼 뒤 age: %d\\n", age);
    return 0;
}`,
        },
      },
      {
        title: "함수로 원본 바꾸기: swap",
        bullets: [
          "주소를 넘기면 함수가 원본 상자를 열 수 있어요",
          "scanf에 &를 붙이던 이유가 바로 이것이에요",
          "두 값 교환(swap)은 임시 변수가 필요해요",
          "포인터가 C의 강력함이자 어려움의 원천이에요",
        ],
        code: {
          title: "값 교환하기",
          code: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 3, y = 7;
    printf("교환 전: x=%d, y=%d\\n", x, y);
    swap(&x, &y);
    printf("교환 후: x=%d, y=%d\\n", x, y);
    return 0;
}`,
        },
      },
      {
        title: "포인터와 배열은 친구",
        bullets: [
          "배열 이름은 첫 칸의 주소와 같아요",
          "arr[i]와 *(arr + i)는 같은 뜻이에요",
          "p++ 하면 다음 칸으로 이동해요 (자료형 크기만큼)",
          "문자열을 한 글자씩 읽을 때 자주 써요",
        ],
        code: {
          title: "포인터로 배열 순회",
          code: `#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int *p = nums;
    for (int i = 0; i < 4; i++) {
        printf("nums[%d] = %d, *(p+%d) = %d\\n",
               i, nums[i], i, *(p + i));
    }
    return 0;
}`,
        },
      },
      {
        title: "NULL 포인터와 안전 수칙",
        bullets: [
          "아무것도 가리키지 않는 포인터는 NULL로 초기화해요",
          "NULL을 역참조하면 프로그램이 즉시 죽어요",
          "쓰기 전에 if (p != NULL) 검사가 안전해요",
          "초기화 안 한 포인터는 쓰레기 주소를 가리켜 위험해요",
        ],
        code: {
          title: "안전한 포인터",
          code: `#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (p == NULL) {
        printf("아직 가리키는 곳이 없어요.\\n");
    }
    int value = 42;
    p = &value;
    printf("이제 *p = %d\\n", *p);
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 포인터, 왜 배워야 할까?",
      pose: "point",
      paragraphs: [
        "포인터는 C의 심장이에요. scanf의 &, 배열의 동작, 문자열 처리, 동적 메모리, 파일 포인터까지 전부 포인터로 연결돼요. 이 챕터를 넘기면 C 코드가 갑자기 투명하게 보이기 시작해요.",
        "핵심은 두 기호의 짝이에요. &는 '주소를 내놔', *는 '그 주소로 찾아가'. &age로 얻은 주소를 p에 담고, *p로 찾아가면 age 상자 그 자체를 만지는 거예요. 복사본이 아니라 원본이죠.",
        "위험한 만큼 규칙을 지키세요. 선언하면 바로 초기화하고(NULL이라도), 역참조 전에 유효한지 확인하고, 배열 범위를 벗어나지 않기. 이 세 가지만 지켜도 포인터 사고의 대부분을 막을 수 있어요.",
      ],
    },
    example: {
      title: "예제: 포인터로 최대값 찾기",
      desc: "포인터를 이동시키며 배열을 훑습니다. p++가 다음 칸으로 가는 것을 확인해 보세요.",
      code: `#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int *p = nums;
    int max = *p;
    for (int i = 0; i < 5; i++) {
        if (*p > max) max = *p;
        p++;
    }
    printf("최댓값: %d\\n", max);
    return 0;
}`,
    },
    exercise: {
      title: "실습 9: 포인터로 두 배 만들기",
      task: "포인터를 이용해 변수 value의 값을 두 배로 바꾸는 함수 doubleIt을 완성하고 아래 형식으로 출력하세요.\n\n원래 값: 21\n두 배 값: 42",
      starter: `#include <stdio.h>

void doubleIt(int *p) {
    // *p를 이용해 원본 값을 두 배로 만드세요

}

int main(void) {
    int value = 21;
    printf("원래 값: %d\\n", value);
    doubleIt(&value);
    printf("두 배 값: %d\\n", value);
    return 0;
}`,
      stdin: "",
      expected: "원래 값: 21\n두 배 값: 42",
      hint: "*p = *p * 2; 또는 *p *= 2; 라고 쓰면 돼요.",
    },
    summary: [
      "&는 주소, *는 그 주소의 값(역참조)",
      "주소를 넘기면 함수가 원본을 바꿀 수 있다",
      "배열 이름은 첫 칸 주소, arr[i] == *(arr + i)",
    ],
  },
  {
    id: "ch10",
    title: "구조체",
    subtitle: "도시락처럼 묶어서 관리하기",
    color: "#b3541e",
    image: "bento",
    goals: [
      "struct로 관련 데이터를 묶을 수 있다",
      "멤버 접근 연산자 . 과 -> 를 구분한다",
      "구조체 배열로 여러 개를 관리할 수 있다",
    ],
    slides: [
      {
        title: "구조체: 나만의 자료형",
        bullets: [
          "서로 다른 자료형을 한 묶음으로 만들어요",
          "학생 = 이름 + 나이 + 점수 처럼요",
          "struct Student { char name[20]; int age; int score; };",
          "도시락 칸칸이 반찬이 나뉜 모습을 떠올리세요",
        ],
        image: "bento",
        diagram: "struct",
      },
      {
        title: "구조체 변수 사용하기",
        bullets: [
          "struct Student s = {\"씨씨\", 17, 95}; 로 초기화해요",
          "멤버 접근은 점 연산자: s.age, s.score",
          "typedef를 쓰면 struct를 생략하고 짧게 쓸 수 있어요",
          "구조체끼리 대입하면 전체가 복사돼요",
        ],
        code: {
          title: "학생 구조체",
          code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int age;
    int score;
} Student;

int main(void) {
    Student s;
    strcpy(s.name, "씨씨");
    s.age = 17;
    s.score = 95;
    printf("%s (%d살) 점수: %d\\n", s.name, s.age, s.score);
    return 0;
}`,
        },
        cici: "이름, 나이, 점수를 따로 들고 다니지 말고 도시락 하나에 담아 다니자!",
      },
      {
        title: "구조체 배열",
        bullets: [
          "Student class[3]; 처럼 여러 명을 한 줄로 세워요",
          "반복문으로 전체 명단을 처리할 수 있어요",
          "성적 관리, 주소록, 게임 캐릭터 목록의 기본이에요",
          "정렬과 검색도 구조체 배열 위에서 이뤄져요",
        ],
        code: {
          title: "우리 반 명단",
          code: `#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student cls[3] = {{"민준", 88}, {"서연", 95}, {"지호", 76}};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        printf("%s: %d점\\n", cls[i].name, cls[i].score);
        sum += cls[i].score;
    }
    printf("평균: %.1f점\\n", (double)sum / 3);
    return 0;
}`,
        },
      },
      {
        title: "구조체 포인터와 ->",
        bullets: [
          "구조체 주소를 넘기면 복사 없이 원본을 다뤄요",
          "포인터로 멤버에 접근할 때는 -> 를 써요",
          "p->score 는 (*p).score 의 줄임말이에요",
          "함수에 구조체를 넘길 때의 표준 방식이에요",
        ],
        code: {
          title: "점수 올려주기",
          code: `#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

void bonus(Student *s, int point) {
    s->score += point;
}

int main(void) {
    Student s = {"씨씨", 90};
    bonus(&s, 5);
    printf("%s의 점수: %d\\n", s.name, s.score);
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 구조체가 여는 세계",
      pose: "think",
      paragraphs: [
        "구조체는 '데이터를 의미 단위로 묶는' 첫걸음이에요. 이름 배열, 나이 배열, 점수 배열을 따로 관리하면 순서가 어긋나는 순간 데이터가 엉키지만, 구조체로 묶으면 학생 한 명이 하나의 덩어리로 움직여요.",
        "이 개념이 발전하면 객체지향 프로그래밍의 클래스가 돼요. C++의 class는 구조체에 함수를 더한 것이죠. 그래서 구조체를 이해하면 다른 언어의 객체 개념도 자연스럽게 이어져요.",
        "구조체를 함수에 값으로 넘기면 전체가 복사돼요. 멤버가 많으면 복사 비용이 커지니, 보통은 포인터로 넘기고 -> 로 접근해요. 바꾸지 않을 때는 const Student *s 처럼 const를 붙여 안전하게 만드는 습관도 좋아요.",
      ],
    },
    example: {
      title: "예제: 가장 높은 점수 찾기",
      desc: "구조체 배열을 순회하며 최고 점수 학생을 찾습니다.",
      code: `#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student cls[4] = {{"민준", 88}, {"서연", 95}, {"지호", 76}, {"하은", 91}};
    int best = 0;
    for (int i = 1; i < 4; i++) {
        if (cls[i].score > cls[best].score) best = i;
    }
    printf("최고 점수: %s (%d점)\\n", cls[best].name, cls[best].score);
    return 0;
}`,
    },
    exercise: {
      title: "실습 10: 책 구조체",
      task: "제목(title)과 가격(price)을 가진 Book 구조체를 이용해 \"C언어 입문\" 25000원인 책을 만들고 아래 형식으로 출력하세요.\n\n제목: C언어 입문\n가격: 25000원",
      starter: `#include <stdio.h>
#include <string.h>

typedef struct {
    char title[30];
    int price;
} Book;

int main(void) {
    Book b;
    // strcpy로 제목을 넣고 가격을 대입하세요

    // 출력하세요
    return 0;
}`,
      stdin: "",
      expected: "제목: C언어 입문\n가격: 25000원",
      hint: "strcpy(b.title, \"C언어 입문\"); b.price = 25000; 순서로 채우면 돼요.",
    },
    summary: [
      "struct는 서로 다른 자료형을 하나의 묶음으로 만든다",
      "멤버 접근은 . , 포인터로는 ->",
      "구조체 배열 + 반복문이 데이터 관리의 기본 패턴",
    ],
  },
  {
    id: "ch11",
    title: "파일 입출력",
    subtitle: "프로그램이 끝나도 남는 기록",
    color: "#5b7a99",
    goals: [
      "fopen의 모드 r, w, a를 구분한다",
      "fprintf와 fscanf로 파일을 읽고 쓴다",
      "파일 열기 실패를 검사하는 습관을 들인다",
    ],
    slides: [
      {
        title: "왜 파일이 필요할까?",
        bullets: [
          "변수는 프로그램이 끝나면 사라져요",
          "파일에 저장하면 다음 실행에서도 이어 쓸 수 있어요",
          "게임 세이브, 설정, 로그가 전부 파일이에요",
          "FILE * 포인터로 파일을 다뤄요",
        ],
        diagram: "file",
        cici: "메모리는 칠판, 파일은 공책이야. 지워지면 안 되는 건 공책에 적어 두자!",
      },
      {
        title: "파일 열고 쓰기",
        bullets: [
          "FILE *fp = fopen(\"memo.txt\", \"w\"); — 쓰기 모드",
          "\"w\"는 새로 쓰기(기존 내용 삭제), \"a\"는 이어 쓰기",
          "fprintf(fp, ...)는 printf와 같은 방식으로 써요",
          "다 쓰면 fclose(fp); 로 반드시 닫아요",
        ],
        code: {
          title: "메모 저장하기",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("memo.txt", "w");
    if (fp == NULL) {
        printf("파일을 열 수 없어요.\\n");
        return 1;
    }
    fprintf(fp, "오늘 배운 것: 파일 입출력\\n");
    fprintf(fp, "점수: %d점\\n", 95);
    fclose(fp);
    printf("저장 완료!\\n");
    return 0;
}`,
        },
      },
      {
        title: "파일 읽어오기",
        bullets: [
          "\"r\" 모드는 읽기 전용이에요",
          "fgets(버퍼, 크기, fp)로 한 줄씩 읽어요",
          "더 읽을 게 없으면 fgets가 NULL을 반환해요",
          "숫자만 읽을 때는 fscanf를 써요",
        ],
        code: {
          title: "쓰고 다시 읽기",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("diary.txt", "w");
    fprintf(fp, "첫째 줄 일기\\n둘째 줄 일기\\n");
    fclose(fp);

    fp = fopen("diary.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("읽음: %s", line);
    }
    fclose(fp);
    return 0;
}`,
        },
      },
      {
        title: "안전 수칙 세 가지",
        bullets: [
          "fopen 결과가 NULL인지 항상 검사하세요",
          "열었으면 반드시 fclose로 닫으세요",
          "\"w\" 모드는 기존 파일을 지우니 조심하세요",
          "읽기 모드에서 없는 파일을 열면 NULL이 돌아와요",
        ],
        code: {
          title: "없는 파일 열기",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("없는파일.txt", "r");
    if (fp == NULL) {
        printf("파일이 없어요. 새로 시작합니다.\\n");
        return 0;
    }
    fclose(fp);
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 버퍼와 fclose의 비밀",
      pose: "point",
      paragraphs: [
        "fprintf로 쓴 내용은 곧바로 디스크에 가지 않고 버퍼라는 임시 공간에 모였다가 한꺼번에 기록돼요. fclose는 버퍼를 비우고 파일을 정리하는 마무리 작업이라, 닫지 않으면 마지막 내용이 사라질 수 있어요.",
        "표준 입출력도 사실 파일이에요. stdin(키보드), stdout(화면), stderr(오류 화면)는 처음부터 열려 있는 FILE 포인터죠. printf는 stdout에 쓰는 fprintf의 줄임말인 셈이에요.",
        "이 강좌의 실행 환경에서도 파일 쓰기와 읽기가 실제로 동작해요. 다만 실행이 끝나면 파일은 사라지니, 쓰고 바로 읽는 방식으로 연습하면 돼요. 내 컴퓨터에서 실행하면 파일이 실제로 남는 것을 확인할 수 있어요.",
      ],
    },
    example: {
      title: "예제: 점수 저장하고 불러오기",
      desc: "숫자를 파일에 쓰고 fscanf로 다시 읽어 평균을 구합니다.",
      code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "80 92 76 88\\n");
    fclose(fp);

    fp = fopen("scores.txt", "r");
    int sum = 0, value;
    for (int i = 0; i < 4; i++) {
        fscanf(fp, "%d", &value);
        sum += value;
    }
    fclose(fp);
    printf("불러온 점수 평균: %.1f\\n", (double)sum / 4);
    return 0;
}`,
    },
    exercise: {
      title: "실습 11: 한 줄 메모장",
      task: "\"C언어 공부 중\"이라는 문장을 note.txt 파일에 쓰고, 다시 읽어서 아래 형식으로 출력하세요.\n\n메모: C언어 공부 중",
      starter: `#include <stdio.h>

int main(void) {
    // 1) \"w\" 모드로 열어 문장을 쓰고 닫으세요

    // 2) \"r\" 모드로 열어 fgets로 읽고 출력하세요

    return 0;
}`,
      stdin: "",
      expected: "메모: C언어 공부 중",
      hint: "쓸 때 줄바꿈을 넣지 않으면 읽은 문자열에도 줄바꿈이 없어요. printf(\"메모: %s\\n\", line); 로 출력하세요.",
    },
    summary: [
      "fopen 모드: r 읽기, w 새로 쓰기, a 이어 쓰기",
      "fprintf/fscanf/fgets로 쓰고 읽고, fclose로 닫는다",
      "열기 실패(NULL) 검사는 필수 습관",
    ],
  },
  {
    id: "ch12",
    title: "동적 메모리와 마무리",
    subtitle: "malloc, 전처리기, 종합 프로젝트",
    color: "#0e7c86",
    image: "hero",
    goals: [
      "malloc과 free로 메모리를 빌리고 반납한다",
      "#define과 헤더 파일의 역할을 안다",
      "지금까지 배운 것을 종합 프로젝트로 엮는다",
    ],
    slides: [
      {
        title: "실행 중에 정해지는 크기",
        bullets: [
          "배열 크기는 보통 컴파일할 때 정해져요",
          "학생 수가 실행 중에 정해지면 어떻게 할까요?",
          "malloc은 힙(heap) 영역에서 메모리를 빌려줘요",
          "#include <stdlib.h> 가 필요해요",
        ],
        diagram: "heap",
        cici: "필요한 만큼만 빌리고, 다 쓰면 꼭 반납하기! 도서관 책이랑 똑같아.",
      },
      {
        title: "malloc과 free",
        bullets: [
          "int *arr = malloc(sizeof(int) * n); — n칸 빌리기",
          "빌린 메모리는 배열처럼 arr[i]로 써요",
          "다 쓰면 free(arr); 로 반납해요",
          "반납을 잊으면 메모리 누수(leak)가 생겨요",
        ],
        code: {
          title: "크기를 입력받아 배열 만들기",
          stdin: "4",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
    free(arr);
    return 0;
}`,
        },
      },
      {
        title: "전처리기: #으로 시작하는 명령",
        bullets: [
          "#include: 다른 파일의 내용을 가져와요",
          "#define MAX 100: 이름에 값을 붙이는 매크로예요",
          "컴파일 전에 먼저 처리돼서 '전'처리기예요",
          "함수 선언을 모아 둔 것이 헤더 파일(.h)이에요",
        ],
        code: {
          title: "매크로 활용",
          code: `#include <stdio.h>
#define MAX_SCORE 100
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("만점: %d점\\n", MAX_SCORE);
    printf("7의 제곱: %d\\n", SQUARE(7));
    return 0;
}`,
        },
      },
      {
        title: "종합 프로젝트: 성적 관리",
        bullets: [
          "구조체 + 배열 + 함수 + 반복문이 한자리에 모여요",
          "입력, 계산, 출력을 함수로 나누면 읽기 쉬워요",
          "아래 예제를 실행하고 기능을 하나 더 붙여 보세요",
          "여기까지 왔다면 C의 뼈대는 완성된 거예요!",
        ],
        code: {
          title: "미니 성적 관리",
          code: `#include <stdio.h>

typedef struct {
    char name[20];
    int score;
} Student;

double average(Student cls[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += cls[i].score;
    return (double)sum / n;
}

int main(void) {
    Student cls[3] = {{"민준", 88}, {"서연", 95}, {"지호", 76}};
    for (int i = 0; i < 3; i++) {
        printf("%s: %d점 (%s)\\n", cls[i].name, cls[i].score,
               cls[i].score >= 80 ? "우수" : "노력");
    }
    printf("반 평균: %.1f점\\n", average(cls, 3));
    return 0;
}`,
        },
      },
    ],
    ciciDetail: {
      title: "씨씨의 상세 설명: 스택과 힙, 그리고 다음 단계",
      pose: "cheer",
      paragraphs: [
        "지역 변수는 스택(stack) 영역에 살다가 함수가 끝나면 자동으로 사라져요. malloc으로 빌린 힙(heap) 메모리는 free할 때까지 남아 있어서, 함수 밖으로 데이터를 건네거나 크기가 변하는 자료구조(연결 리스트, 트리)를 만들 때 쓰여요.",
        "대신 책임도 따라와요. 빌린 메모리를 반납하지 않으면 누수, 반납한 뒤 또 쓰면 오류, 두 번 반납해도 오류예요. 'malloc 한 번에 free 한 번' 짝을 맞추는 습관이 중요해요.",
        "이제 여러분은 변수, 조건, 반복, 배열, 함수, 포인터, 구조체, 파일, 동적 메모리까지 C의 전체 지도를 한 바퀴 돌았어요. 다음 단계로는 작은 프로젝트(주소록, 가계부, 숫자 야구 게임)를 직접 만들어 보거나, 자료구조와 알고리즘으로 넘어가면 좋아요. 씨씨와의 여행은 여기까지, 정말 수고했어요!",
      ],
    },
    example: {
      title: "예제: 동적 배열로 합계 구하기",
      desc: "개수를 입력받아 그만큼 메모리를 빌리고 1부터 채워 합을 구합니다.",
      stdin: "10",
      code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        arr[i] = i + 1;
        sum += arr[i];
    }
    printf("1부터 %d까지 합: %d\\n", n, sum);
    free(arr);
    return 0;
}`,
    },
    exercise: {
      title: "실습 12: 졸업 과제",
      task: "입력으로 주어지는 n(입력 칸: 5)만큼 int 배열을 malloc으로 만들고, 2의 거듭제곱(1, 2, 4, 8, 16)을 채워 공백으로 구분해 출력하세요. 마지막에 free도 잊지 마세요.\n\n1 2 4 8 16",
      starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // arr[0]=1, 이후는 앞 칸의 두 배로 채우세요

    // 공백으로 구분해 출력하세요

    free(arr);
    return 0;
}`,
      stdin: "5",
      expected: "1 2 4 8 16",
      hint: "arr[0] = 1; for (int i = 1; i < n; i++) arr[i] = arr[i-1] * 2; 로 채우고, 출력은 printf(\"%d%s\", arr[i], i < n-1 ? \" \" : \"\\n\"); 처럼 하면 돼요.",
    },
    summary: [
      "malloc으로 빌리고 free로 반납하는 짝을 지킨다",
      "#include와 #define은 컴파일 전에 처리된다",
      "구조체·함수·반복문을 엮으면 작은 프로그램이 완성된다",
    ],
  },
];

/* ---------- 기본 골격 + 확장 콘텐츠 병합 ---------- */
const LEVEL_RANK: Record<ExerciseLevel, number> = {
  기초: 0,
  기본: 1,
  응용: 2,
  도전: 3,
};

export const CHAPTERS: Chapter[] = BASE_CHAPTERS.map((base) => {
  const ex = EXPANSION[base.id];
  if (!ex) throw new Error(`확장 콘텐츠가 없는 챕터: ${base.id}`);
  const ex2 = EXPANSION2[base.id];
  if (!ex2) throw new Error(`2배 확장 콘텐츠가 없는 챕터: ${base.id}`);
  const { exercise: legacyExercise, ...rest } = base;
  const legacy: Exercise = {
    id: "legacy",
    level: ex.legacyLevel,
    ...legacyExercise,
    title: legacyExercise.title.replace(/^실습 \d+:\s*/, ""),
    solution: ex.legacySolution,
    legacy: true,
  };
  const firstExercises = [...ex.exercises];
  firstExercises.splice(ex.legacyIndex, 0, legacy);
  // 기존 5개와 신규 5개를 난이도 순으로 섞어 기초→도전 흐름을 유지한다
  // (같은 난이도 안에서는 기존 실습이 먼저 온다)
  const exercises = [...firstExercises, ...ex2.exercises]
    .map((exercise, i) => ({ exercise, i }))
    .sort(
      (a, b) =>
        LEVEL_RANK[a.exercise.level] - LEVEL_RANK[b.exercise.level] ||
        a.i - b.i,
    )
    .map(({ exercise }) => exercise);
  const pitfalls = [...ex.pitfalls, ...ex2.pitfalls];
  const summary = [...base.summary, ...ex.extraSummary, ...ex2.extraSummary];
  const pitfallSlide: Slide = {
    title: "흔한 실수와 주의점",
    bullets: pitfalls.map((p) => `${p.title} — ${p.fix}`),
    cici: "실수는 누구나 해. 중요한 건 오류 메시지를 읽고 원인을 찾는 습관이야!",
  };
  const summarySlide: Slide = {
    title: "챕터 정리",
    bullets: summary,
    cici: "여기까지 이해했다면 아래 실습 10개에 도전해 보자. 기초부터 차근차근!",
  };
  return {
    ...rest,
    goals: [...base.goals, ...ex.extraGoals, ...ex2.extraGoals],
    slides: [
      ...base.slides,
      ...ex.extraSlides,
      ...ex2.extraSlides,
      pitfallSlide,
      summarySlide,
    ],
    lecture: [...ex.lecture, ...ex2.lecture],
    pitfalls,
    ciciDetail: {
      ...base.ciciDetail,
      paragraphs: [
        ...base.ciciDetail.paragraphs,
        ...ex.extraCici,
        ...ex2.extraCici,
      ],
    },
    exercises,
    summary,
  };
});

export const TOTAL_EXERCISES = CHAPTERS.reduce(
  (n, c) => n + c.exercises.length,
  0,
);
