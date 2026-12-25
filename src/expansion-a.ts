// 확장 콘텐츠 A: 1~4챕터 (추가 슬라이드, 강의 본문, 흔한 실수, 실습 4개씩)
import type { ChapterExpansion } from "./course";

export const EXPANSION_A: Record<string, ChapterExpansion> = {
  ch01: {
    extraGoals: [
      "컴파일 오류 메시지를 읽고 원인이 된 줄을 찾을 수 있다",
      "이스케이프 문자 \\n, \\t, \\\", \\\\를 구분해 쓸 수 있다",
    ],
    extraSlides: [
      {
        title: "이스케이프 문자 모음",
        bullets: [
          "\\n 줄바꿈, \\t 탭(칸 맞추기), \\\\ 역슬래시 자체",
          "\\\" 는 문자열 안에서 큰따옴표를 찍을 때 써요",
          "역슬래시 뒤 글자 하나가 특별한 뜻을 가져요",
          "아래 예제를 실행해 탭 간격을 눈으로 확인하세요",
        ],
        code: {
          title: "escape.c",
          code: `#include <stdio.h>

int main(void) {
    printf("이름\\t점수\\n");
    printf("씨씨\\t100\\n");
    printf("그는 \\"안녕!\\"이라고 했어요\\n");
    printf("경로: C:\\\\study\\\\c\\n");
    return 0;
}`,
        },
      },
      {
        title: "컴파일 오류 읽는 법",
        bullets: [
          "오류 메시지는 '파일:줄번호:열' 순서로 위치를 알려줘요",
          "첫 번째 오류부터 고치세요. 뒤 오류는 연쇄 반응일 수 있어요",
          "expected ';' 는 세미콜론이 빠졌다는 뜻이에요",
          "undeclared 는 선언하지 않은 이름을 썼다는 뜻이에요",
        ],
        cici: "오류 메시지는 혼내는 게 아니라 길 안내야. 줄 번호부터 확인하는 습관을 들이자!",
      },
      {
        title: "읽기 좋은 코드 습관",
        bullets: [
          "중괄호 안쪽은 공백 4칸 들여쓰기로 단계를 표시해요",
          "한 줄에 문장 하나씩 쓰면 오류 찾기가 쉬워요",
          "변수와 함수 이름은 뜻이 드러나게 지어요",
          "주석은 '왜' 했는지를 적을 때 가장 쓸모 있어요",
        ],
        code: {
          title: "들여쓰기 비교",
          code: `#include <stdio.h>

int main(void) {
    // 들여쓰기가 있으면 구조가 한눈에 보여요
    printf("첫째 줄\\n");
    printf("둘째 줄\\n");
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "C언어는 왜 지금도 쓰일까?",
        body: [
          "C는 1972년 벨 연구소에서 유닉스 운영체제를 만들기 위해 탄생했어요. 운영체제처럼 하드웨어를 직접 다루는 프로그램을 짜려면 기계와 가깝고 빠른 언어가 필요했거든요. 반세기가 지난 지금도 리눅스 커널, 임베디드 기기, 데이터베이스 엔진, 게임 엔진의 핵심 부분은 C나 C++로 만들어져요.",
          "C를 배우는 또 다른 이유는 '컴퓨터가 실제로 어떻게 일하는지'를 보여 주기 때문이에요. 메모리 주소, 값 복사, 자료형 크기 같은 개념을 직접 만지다 보면 다른 언어를 배울 때도 내부 동작을 상상할 수 있어요. 그래서 대학 컴퓨터공학의 첫 언어로 오랫동안 사랑받아 왔어요.",
        ],
      },
      {
        heading: "소스 코드에서 실행 파일까지, 네 단계",
        body: [
          "우리가 작성한 .c 파일은 사람이 읽는 글이에요. 컴퓨터가 실행하려면 번역이 필요한데, 이 과정은 크게 전처리 → 컴파일 → 어셈블 → 링크 네 단계로 나뉘어요. 전처리기는 #include와 #define을 먼저 처리하고, 컴파일러는 C 코드를 어셈블리어로, 어셈블러는 기계어로 바꿔요. 마지막으로 링커가 printf 같은 라이브러리 함수를 붙여 실행 파일을 완성해요.",
          "이 강좌의 실행 버튼은 브라우저에 내장된 실제 Clang 22 컴파일러를 사용해요. 문법 오류가 있으면 컴파일 단계에서 멈추고, 실행 자체가 시작되지 않아요. 반면 0으로 나누기처럼 실행 중에 생기는 문제는 컴파일은 통과하지만 실행이 비정상 종료돼요. '컴파일 오류'와 '실행 오류'를 구분하는 것이 디버깅의 첫걸음이에요.",
        ],
        diagram: "compile",
      },
      {
        heading: "프로그램의 뼈대 해부하기",
        body: [
          "모든 C 프로그램은 비슷한 뼈대를 가져요. 맨 위의 #include는 도구 상자를 가져오는 줄, int main(void)는 프로그램의 입구, 중괄호 { } 사이는 실행할 문장들, return 0은 정상 종료 신호예요. 문장 끝의 세미콜론은 마침표와 같아서, 빼먹으면 컴파일러가 다음 줄까지 한 문장으로 읽어 오류를 내요.",
          "printf의 첫 번째 인자는 '형식 문자열'이에요. 따옴표 안의 글자는 그대로 출력되고, \\n 같은 이스케이프 문자는 줄바꿈 같은 특별한 동작으로 바뀌어요. 뒤 챕터에서 %d 같은 서식 문자를 배우면 숫자나 변수 값도 이 자리에 끼워 넣을 수 있게 돼요.",
        ],
        code: {
          title: "뼈대 해부",
          code: `#include <stdio.h>   // 1. 도구 상자 가져오기

int main(void) {     // 2. 프로그램 입구
    printf("시작!\\n");  // 3. 문장 (끝에 세미콜론)
    return 0;        // 4. 정상 종료 신호
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "세미콜론 빼먹기",
        desc: "printf(...) 뒤에 ; 를 빼먹으면 다음 줄에서 오류가 표시돼 헷갈리기 쉬워요.",
        fix: "오류 줄 바로 위 문장의 끝부터 확인하세요",
      },
      {
        title: "따옴표 짝 맞추기",
        desc: "문자열은 큰따옴표 \"...\" 로 감싸요. 한쪽만 쓰거나 한글 따옴표를 쓰면 오류가 나요.",
        fix: "키보드의 곧은 큰따옴표로 짝을 맞추세요",
      },
      {
        title: "main 철자와 대소문자",
        desc: "C는 대소문자를 구분해요. Main, PRINTF처럼 쓰면 다른 이름으로 취급돼 오류가 나요.",
        fix: "main, printf는 전부 소문자로 쓰세요",
      },
    ],
    extraCici: [
      "참고로 return 0의 종료 코드는 이 강좌의 출력 화면 아래에도 표시돼요. 프로그램이 정상적으로 끝나면 '종료 코드 0'이 보이죠. 나중에 조건문과 반복문을 배우면 종료 코드로 성공과 실패를 구분하는 프로그램도 만들 수 있어요.",
      "첫 챕터에서는 외울 게 많아 보이지만, 사실 뼈대는 매번 똑같아요. 실습을 몇 번 반복하면 #include부터 return 0까지 손이 먼저 움직이게 될 거예요. 모르는 단어가 나와도 괜찮아요. 챕터가 진행될수록 하나씩 풀어 설명할게요.",
    ],
    extraSummary: [
      "컴파일 오류는 줄 번호부터, 첫 번째 오류부터 고친다",
      "\\t는 탭, \\\"는 따옴표, \\\\는 역슬래시 자체를 찍는다",
      "들여쓰기와 한 줄 한 문장이 읽기 좋은 코드의 기본이다",
    ],
    legacyLevel: "기초",
    legacyIndex: 0,
    legacySolution: `#include <stdio.h>

int main(void) {
    printf("안녕하세요!\\n");
    printf("C언어를 배우고 있어요.\\n");
    printf("잘 부탁드립니다!\\n");
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "별 계단 출력",
        task: "printf를 세 번 사용해 아래와 똑같이 별 계단을 출력하세요.\n\n*\n**\n***",
        starter: `#include <stdio.h>

int main(void) {
    // 별을 한 개, 두 개, 세 개씩 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "*\n**\n***",
        hint: "printf(\"*\\n\"); printf(\"**\\n\"); 처럼 한 줄씩 출력하면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("*\\n");
    printf("**\\n");
    printf("***\\n");
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "탭으로 표 맞추기",
        task: "\\t(탭)를 이용해 이름과 점수를 칸 맞춰 출력하세요. 아래 출력에서 이름과 점수 사이는 탭 문자 하나예요.\n\n이름\t점수\n씨씨\t100",
        starter: `#include <stdio.h>

int main(void) {
    // \\t를 넣어 두 줄을 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "이름\t점수\n씨씨\t100",
        hint: "printf(\"이름\\t점수\\n\"); 처럼 문자열 안에 \\t를 넣으면 탭이 출력돼요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("이름\\t점수\\n");
    printf("씨씨\\t100\\n");
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "계산 결과 출력하기",
        task: "printf의 서식 문자 %d를 이용해 계산 결과를 출력하세요. 숫자 7, 6, 12는 직접 적지 말고 3 + 4처럼 계산식으로 구하세요.\n\n3 + 4 = 7\n10 - 4 = 6\n3 x 4 = 12",
        starter: `#include <stdio.h>

int main(void) {
    printf("3 + 4 = %d\\n", 3 + 4);
    // 나머지 두 줄도 같은 방식으로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "3 + 4 = 7\n10 - 4 = 6\n3 x 4 = 12",
        hint: "%d 자리에 계산식의 결과가 끼워져요. printf(\"10 - 4 = %d\\n\", 10 - 4); 처럼 쓰세요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("3 + 4 = %d\\n", 3 + 4);
    printf("10 - 4 = %d\\n", 10 - 4);
    printf("3 x 4 = %d\\n", 3 * 4);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "상자 그리기",
        task: "printf만으로 아래 상자 모양을 출력하세요. 가로줄은 +----+ 입니다.\n\n+----+\n| C! |\n+----+",
        starter: `#include <stdio.h>

int main(void) {
    // 세 줄을 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "+----+\n| C! |\n+----+",
        hint: "가운데 줄은 \"| C! |\"예요. 공백 위치까지 똑같이 맞춰 보세요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("+----+\\n");
    printf("| C! |\\n");
    printf("+----+\\n");
    return 0;
}`,
      },
    ],
  },

  ch02: {
    extraGoals: [
      "long, float, unsigned 등 자료형의 크기와 범위를 구분한다",
      "자동 형 변환과 명시적 형 변환(캐스팅)을 사용할 수 있다",
    ],
    extraSlides: [
      {
        title: "자료형 가족 더 만나기",
        bullets: [
          "short(2바이트), int(4), long long(8): 정수 크기 선택",
          "float(4바이트)보다 double(8)이 더 정밀해요",
          "unsigned int: 음수 없이 0부터 더 큰 수까지",
          "범위를 넘으면 값이 감겨 버리니(오버플로) 주의!",
        ],
        diagram: "types",
        code: {
          title: "크기 확인",
          code: `#include <stdio.h>

int main(void) {
    printf("short: %zu바이트\\n", sizeof(short));
    printf("long long: %zu바이트\\n", sizeof(long long));
    printf("float: %zu바이트\\n", sizeof(float));
    return 0;
}`,
        },
      },
      {
        title: "형 변환: 상자 옮겨 담기",
        bullets: [
          "int를 double에 넣으면 자동으로 실수가 돼요",
          "double을 int에 넣으면 소수점 아래가 잘려요",
          "(double)7 / 2 처럼 캐스팅하면 실수 나눗셈이 돼요",
          "7 / 2는 정수끼리라 결과도 정수 3이에요",
        ],
        code: {
          title: "나눗셈의 함정",
          code: `#include <stdio.h>

int main(void) {
    printf("7 / 2 = %d\\n", 7 / 2);
    printf("7.0 / 2 = %.1f\\n", 7.0 / 2);
    printf("(double)7 / 2 = %.1f\\n", (double)7 / 2);
    return 0;
}`,
        },
        cici: "평균 구할 때 소수점이 사라지면 십중팔구 정수 나눗셈 때문이야!",
      },
      {
        title: "변수의 범위와 수명",
        bullets: [
          "중괄호 { } 안에서 만든 변수는 그 안에서만 살아요",
          "범위를 벗어나면 변수는 사라져요",
          "같은 이름의 변수를 안쪽에 또 만들면 안쪽이 우선해요",
          "함수 챕터에서 지역 변수로 다시 만나요",
        ],
        code: {
          title: "범위 실험",
          code: `#include <stdio.h>

int main(void) {
    int x = 10;
    {
        int x = 99;
        printf("안쪽 x: %d\\n", x);
    }
    printf("바깥 x: %d\\n", x);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "메모리는 주소가 있는 칸의 연속",
        body: [
          "컴퓨터 메모리는 바이트 단위 칸이 길게 이어진 구조이고, 칸마다 주소가 붙어 있어요. 변수를 선언하면 컴파일러가 자료형 크기만큼 칸을 확보하고, 그 시작 주소를 변수 이름과 연결해요. int age = 17; 이면 4바이트 칸에 17이 이진수로 저장되고, 이후 age를 읽으면 그 칸의 값을 꺼내 와요.",
          "그래서 자료형은 두 가지를 정해요. 몇 바이트를 쓸지와, 그 비트를 어떻게 해석할지예요. 같은 4바이트라도 int로 읽으면 정수, float로 읽으면 실수가 돼요. 포인터 챕터에서 주소를 직접 다루게 되면 이 그림이 훨씬 선명해져요.",
        ],
        diagram: "memory",
      },
      {
        heading: "정수형의 범위와 오버플로",
        body: [
          "int가 보통 4바이트(32비트)이므로 표현 범위는 약 -21억부터 21억까지예요. 이 범위를 넘는 값을 넣으면 오버플로가 일어나 값이 반대쪽 끝으로 감겨 버려요. 예를 들어 int 최댓값에 1을 더하면 음수가 돼요. 큰 수를 다룰 때는 long long(8바이트)을 쓰면 약 922경까지 표현할 수 있어요.",
          "unsigned를 붙이면 부호 비트까지 숫자에 써서 0부터 약 42억까지 표현해요. 대신 음수를 넣으면 아주 큰 양수로 해석돼요. 개수나 크기처럼 음수가 없는 값에 주로 쓰이며, sizeof의 결과 타입인 size_t도 unsigned 계열이에요.",
        ],
        code: {
          title: "오버플로 눈으로 보기",
          code: `#include <stdio.h>
#include <limits.h>

int main(void) {
    int big = INT_MAX;
    printf("int 최댓값: %d\\n", big);
    printf("여기에 1을 더하면: %d\\n", big + 1);
    long long huge = 9000000000LL;
    printf("long long: %lld\\n", huge);
    return 0;
}`,
        },
      },
      {
        heading: "실수형과 정밀도",
        body: [
          "double은 8바이트로 소수점 아래 약 15자리까지 정확히 표현해요. 다만 0.1처럼 이진수로 딱 떨어지지 않는 수는 근삿값으로 저장돼요. 그래서 0.1 + 0.2를 %.17f로 출력하면 0.30000000000000004 같은 값이 보여요. 돈 계산처럼 정확도가 중요한 곳에서는 정수(원 단위)로 다루는 경우가 많아요.",
          "float은 4바이트라 정밀도가 약 7자리로 낮아요. 특별한 이유가 없으면 실수는 double을 기본으로 쓰는 것이 좋아요. printf에서 %f는 double을 받으며, %.2f처럼 자리수를 지정하면 반올림해서 보여 줘요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "초기화하지 않은 변수 사용",
        desc: "int score; 만 선언하고 바로 출력하면 쓰레기 값이 나와요. 실행할 때마다 달라질 수 있어요.",
        fix: "선언할 때 초기값을 함께 넣으세요",
      },
      {
        title: "정수 나눗셈의 소수점 실종",
        desc: "7 / 2는 3.5가 아니라 3이에요. 평균이 정수로만 나온다면 이 함정이에요.",
        fix: "(double)7 / 2처럼 한쪽을 실수로 바꾸세요",
      },
      {
        title: "변수 이름 규칙 위반",
        desc: "2score처럼 숫자로 시작하거나 my score처럼 공백을 넣으면 오류가 나요. int 같은 예약어도 쓸 수 없어요.",
        fix: "영문·숫자·_ 조합으로, 숫자로 시작하지 않게 지으세요",
      },
    ],
    extraCici: [
      "변수 이름을 지을 때 팁 하나! totalScore처럼 단어 첫 글자를 대문자로 잇는 camelCase나 total_score 같은 snake_case 중 하나로 통일하면 코드가 훨씬 읽기 쉬워져요. C 표준 라이브러리는 snake_case를 주로 써요.",
      "그리고 const 상수는 대문자로 쓰는 관습이 있어요. const double PI = 3.14159; 처럼요. 이름만 봐도 '바꾸면 안 되는 값'임을 알 수 있죠. 다음 챕터에서는 이 상자들에 키보드 입력으로 값을 채워 넣는 법을 배워요.",
    ],
    extraSummary: [
      "int 범위를 넘으면 오버플로로 값이 감긴다, 큰 수는 long long",
      "실수는 double이 기본, 0.1 같은 수는 근삿값으로 저장된다",
      "캐스팅 (double)로 정수 나눗셈의 소수점을 살릴 수 있다",
    ],
    legacyLevel: "기초",
    legacyIndex: 0,
    legacySolution: `#include <stdio.h>

int main(void) {
    int year = 2026;
    double temp = 36.5;
    char mark = 'O';
    printf("연도: %d\\n", year);
    printf("체온: %.1f도\\n", temp);
    printf("표시: %c\\n", mark);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "변수 값 바꾸기",
        task: "int 변수 a에 10을 넣고 출력한 뒤, 25로 바꿔 다시 출력하세요.\n\na = 10\na = 25",
        starter: `#include <stdio.h>

int main(void) {
    int a = 10;
    printf("a = %d\\n", a);
    // a를 25로 바꾸고 다시 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "a = 10\na = 25",
        hint: "a = 25; 라고 다시 대입하면 상자 속 값이 교체돼요.",
        solution: `#include <stdio.h>

int main(void) {
    int a = 10;
    printf("a = %d\\n", a);
    a = 25;
    printf("a = %d\\n", a);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "두 변수 값 교환",
        task: "a = 3, b = 7인 두 변수의 값을 임시 변수 temp를 이용해 서로 바꾸고 출력하세요.\n\na = 7, b = 3",
        starter: `#include <stdio.h>

int main(void) {
    int a = 3, b = 7;
    int temp;
    // temp를 이용해 a와 b를 교환하세요

    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
        stdin: "",
        expected: "a = 7, b = 3",
        hint: "temp = a; a = b; b = temp; 순서로 옮기면 값이 사라지지 않아요.",
        solution: `#include <stdio.h>

int main(void) {
    int a = 3, b = 7;
    int temp;
    temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "원의 둘레 구하기",
        task: "const double PI = 3.14, 반지름 radius = 5로 원의 둘레(2 x PI x radius)를 소수점 첫째 자리까지 출력하세요.\n\n둘레: 31.4",
        starter: `#include <stdio.h>

int main(void) {
    const double PI = 3.14;
    int radius = 5;
    // 둘레를 계산해 %.1f로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "둘레: 31.4",
        hint: "printf(\"둘레: %.1f\\n\", 2 * PI * radius); 처럼 계산식을 바로 넣어도 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    const double PI = 3.14;
    int radius = 5;
    printf("둘레: %.1f\\n", 2 * PI * radius);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "정수 나눗셈과 실수 나눗셈",
        task: "7 / 2의 정수 나눗셈 결과와, 캐스팅을 이용한 실수 나눗셈 결과를 각각 출력하세요.\n\n정수 나눗셈: 3\n실수 나눗셈: 3.5",
        starter: `#include <stdio.h>

int main(void) {
    printf("정수 나눗셈: %d\\n", 7 / 2);
    // (double) 캐스팅으로 실수 나눗셈 결과를 %.1f로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "정수 나눗셈: 3\n실수 나눗셈: 3.5",
        hint: "(double)7 / 2 로 쓰면 한쪽이 실수가 되어 결과도 실수가 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("정수 나눗셈: %d\\n", 7 / 2);
    printf("실수 나눗셈: %.1f\\n", (double)7 / 2);
    return 0;
}`,
      },
    ],
  },
};
