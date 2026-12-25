// 2배 확장 콘텐츠 A: 1~2챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_A: Record<string, ChapterExpansion2> = {
  ch01: {
    extraGoals: [
      "전처리기 지시문 #include와 #define의 역할을 구분할 수 있다",
      "문자 'A'와 문자열 \"A\"의 차이를 설명할 수 있다",
      "ASCII 코드로 글자가 숫자로 저장됨을 확인할 수 있다",
      "컴파일 오류·실행 오류·논리 오류를 구분할 수 있다",
    ],
    extraSlides: [
      {
        title: "소스 파일과 확장자 .c",
        bullets: [
          "C 코드는 보통 hello.c처럼 .c 확장자 파일에 저장해요",
          "파일 이름은 영문 소문자와 밑줄(_) 조합이 안전해요",
          "컴파일하면 실행 파일이 따로 만들어져요",
          "소스 파일은 설계도, 실행 파일은 완성품이에요",
        ],
        cici: "파일 이름에 공백이나 한글을 넣으면 도구마다 다르게 동작할 수 있어. hello.c처럼 단순하게 짓자!",
      },
      {
        title: "전처리기: #으로 시작하는 줄",
        bullets: [
          "#include : 다른 파일의 내용을 가져와 붙여요",
          "#define : 이름에 값을 붙여 두는 치환 규칙이에요",
          "전처리기는 컴파일보다 먼저, 글자 치환만 해요",
          "# 줄 끝에는 세미콜론을 붙이지 않아요",
        ],
        code: {
          title: "define.c",
          code: `#include <stdio.h>
#define SCHOOL "씨씨학교"
#define STUDENTS 30

int main(void) {
    printf("%s 학생은 %d명\\n", SCHOOL, STUDENTS);
    return 0;
}`,
        },
      },
      {
        title: "표준 라이브러리 지도",
        bullets: [
          "stdio.h : printf, scanf 같은 입출력 도구",
          "stdlib.h : 메모리, 난수, 프로그램 종료 도구",
          "string.h : 문자열을 다루는 도구 모음",
          "math.h : 제곱근, 거듭제곱 같은 수학 함수",
          "ctype.h : 문자 종류 판별, time.h : 시간 도구",
        ],
        cici: "도구가 필요하면 먼저 '표준 라이브러리에 있지 않을까?'를 떠올려 봐. 바퀴를 다시 발명하지 않는 게 프로그래머의 지혜야.",
      },
      {
        title: "문자 하나 vs 문자열",
        bullets: [
          "'A' 작은따옴표는 문자 딱 하나예요",
          "\"A\" 큰따옴표는 문자 배열인 문자열이에요",
          "문자는 %c, 문자열은 %s로 출력해요",
          "문자열 끝에는 보이지 않는 \\0이 붙어 있어요",
        ],
        code: {
          title: "char_vs_string.c",
          code: `#include <stdio.h>

int main(void) {
    printf("문자: %c\\n", 'A');
    printf("문자열: %s\\n", "A");
    printf("문자열: %s\\n", "ABC");
    return 0;
}`,
        },
      },
      {
        title: "ASCII: 글자도 숫자다",
        bullets: [
          "컴퓨터는 글자를 숫자 코드로 저장해요",
          "'A'는 65, 'a'는 97, '0'은 48이에요",
          "%d로 문자를 찍으면 코드 번호가 보여요",
          "대문자와 소문자는 32 차이로 나란히 배치돼요",
        ],
        code: {
          title: "ascii.c",
          code: `#include <stdio.h>

int main(void) {
    printf("'A' = %d\\n", 'A');
    printf("'a' = %d\\n", 'a');
    printf("'0' = %d\\n", '0');
    printf("65번 글자 = %c\\n", 65);
    return 0;
}`,
        },
      },
      {
        title: "종료 코드: return 값의 의미",
        bullets: [
          "main의 return 값은 운영체제에게 보내는 신호예요",
          "0은 정상 종료, 0이 아니면 문제가 생겼다는 뜻이에요",
          "이 강좌의 출력 화면 아래에 종료 코드가 표시돼요",
          "return을 만나면 그 자리에서 프로그램이 끝나요",
        ],
        code: {
          title: "exit_code.c",
          code: `#include <stdio.h>

int main(void) {
    printf("여기까지 실행돼요\\n");
    return 3;
    printf("이 줄은 실행되지 않아요\\n");
}`,
        },
        cici: "실행해 보면 종료 코드 3이 보일 거야. return 아래 줄은 도달할 수 없는 코드라 경고가 뜰 수도 있어!",
      },
      {
        title: "오류의 세 종류",
        bullets: [
          "컴파일 오류: 문법이 틀려 번역 자체가 안 돼요",
          "실행 오류: 0으로 나누기처럼 실행 중 멈춰요",
          "논리 오류: 실행은 되지만 결과가 틀려요",
          "논리 오류는 컴파일러가 못 잡아 가장 찾기 어려워요",
        ],
        diagram: "compile",
      },
      {
        title: "printf로 그림 그리기",
        bullets: [
          "공백과 별을 조합하면 그림도 그릴 수 있어요",
          "한 줄씩 printf를 쓰면 모양을 통제하기 쉬워요",
          "반복문을 배우면 이런 그림을 자동으로 그려요",
          "아래 하트를 실행해 모양을 확인해 보세요",
        ],
        code: {
          title: "heart.c",
          code: `#include <stdio.h>

int main(void) {
    printf(" **   ** \\n");
    printf("**** ****\\n");
    printf(" ******* \\n");
    printf("  *****  \\n");
    printf("   ***   \\n");
    printf("    *    \\n");
    return 0;
}`,
        },
      },
      {
        title: "C 표준 버전 이야기",
        bullets: [
          "1989년 C89로 처음 표준이 정해졌어요",
          "C99에서 // 주석과 중간 선언이 공식화됐어요",
          "이 강좌는 C17 표준으로 컴파일해요",
          "최신 C23에서는 몇 가지 문법이 더 편해졌어요",
          "기본 뼈대는 어느 버전에서나 똑같아요",
        ],
        cici: "버전이 달라도 main과 printf는 그대로야. 지금 배우는 기초는 수십 년째 변하지 않은 핵심이지!",
      },
    ],
    lecture: [
      {
        heading: "전처리기는 컴파일 전에 일한다",
        body: [
          "#으로 시작하는 줄은 컴파일러가 아니라 전처리기(preprocessor)가 먼저 처리해요. #include <stdio.h>는 stdio.h 파일의 내용을 그 자리에 통째로 붙여 넣는 명령이고, #define STUDENTS 30은 코드 속 STUDENTS라는 단어를 전부 30으로 바꿔 치는 규칙이에요. 전처리기는 C 문법을 이해하지 못하고 글자만 치환하기 때문에, #define으로 만든 상수에는 자료형 검사가 일어나지 않아요.",
          "그래서 #define 줄 끝에 세미콜론을 붙이면 그 세미콜론까지 치환 결과에 포함되어 엉뚱한 오류가 생길 수 있어요. 값을 바꾸지 못하게 고정하는 용도라면 뒤에서 배울 const가 더 안전하지만, 배열 크기처럼 컴파일 시점에 값이 필요한 자리에서는 #define이 여전히 널리 쓰여요.",
        ],
        code: {
          title: "전처리기 치환 확인",
          code: `#include <stdio.h>
#define PRICE 1500
#define COUNT 4

int main(void) {
    printf("총액: %d원\\n", PRICE * COUNT);
    return 0;
}`,
        },
      },
      {
        heading: "글자는 숫자로 저장된다: ASCII와 인코딩",
        body: [
          "컴퓨터 메모리는 숫자만 저장할 수 있어서, 글자마다 번호를 정해 두었어요. 영문과 기본 기호의 번호표가 ASCII 코드예요. 'A'는 65, 'B'는 66처럼 알파벳이 순서대로 배치되어 있어서, 문자에 1을 더하면 다음 글자가 되는 재미있는 연산이 가능해요. 이 성질은 뒤 챕터에서 대소문자 변환 같은 문제에 쓰여요.",
          "한글은 ASCII에 없어서 UTF-8 같은 인코딩으로 여러 바이트에 나눠 저장해요. 그래서 printf로 한글을 출력하는 것은 되지만, 문자 하나를 char 변수에 담는 것은 영문·숫자·기호까지만 가능해요. 문자열 챕터에서 이 차이를 다시 만나게 돼요.",
        ],
        code: {
          title: "다음 글자 만들기",
          code: `#include <stdio.h>

int main(void) {
    printf("%c 다음은 %c\\n", 'A', 'A' + 1);
    printf("%c 다음은 %c\\n", 'x', 'x' + 1);
    return 0;
}`,
        },
      },
      {
        heading: "디버깅: 오류를 찾는 순서",
        body: [
          "오류를 만나면 당황하지 말고 순서를 정해 보세요. 첫째, 오류 메시지의 줄 번호를 확인해요. 둘째, 그 줄과 바로 위 줄의 세미콜론·따옴표·중괄호 짝을 살펴요. 셋째, 첫 번째 오류만 고치고 다시 실행해요. 뒤쪽 오류는 첫 오류의 연쇄 반응인 경우가 많아서, 한 번에 다 고치려 하면 오히려 길을 잃어요.",
          "실행은 되는데 결과가 틀린 논리 오류는 중간 값을 printf로 찍어 보는 것이 가장 확실한 방법이에요. 변수가 예상과 달라지는 지점을 좁혀 가면 원인이 드러나요. 이 '찍어 보기' 습관은 프로그래밍 경력 내내 쓰이는 기본기예요.",
        ],
        diagram: "compile",
      },
    ],
    pitfalls: [
      {
        title: "#include 뒤 세미콜론",
        desc: "#include <stdio.h>; 처럼 세미콜론을 붙이면 전처리기 지시문이 아니게 되어 오류가 나요.",
        fix: "#으로 시작하는 줄에는 세미콜론을 붙이지 마세요",
      },
      {
        title: "전각 문자 섞기",
        desc: "한글 입력 상태에서 친 ；나 ＂는 모양만 비슷할 뿐 다른 문자라 컴파일 오류가 나요.",
        fix: "코드 기호는 영문 입력 모드에서 치세요",
      },
      {
        title: "중괄호 짝 안 맞추기",
        desc: "{ 를 열고 } 로 닫지 않으면 오류가 파일 끝에서 표시돼 찾기 어려워요.",
        fix: "중괄호를 열면 닫는 짝부터 먼저 쓰세요",
      },
    ],
    extraCici: [
      "전처리기를 '컴파일 전에 원고를 다듬는 편집자'라고 생각해 봐. #include는 다른 원고 뭉치를 끼워 넣고, #define은 약어를 풀어 써 주는 역할이지. 편집자는 내용의 뜻은 모르니, 치환 결과가 문법적으로 맞는지는 우리가 책임져야 해.",
      "ASCII 코드표에서 재미있는 규칙 하나: 대문자 'A'(65)와 소문자 'a'(97)는 정확히 32 차이 나. 그래서 문자에 32를 더하거나 빼면 대소문자를 바꿀 수 있어. 물론 실무에서는 ctype.h의 toupper, tolower 함수를 쓰는 게 안전해.",
      "종료 코드는 생각보다 중요해. 셸 스크립트나 다른 프로그램이 '성공했나?'를 판단할 때 이 값을 보거든. 지금은 return 0 습관만 들이면 되지만, 파일 챕터에서 실패 시 return 1을 쓰는 패턴을 만나게 될 거야.",
      "논리 오류를 줄이는 비결은 '작게 만들고 자주 실행하기'야. 코드 열 줄을 한 번에 쓰고 오류를 찾는 것보다, 두세 줄 쓰고 실행해 확인하는 쪽이 훨씬 빨라. 이 강좌의 실행 버튼을 아끼지 말고 눌러 봐.",
      "표준 라이브러리 지도에서 stdio.h, stdlib.h, string.h, math.h 네 개만 기억해도 절반은 온 거야. 챕터가 진행될수록 도구 상자가 하나씩 열리니, 어떤 헤더가 어떤 챕터에서 등장했는지 연결해 두면 좋아.",
    ],
    extraSummary: [
      "#include와 #define은 전처리기가 컴파일 전에 처리한다",
      "'A'는 문자 하나, \"A\"는 \\0이 붙은 문자열이다",
      "글자는 ASCII 같은 숫자 코드로 저장된다",
      "오류는 컴파일·실행·논리 세 종류로 나뉜다",
      "디버깅은 첫 번째 오류부터, 중간 값은 찍어 보며 찾는다",
    ],
    exercises: [
      {
        id: "ex2-namecard",
        level: "기초",
        title: "명함 출력하기",
        task: "아래와 똑같이 네 줄을 출력하세요.\n\n+------------+\n| 씨씨       |\n| C언어 안내자 |\n+------------+",
        starter: `#include <stdio.h>

int main(void) {
    // printf를 네 번 써서 명함을 그리세요

    return 0;
}`,
        stdin: "",
        expected: "+------------+\n| 씨씨       |\n| C언어 안내자 |\n+------------+",
        hint: "공백 개수를 정확히 세어 보세요. 둘째 줄은 씨씨 뒤에 공백 7개, 셋째 줄은 안내자 뒤에 공백 1개예요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("+------------+\\n");
    printf("| 씨씨       |\\n");
    printf("| C언어 안내자 |\\n");
    printf("+------------+\\n");
    return 0;
}`,
      },
      {
        id: "ex2-escape",
        level: "기본",
        title: "따옴표와 역슬래시 출력",
        task: "이스케이프 문자를 이용해 아래 두 줄을 똑같이 출력하세요.\n\n그는 \"씨씨!\"라고 외쳤다.\n경로는 C:\\study\\c 입니다.",
        starter: `#include <stdio.h>

int main(void) {
    // \\" 와 \\\\ 이스케이프를 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "그는 \"씨씨!\"라고 외쳤다.\n경로는 C:\\study\\c 입니다.",
        hint: "문자열 안의 큰따옴표는 \\\", 역슬래시 자체는 \\\\로 써요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("그는 \\"씨씨!\\"라고 외쳤다.\\n");
    printf("경로는 C:\\\\study\\\\c 입니다.\\n");
    return 0;
}`,
      },
      {
        id: "ex2-ascii",
        level: "기본",
        title: "ASCII 코드 알아보기",
        task: "'A', 'a', '0'의 ASCII 코드를 아래 형식으로 출력하세요.\n\nA = 65\na = 97\n0 = 48",
        starter: `#include <stdio.h>

int main(void) {
    // %c와 %d에 같은 문자를 넣어 보세요

    return 0;
}`,
        stdin: "",
        expected: "A = 65\na = 97\n0 = 48",
        hint: "printf(\"%c = %d\\n\", 'A', 'A'); 처럼 같은 문자를 두 서식으로 출력해요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("%c = %d\\n", 'A', 'A');
    printf("%c = %d\\n", 'a', 'a');
    printf("%c = %d\\n", '0', '0');
    return 0;
}`,
      },
      {
        id: "ex2-define",
        level: "응용",
        title: "#define으로 상수 출력",
        task: "#define으로 과목 이름 SUBJECT를 \"C언어\", 수업 횟수 LESSONS를 12로 정의하고 아래처럼 출력하세요.\n\n과목: C언어\n수업: 12회",
        starter: `#include <stdio.h>
// 여기에 #define 두 줄을 쓰세요

int main(void) {

    return 0;
}`,
        stdin: "",
        expected: "과목: C언어\n수업: 12회",
        hint: "#define SUBJECT \"C언어\" 처럼 쓰고, printf의 %s와 %d 자리에 이름을 넣어요. #define 줄에는 세미콜론이 없어요.",
        solution: `#include <stdio.h>
#define SUBJECT "C언어"
#define LESSONS 12

int main(void) {
    printf("과목: %s\\n", SUBJECT);
    printf("수업: %d회\\n", LESSONS);
    return 0;
}`,
      },
      {
        id: "ex2-bigc",
        level: "도전",
        title: "큰 C 글자 그리기",
        task: "별(*)로 큰 C 글자를 아래와 똑같이 다섯 줄로 그리세요.\n\n  ****\n *\n*\n *\n  ****",
        starter: `#include <stdio.h>

int main(void) {
    // 공백과 별의 개수를 세어 한 줄씩 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "  ****\n *\n*\n *\n  ****",
        hint: "첫 줄과 마지막 줄은 공백 2개 뒤 별 4개, 둘째·넷째 줄은 공백 1개 뒤 별 1개, 가운데 줄은 별 1개예요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("  ****\\n");
    printf(" *\\n");
    printf("*\\n");
    printf(" *\\n");
    printf("  ****\\n");
    return 0;
}`,
      },
    ],
  },
  ch02: {
    extraGoals: [
      "short, long, long long의 크기와 용도를 구분할 수 있다",
      "unsigned가 음수를 담지 못하는 이유를 설명할 수 있다",
      "float와 double의 정밀도 차이를 확인할 수 있다",
      "리터럴 접미사 L, f와 16진수 표기를 읽을 수 있다",
    ],
    extraSlides: [
      {
        title: "정수형 가족 크기표",
        bullets: [
          "char 1바이트, short 2바이트, int 4바이트가 보통이에요",
          "long은 환경에 따라 4 또는 8바이트예요",
          "long long은 최소 8바이트로 아주 큰 수를 담아요",
          "sizeof로 실제 크기를 직접 확인할 수 있어요",
        ],
        code: {
          title: "sizes.c",
          code: `#include <stdio.h>

int main(void) {
    printf("char: %zu\\n", sizeof(char));
    printf("short: %zu\\n", sizeof(short));
    printf("int: %zu\\n", sizeof(int));
    printf("long long: %zu\\n", sizeof(long long));
    return 0;
}`,
        },
      },
      {
        title: "unsigned: 음수 없는 정수",
        bullets: [
          "unsigned int는 0부터 약 42억까지 담아요",
          "부호 비트를 값에 써서 양수 범위가 두 배예요",
          "음수를 넣으면 아주 큰 양수로 바뀌어 버려요",
          "개수, 크기처럼 음수가 없는 값에 어울려요",
        ],
        code: {
          title: "unsigned.c",
          code: `#include <stdio.h>

int main(void) {
    unsigned int count = 4000000000U;
    printf("개수: %u\\n", count);
    return 0;
}`,
        },
      },
      {
        title: "float vs double 정밀도",
        bullets: [
          "float는 4바이트, 유효숫자 약 7자리예요",
          "double은 8바이트, 유효숫자 약 15자리예요",
          "특별한 이유가 없으면 double을 쓰세요",
          "0.1 같은 수는 이진수로는 정확히 못 담아요",
        ],
        code: {
          title: "precision.c",
          code: `#include <stdio.h>

int main(void) {
    float f = 0.1f;
    double d = 0.1;
    printf("float : %.20f\\n", f);
    printf("double: %.20f\\n", d);
    return 0;
}`,
        },
      },
      {
        title: "char는 작은 정수",
        bullets: [
          "char 변수에는 문자 코드 숫자가 저장돼요",
          "'A' + 1은 'B'가 돼요",
          "char끼리 더하면 int로 승격되어 계산돼요",
          "%c로 찍으면 글자, %d로 찍으면 숫자가 나와요",
        ],
        code: {
          title: "char_math.c",
          code: `#include <stdio.h>

int main(void) {
    char grade = 'B';
    printf("%c 다음 등급은 %c\\n", grade, grade + 1);
    printf("'a' - 'A' = %d\\n", 'a' - 'A');
    return 0;
}`,
        },
      },
      {
        title: "리터럴 표기법 읽기",
        bullets: [
          "0xFF는 16진수, 값은 255예요",
          "100L은 long, 3.14f는 float 리터럴이에요",
          "1e3은 1000.0을 뜻하는 지수 표기예요",
          "접미사가 없으면 정수는 int, 실수는 double이에요",
        ],
        code: {
          title: "literals.c",
          code: `#include <stdio.h>

int main(void) {
    printf("0xFF = %d\\n", 0xFF);
    printf("1e3 = %.1f\\n", 1e3);
    printf("큰 수: %lld\\n", 9000000000LL);
    return 0;
}`,
        },
      },
      {
        title: "여러 변수 한 번에 선언",
        bullets: [
          "int a = 1, b = 2; 처럼 쉼표로 이어 선언해요",
          "초기화는 변수마다 따로 해 줘야 해요",
          "int a, b = 2; 에서 a는 초기화되지 않아요",
          "읽기 쉽게 한 줄에 하나씩 쓰는 습관도 좋아요",
        ],
        code: {
          title: "multi_decl.c",
          code: `#include <stdio.h>

int main(void) {
    int width = 5, height = 3;
    int area = width * height;
    printf("넓이: %d\\n", area);
    return 0;
}`,
        },
      },
      {
        title: "변수 이름 짓기 규칙 심화",
        bullets: [
          "영문, 숫자, 밑줄만 쓸 수 있고 숫자로 시작 못 해요",
          "int, return 같은 예약어는 이름으로 못 써요",
          "studentCount처럼 뜻이 드러나는 이름이 좋아요",
          "대문자와 소문자는 다른 변수로 취급돼요",
        ],
        cici: "변수 이름은 미래의 나에게 보내는 편지야. x1, x2보다 score, total처럼 뜻이 보이는 이름이 훨씬 친절하지!",
      },
      {
        title: "대입은 값 복사",
        bullets: [
          "b = a; 는 a의 값을 복사해 b에 넣어요",
          "복사 뒤 a를 바꿔도 b는 그대로예요",
          "변수끼리는 값을 공유하지 않아요",
          "이 성질이 값 교환에 임시 변수가 필요한 이유예요",
        ],
        diagram: "memory",
        code: {
          title: "copy.c",
          code: `#include <stdio.h>

int main(void) {
    int a = 10;
    int b = a;
    a = 99;
    printf("a=%d, b=%d\\n", a, b);
    return 0;
}`,
        },
      },
      {
        title: "자동 형 변환 규칙",
        bullets: [
          "작은 자료형은 큰 자료형으로 자동 변환돼요",
          "int와 double을 계산하면 double이 돼요",
          "큰 값을 작은 상자에 넣으면 잘릴 수 있어요",
          "명시적 변환은 (double)처럼 괄호로 써요",
        ],
        code: {
          title: "cast.c",
          code: `#include <stdio.h>

int main(void) {
    int total = 7, count = 2;
    printf("정수 나눗셈: %d\\n", total / count);
    printf("실수 나눗셈: %.1f\\n", (double)total / count);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "음수는 어떻게 저장될까: 2의 보수",
        body: [
          "정수 상자의 맨 앞 비트는 부호를 나타내요. 음수는 '2의 보수'라는 방식으로 저장되는데, 덕분에 덧셈 회로 하나로 뺄셈까지 처리할 수 있어요. 4바이트 int가 약 -21억부터 21억까지 담는 것도, 양수 쪽이 음수 쪽보다 하나 적은 것도 이 방식 때문이에요.",
          "범위를 넘는 값을 넣으면 오버플로가 일어나 값이 반대쪽 끝으로 돌아가 버려요. unsigned에 -1을 넣으면 가장 큰 양수가 되는 것도 같은 원리예요. 큰 수를 다룰 때는 long long처럼 넉넉한 자료형을 고르는 습관이 중요해요.",
        ],
        diagram: "types",
      },
      {
        heading: "0.1을 정확히 담지 못하는 이유",
        body: [
          "실수는 부동소수점 방식으로 저장돼요. 십진수 0.1은 이진수로 바꾸면 0.0001100110011...처럼 무한히 반복되어, 유한한 비트로는 근삿값만 담을 수 있어요. 그래서 0.1 + 0.2가 정확히 0.3과 같지 않을 수 있고, 실수를 ==로 비교하는 것은 위험해요.",
          "float보다 double이 유효숫자가 두 배라 오차가 훨씬 작아요. 돈 계산처럼 정확함이 중요한 경우에는 실수 대신 정수(원 단위, 센트 단위)로 계산하는 것이 실무의 요령이에요.",
        ],
        code: {
          title: "실수 비교의 함정",
          code: `#include <stdio.h>

int main(void) {
    double sum = 0.1 + 0.2;
    printf("%.20f\\n", sum);
    printf("0.3과 같은가? %d\\n", sum == 0.3);
    return 0;
}`,
        },
      },
      {
        heading: "리터럴과 접미사, 그리고 상수의 자료형",
        body: [
          "코드에 직접 쓴 값을 리터럴이라고 해요. 42는 int, 42L은 long, 42LL은 long long, 3.14는 double, 3.14f는 float예요. int 범위를 넘는 수를 접미사 없이 쓰면 컴파일러가 더 큰 자료형으로 알아서 골라 주기도 하지만, 의도를 드러내려면 접미사를 붙이는 편이 좋아요.",
          "16진수 0x 표기는 비트 패턴이나 색상 값을 다룰 때 자주 보여요. 0xFF는 255, 0x10은 16이죠. 출력할 때 %x 서식을 쓰면 16진수로 찍을 수 있어, 메모리 주소를 볼 때(포인터 챕터) 다시 만나게 돼요.",
        ],
        code: {
          title: "16진수 출력",
          code: `#include <stdio.h>

int main(void) {
    int color = 0xFF8800;
    printf("십진수: %d\\n", color);
    printf("16진수: %06X\\n", color);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "unsigned에 음수 넣기",
        desc: "unsigned 변수에 -1을 넣으면 오류 없이 아주 큰 양수로 바뀌어 버려요.",
        fix: "음수가 될 수 있는 값은 signed 자료형을 쓰세요",
      },
      {
        title: "같은 이름 다시 선언",
        desc: "같은 범위에서 int score;를 두 번 선언하면 재선언 오류가 나요.",
        fix: "두 번째부터는 선언 없이 score = 값; 으로 대입하세요",
      },
      {
        title: "실수를 ==로 비교",
        desc: "0.1 + 0.2 == 0.3은 거짓일 수 있어요. 부동소수점 오차 때문이에요.",
        fix: "차이의 절댓값이 작은지 검사하세요",
      },
    ],
    extraCici: [
      "자료형 선택은 '이 값이 얼마나 커질 수 있지?'라는 질문에서 시작해. 학생 수는 int로 충분하지만, 인구수나 파일 크기는 long long이 안전하지. 넉넉하게 잡는다고 손해 볼 일은 거의 없어.",
      "unsigned는 양수 범위가 두 배라 매력적으로 보이지만, 음수가 섞이는 계산에서는 함정이 많아. 예를 들어 unsigned끼리 빼서 음수가 되면 거대한 양수가 돼. 초보 단계에서는 int와 long long 위주로 쓰는 걸 추천해.",
      "char 연산은 문자열 처리의 기초야. 'a' - 'A'가 32라는 것만 알아도 대소문자 변환 원리가 보이지. 뒤에서 ctype.h 함수를 배우면 이 원리를 안전하게 포장한 도구를 쓰게 될 거야.",
      "리터럴 접미사는 사소해 보이지만 큰 수 계산에서 중요해. 100000 * 100000은 int끼리 곱해 오버플로가 나지만, 100000LL * 100000처럼 한쪽을 long long으로 만들면 안전해져. 연산자 챕터에서 다시 짚어 줄게.",
      "대입이 값 복사라는 사실은 함수 챕터의 '값 복사 전달'과 포인터 챕터의 핵심으로 이어져. 지금 '복사본은 원본과 독립'이라는 감각을 확실히 잡아 두면 뒤 챕터가 훨씬 쉬워져.",
    ],
    extraSummary: [
      "정수형은 char, short, int, long, long long 순으로 커진다",
      "unsigned는 음수 없이 양수 범위가 두 배다",
      "실수는 double이 기본, 0.1은 정확히 저장되지 않는다",
      "char는 작은 정수라 문자 연산이 가능하다",
      "리터럴 접미사와 0x 표기로 자료형과 진법을 드러낸다",
    ],
    exercises: [
      {
        id: "ex2-sizeof",
        level: "기초",
        title: "자료형 크기 출력",
        task: "sizeof를 이용해 int, double, char의 크기를 아래 형식으로 출력하세요. (이 강좌 환경 기준 int 4, double 8, char 1)\n\nint: 4\ndouble: 8\nchar: 1",
        starter: `#include <stdio.h>

int main(void) {
    // sizeof 결과를 %zu 서식으로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "int: 4\ndouble: 8\nchar: 1",
        hint: "printf(\"int: %zu\\n\", sizeof(int)); 처럼 써요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("int: %zu\\n", sizeof(int));
    printf("double: %zu\\n", sizeof(double));
    printf("char: %zu\\n", sizeof(char));
    return 0;
}`,
      },
      {
        id: "ex2-charnext",
        level: "기본",
        title: "다음 문자 구하기",
        task: "char 변수 letter에 'm'을 저장하고, 다음 문자인 'n'을 아래 형식으로 출력하세요.\n\nm 다음은 n",
        starter: `#include <stdio.h>

int main(void) {
    char letter = 'm';
    // letter + 1 을 %c로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "m 다음은 n",
        hint: "printf(\"%c 다음은 %c\\n\", letter, letter + 1); 이에요.",
        solution: `#include <stdio.h>

int main(void) {
    char letter = 'm';
    printf("%c 다음은 %c\\n", letter, letter + 1);
    return 0;
}`,
      },
      {
        id: "ex2-hex",
        level: "기본",
        title: "16진수로 출력하기",
        task: "변수 value에 255를 저장하고 아래 형식으로 출력하세요.\n\n십진수: 255\n16진수: FF",
        starter: `#include <stdio.h>

int main(void) {
    int value = 255;
    // %d와 %X 서식을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "십진수: 255\n16진수: FF",
        hint: "%X는 대문자 16진수, %x는 소문자 16진수로 출력해요.",
        solution: `#include <stdio.h>

int main(void) {
    int value = 255;
    printf("십진수: %d\\n", value);
    printf("16진수: %X\\n", value);
    return 0;
}`,
      },
      {
        id: "ex2-temp",
        level: "응용",
        title: "섭씨를 화씨로 변환",
        task: "double 변수 celsius에 25.0을 저장하고 화씨로 변환해 소수점 첫째 자리까지 출력하세요. 공식은 화씨 = 섭씨 * 9 / 5 + 32 입니다.\n\n섭씨 25.0도 = 화씨 77.0도",
        starter: `#include <stdio.h>

int main(void) {
    double celsius = 25.0;
    // 변환 공식을 적용하세요

    return 0;
}`,
        stdin: "",
        expected: "섭씨 25.0도 = 화씨 77.0도",
        hint: "double fahrenheit = celsius * 9 / 5 + 32; 로 계산하고 %.1f로 출력해요.",
        solution: `#include <stdio.h>

int main(void) {
    double celsius = 25.0;
    double fahrenheit = celsius * 9 / 5 + 32;
    printf("섭씨 %.1f도 = 화씨 %.1f도\\n", celsius, fahrenheit);
    return 0;
}`,
      },
      {
        id: "ex2-bigsum",
        level: "도전",
        title: "큰 수의 합 구하기",
        task: "long long 변수 a에 3000000000, b에 4000000000을 저장하고 합을 출력하세요. int 범위를 넘는 수이므로 자료형과 서식에 주의하세요.\n\n합: 7000000000",
        starter: `#include <stdio.h>

int main(void) {
    // long long과 LL 접미사, %lld 서식을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "합: 7000000000",
        hint: "long long a = 3000000000LL; 처럼 쓰고 printf의 서식은 %lld예요.",
        solution: `#include <stdio.h>

int main(void) {
    long long a = 3000000000LL;
    long long b = 4000000000LL;
    printf("합: %lld\\n", a + b);
    return 0;
}`,
      },
    ],
  },
};
