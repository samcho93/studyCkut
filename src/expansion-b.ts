// 확장 콘텐츠 B: 3~4챕터
import type { ChapterExpansion } from "./course";

export const EXPANSION_B: Record<string, ChapterExpansion> = {
  ch03: {
    extraGoals: [
      "너비·정렬·0 채우기 등 printf 서식을 표 출력에 활용한다",
      "scanf 반환값으로 입력 성공 여부를 검사할 수 있다",
    ],
    extraSlides: [
      {
        title: "printf 서식 총정리",
        bullets: [
          "%d 정수, %lld long long, %zu sizeof 결과",
          "%f 실수, %.2f 소수 둘째 자리, %e 지수 표기",
          "%c 문자, %s 문자열, %p 주소(포인터 챕터에서!)",
          "%5d 오른쪽 정렬, %-5d 왼쪽 정렬, %05d 0 채우기",
        ],
        code: {
          title: "표처럼 정렬하기",
          code: `#include <stdio.h>

int main(void) {
    printf("|%6s|%6s|\\n", "이름", "점수");
    printf("|%6s|%6d|\\n", "씨씨", 100);
    printf("|%6s|%6d|\\n", "민준", 85);
    printf("학번: %05d\\n", 42);
    return 0;
}`,
        },
      },
      {
        title: "scanf 반환값 검사하기",
        bullets: [
          "scanf는 성공적으로 읽은 항목 수를 반환해요",
          "숫자 자리에 글자를 넣으면 읽기에 실패해요",
          "반환값을 검사하면 잘못된 입력을 걸러낼 수 있어요",
          "아래 예제는 입력 칸 값을 바꿔 실험해 보세요",
        ],
        code: {
          title: "입력 검사",
          stdin: "25",
          code: `#include <stdio.h>

int main(void) {
    int age;
    int ok = scanf("%d", &age);
    if (ok == 1) {
        printf("나이 %d살을 입력받았어요\\n", age);
    } else {
        printf("숫자를 입력해 주세요\\n");
    }
    return 0;
}`,
        },
        cici: "입력 칸에 'abc'를 넣고 실행해 봐. 반환값 검사가 왜 필요한지 바로 보여!",
      },
      {
        title: "문자 입력과 버퍼 주의",
        bullets: [
          "%c는 공백과 줄바꿈까지 그대로 읽어요",
          "숫자 입력 뒤 문자 입력 시 엔터가 먼저 읽힐 수 있어요",
          "scanf(\" %c\", &ch)처럼 앞에 공백을 넣으면 건너뛰어요",
          "문자열 %s는 공백에서 끊기니 문장은 fgets를 써요",
        ],
        code: {
          title: "숫자 다음 문자 받기",
          stdin: "7 A",
          code: `#include <stdio.h>

int main(void) {
    int n;
    char ch;
    scanf("%d", &n);
    scanf(" %c", &ch);
    printf("숫자 %d, 문자 %c\\n", n, ch);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "형식 문자열은 작은 언어",
        body: [
          "printf의 형식 문자열은 %로 시작하는 서식 지시자가 섞인 작은 언어예요. %d는 '여기에 정수를 십진수로 찍어라', %.2f는 '실수를 소수 둘째 자리까지 찍어라'는 명령이죠. 지시자 개수와 뒤에 오는 인자 개수가 맞아야 하고, 자료형도 맞아야 해요. 어긋나면 엉뚱한 값이 찍히거나 프로그램이 죽을 수 있어요.",
          "컴파일러는 -Wall 옵션에서 서식과 인자의 불일치를 경고해 줘요. 이 강좌의 실행 결과 아래 '컴파일러 메시지'에 경고가 보인다면 서식 문자를 먼저 의심해 보세요. 경고를 무시하지 않는 습관이 버그를 크게 줄여 줘요.",
        ],
        diagram: "io",
      },
      {
        heading: "입력 버퍼: 키보드와 프로그램 사이",
        body: [
          "키보드로 친 글자는 곧장 변수에 들어가지 않고 입력 버퍼라는 임시 공간에 모여요. scanf는 버퍼에서 서식에 맞는 만큼 꺼내 가죠. 숫자를 읽을 때는 앞에 있는 공백과 줄바꿈을 건너뛰지만, %c는 건너뛰지 않고 다음 문자 하나를 그대로 가져와요. 숫자 입력 후 문자 입력이 이상하게 동작하는 이유가 바로 이거예요.",
          "문자열을 읽는 %s도 공백에서 멈춰요. '홍 길동'처럼 공백 있는 이름을 통째로 받으려면 fgets로 한 줄을 읽어야 해요. fgets는 줄바꿈까지 포함해서 가져오므로, 필요하면 끝의 \\n을 지워 주는 처리가 따라와요. 배열·문자열 챕터에서 자세히 다뤄요.",
        ],
        image: "mailbox",
      },
      {
        heading: "&는 왜 붙일까, 다시 보기",
        body: [
          "scanf가 변수에 값을 '써 넣으려면' 그 변수가 메모리 어디에 있는지 알아야 해요. &age는 age 상자의 주소를 뜻하고, scanf는 그 주소로 찾아가 입력값을 저장해요. 주소 없이 값만 건네면 scanf는 어디에 저장할지 알 수 없어요.",
          "문자열 배열 name은 이름 자체가 첫 칸의 주소처럼 동작해서 &를 붙이지 않아요. 이 차이는 포인터 챕터에서 완전히 이해하게 돼요. 지금은 '숫자·문자 변수에는 &, 문자열 배열에는 & 없음'으로 기억해 두세요.",
        ],
        code: {
          title: "주소 건네기",
          stdin: "17",
          code: `#include <stdio.h>

int main(void) {
    int age;
    printf("나이를 입력하세요: ");
    scanf("%d", &age);   // age 상자의 주소를 건넴
    printf("내년에는 %d살이에요\\n", age + 1);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "scanf에서 & 빼먹기",
        desc: "scanf(\"%d\", age); 처럼 &를 빼면 프로그램이 죽거나 이상하게 동작해요.",
        fix: "숫자·문자 변수 앞에는 &를 붙이세요",
      },
      {
        title: "실수 입력에 %f 쓰기",
        desc: "printf는 %f지만 scanf로 double을 받을 때는 %lf예요. 틀리면 값이 깨져요.",
        fix: "scanf double 입력은 %lf로 쓰세요",
      },
      {
        title: "서식과 자료형 불일치",
        desc: "double 값을 %d로 찍으면 엉뚱한 숫자가 나와요. 컴파일러 경고가 힌트예요.",
        fix: "정수는 %d, 실수는 %f, 문자는 %c로 맞추세요",
      },
    ],
    extraCici: [
      "printf에 인자를 여러 개 넣을 때는 왼쪽부터 서식 지시자와 하나씩 짝을 이뤄요. printf(\"%d + %d = %d\", a, b, a + b)처럼 계산식을 바로 넣어도 돼요. 실습에서 자주 쓰게 될 패턴이에요.",
      "입력 칸이 있는 예제는 값을 바꿔 가며 실행해 보는 게 최고의 공부예요. 음수, 0, 아주 큰 수를 넣어 보면 프로그램이 어떻게 반응하는지, 어디서 깨지는지 알 수 있거든요. 경계값을 시험하는 습관은 실무에서도 그대로 쓰여요.",
    ],
    extraSummary: [
      "%5d, %-5d, %05d로 너비와 정렬을 조절한다",
      "scanf 반환값으로 입력 성공 여부를 검사한다",
      "숫자 입력 뒤 문자 입력은 \" %c\"로 줄바꿈을 건너뛴다",
    ],
    legacyLevel: "기본",
    legacyIndex: 1,
    legacySolution: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d x %d = %d\\n", a, b, a * b);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "내년 나이 계산",
        task: "입력으로 주어지는 나이(입력 칸: 17)를 읽어 내년 나이를 출력하세요.\n\n내년에는 18살이에요",
        starter: `#include <stdio.h>

int main(void) {
    int age;
    // scanf로 나이를 입력받으세요 (& 주의)

    // age + 1을 출력하세요
    return 0;
}`,
        stdin: "17",
        expected: "내년에는 18살이에요",
        hint: "scanf(\"%d\", &age); 로 읽고 printf(\"내년에는 %d살이에요\\n\", age + 1); 로 출력하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    printf("내년에는 %d살이에요\\n", age + 1);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "두 실수의 평균",
        task: "입력으로 주어지는 두 실수(입력 칸: 80.5 92.5)를 읽어 평균을 소수점 첫째 자리까지 출력하세요. double 입력 서식은 %lf예요.\n\n평균: 86.5",
        starter: `#include <stdio.h>

int main(void) {
    double a, b;
    // %lf로 두 실수를 입력받으세요

    // 평균을 %.1f로 출력하세요
    return 0;
}`,
        stdin: "80.5 92.5",
        expected: "평균: 86.5",
        hint: "scanf(\"%lf %lf\", &a, &b); 로 읽고 (a + b) / 2를 출력하세요.",
        solution: `#include <stdio.h>

int main(void) {
    double a, b;
    scanf("%lf %lf", &a, &b);
    printf("평균: %.1f\\n", (a + b) / 2);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "이름과 나이 함께 받기",
        task: "입력으로 주어지는 이름과 나이(입력 칸: 씨씨 7)를 읽어 아래 형식으로 출력하세요. 이름은 char 배열로 받아요.\n\n씨씨님은 7살이에요",
        starter: `#include <stdio.h>

int main(void) {
    char name[20];
    int age;
    // 이름(%s, & 없음)과 나이(%d, & 있음)를 입력받으세요

    // 출력하세요
    return 0;
}`,
        stdin: "씨씨 7",
        expected: "씨씨님은 7살이에요",
        hint: "scanf(\"%19s %d\", name, &age); 처럼 한 번에 읽을 수 있어요.",
        solution: `#include <stdio.h>

int main(void) {
    char name[20];
    int age;
    scanf("%19s %d", name, &age);
    printf("%s님은 %d살이에요\\n", name, age);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "서식 정렬 마스터",
        task: "숫자 42를 이용해 너비 5 오른쪽 정렬, 너비 5 왼쪽 정렬, 너비 5에 0 채우기를 각각 대괄호 안에 출력하세요.\n\n[   42]\n[42   ]\n[00042]",
        starter: `#include <stdio.h>

int main(void) {
    // %5d, %-5d, %05d를 각각 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "[   42]\n[42   ]\n[00042]",
        hint: "printf(\"[%5d]\\n\", 42); 처럼 대괄호는 서식 문자 앞뒤에 그대로 적으면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 42);
    printf("[%-5d]\\n", 42);
    printf("[%05d]\\n", 42);
    return 0;
}`,
      },
    ],
  },

  ch04: {
    extraGoals: [
      "복합 대입 연산자 +=, -=, *=를 누적 계산에 활용한다",
      "비트 연산 &, |, ^, <<, >>의 기본 동작을 설명할 수 있다",
    ],
    extraSlides: [
      {
        title: "복합 대입 연산자",
        bullets: [
          "score += 10; 은 score = score + 10; 의 줄임말",
          "-=, *=, /=, %= 도 같은 방식으로 써요",
          "누적 합, 카운터 증가에 자주 등장해요",
          "읽기도 쉽고 실수도 줄어요",
        ],
        code: {
          title: "점수 누적",
          code: `#include <stdio.h>

int main(void) {
    int score = 80;
    score += 15;
    score -= 5;
    score *= 2;
    printf("최종 점수: %d\\n", score);
    return 0;
}`,
        },
      },
      {
        title: "비트 연산 맛보기",
        bullets: [
          "& 둘 다 1일 때 1, | 하나라도 1이면 1, ^ 다르면 1",
          "<< 왼쪽으로 밀면 2배, >> 오른쪽으로 밀면 절반",
          "하드웨어 제어와 플래그 관리에 쓰여요",
          "논리 연산자 &&, ||와 헷갈리지 마세요",
        ],
        code: {
          title: "비트 연산",
          code: `#include <stdio.h>

int main(void) {
    printf("6 & 3 = %d\\n", 6 & 3);
    printf("6 | 3 = %d\\n", 6 | 3);
    printf("1 << 4 = %d\\n", 1 << 4);
    printf("32 >> 2 = %d\\n", 32 >> 2);
    return 0;
}`,
        },
        cici: "6은 이진수 110, 3은 011이야. 자리별로 비교하면 &는 010=2가 되지!",
      },
      {
        title: "단락 평가: 똑똑한 &&와 ||",
        bullets: [
          "&&는 앞이 거짓이면 뒤를 아예 검사하지 않아요",
          "||는 앞이 참이면 뒤를 검사하지 않아요",
          "x != 0 && 10 / x > 1 처럼 0 나누기를 막을 수 있어요",
          "조건 순서를 바꾸면 안전장치가 무너져요",
        ],
        code: {
          title: "0 나누기 방지",
          code: `#include <stdio.h>

int main(void) {
    int x = 0;
    if (x != 0 && 10 / x > 1) {
        printf("몫이 1보다 커요\\n");
    } else {
        printf("안전하게 건너뛰었어요\\n");
    }
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "연산자는 값으로 평가되는 식",
        body: [
          "C에서 연산자는 피연산자들과 함께 '식(expression)'을 만들고, 식은 하나의 값으로 평가돼요. 3 + 4는 7이라는 값이고, a > b는 참이면 1, 거짓이면 0이라는 값이에요. 대입식 a = 5도 5라는 값을 가져서, a = b = 5처럼 연달아 쓸 수 있어요.",
          "비교 연산자의 결과가 0과 1이라는 점은 C의 특징이에요. 전용 불리언 타입이 없던 시절부터 이어진 약속이죠. stdbool.h를 포함하면 bool, true, false도 쓸 수 있지만 내부적으로는 여전히 정수예요. 조건문 챕터에서 이 약속이 중요해져요.",
        ],
        diagram: "precedence",
      },
      {
        heading: "나머지 연산자의 활용법",
        body: [
          "%는 나눗셈의 나머지를 구해요. 짝·홀 판정(n % 2), 자리수 분리(n % 10은 일의 자리), 주기 반복(i % 7은 요일), 범위 제한(rand() % 100은 0~99) 등 쓰임새가 아주 많아요. 실습의 시간 변환처럼 몫(/)과 나머지(%)를 짝으로 쓰면 단위 변환을 깔끔하게 표현할 수 있어요.",
          "주의할 점은 음수의 나머지예요. C에서 -7 % 3은 -1이에요. 부호가 왼쪽 피연산자를 따라가거든요. 수학의 나머지(양수)와 다를 수 있으니, 음수가 들어올 수 있는 입력에서는 조심해야 해요.",
        ],
        code: {
          title: "자리수 분리",
          code: `#include <stdio.h>

int main(void) {
    int n = 472;
    printf("백의 자리: %d\\n", n / 100);
    printf("십의 자리: %d\\n", (n / 10) % 10);
    printf("일의 자리: %d\\n", n % 10);
    return 0;
}`,
        },
      },
      {
        heading: "증감 연산자의 앞뒤 차이",
        body: [
          "i++는 '지금 값을 쓰고 나서 1 증가', ++i는 '먼저 1 증가하고 그 값을 쓰기'예요. 단독 문장으로 쓸 때는 둘 다 같은 결과지만, 식 안에 넣으면 차이가 드러나요. int a = i++; 와 int a = ++i; 는 a에 들어가는 값이 달라요.",
          "한 식 안에서 같은 변수를 여러 번 바꾸는 코드는 피하세요. printf(\"%d %d\", i++, i++); 같은 코드는 실행 순서가 정해져 있지 않아 컴파일러마다 결과가 다를 수 있어요. 읽기 쉬운 코드가 결국 정확한 코드예요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "=와 == 혼동",
        desc: "if (x = 5)는 비교가 아니라 대입이라 항상 참이 돼요. 조건문에서 가장 유명한 실수예요.",
        fix: "비교는 ==, 대입은 =로 구분하세요",
      },
      {
        title: "0으로 나누기",
        desc: "정수를 0으로 나누면 프로그램이 강제 종료돼요. 입력값이 분모라면 검사가 필요해요.",
        fix: "나누기 전에 분모가 0인지 확인하세요",
      },
      {
        title: "우선순위 착각",
        desc: "a + b / 2는 (a + b) / 2가 아니에요. 평균 계산에서 자주 틀려요.",
        fix: "헷갈리면 괄호를 명시적으로 쓰세요",
      },
    ],
    extraCici: [
      "연산자 우선순위를 전부 외울 필요는 없어요. 괄호, 곱셈·나눗셈, 덧셈·뺄셈, 비교, 논리 순서만 기억하고 나머지는 괄호로 명확히 쓰는 게 실무 스타일이에요. 괄호는 공짜니까요!",
      "복합 대입 연산자는 반복문 챕터에서 누적 합을 구할 때 매일 쓰게 돼요. sum += i; 한 줄이 반복문의 심장이라고 해도 과언이 아니죠. 실습에서 손에 익혀 두세요.",
    ],
    extraSummary: [
      "복합 대입 +=, -=는 누적 계산의 기본 도구다",
      "비트 연산은 자리별 비교, <<는 2배, >>는 절반",
      "&&와 ||는 단락 평가로 뒤쪽 검사를 건너뛸 수 있다",
    ],
    legacyLevel: "응용",
    legacyIndex: 3,
    legacySolution: `#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);
    int h = total / 3600;
    int m = (total % 3600) / 60;
    int s = total % 60;
    printf("%d시간 %d분 %d초\\n", h, m, s);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "사칙연산 총출동",
        task: "a = 17, b = 5로 합, 차, 곱, 몫, 나머지를 아래 형식으로 출력하세요.\n\n17 + 5 = 22\n17 - 5 = 12\n17 x 5 = 85\n17 / 5 = 3\n17 % 5 = 2",
        starter: `#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("%d + %d = %d\\n", a, b, a + b);
    // 차, 곱, 몫, 나머지도 같은 방식으로 출력하세요
    // % 기호 자체를 출력하려면 %%라고 써요

    return 0;
}`,
        stdin: "",
        expected: "17 + 5 = 22\n17 - 5 = 12\n17 x 5 = 85\n17 / 5 = 3\n17 % 5 = 2",
        hint: "나머지 줄은 printf(\"%d %% %d = %d\\n\", a, b, a % b); 처럼 %%로 %를 찍어요.",
        solution: `#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("%d + %d = %d\\n", a, b, a + b);
    printf("%d - %d = %d\\n", a, b, a - b);
    printf("%d x %d = %d\\n", a, b, a * b);
    printf("%d / %d = %d\\n", a, b, a / b);
    printf("%d %% %d = %d\\n", a, b, a % b);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "복합 대입으로 점수 관리",
        task: "score = 80에서 시작해 += 15, -= 5를 차례로 적용하고 최종 점수를 출력하세요.\n\n최종 점수: 90",
        starter: `#include <stdio.h>

int main(void) {
    int score = 80;
    // score += 15; 와 score -= 5; 를 적용하세요

    printf("최종 점수: %d\\n", score);
    return 0;
}`,
        stdin: "",
        expected: "최종 점수: 90",
        hint: "score += 15; 는 score = score + 15; 와 같아요.",
        solution: `#include <stdio.h>

int main(void) {
    int score = 80;
    score += 15;
    score -= 5;
    printf("최종 점수: %d\\n", score);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "기본",
        title: "증감 연산자 앞뒤 차이",
        task: "i = 5에서 시작해 i++를 출력하고, 이어서 ++i를 출력하세요. 두 출력이 어떻게 다른지 확인해 보세요.\n\n5\n7",
        starter: `#include <stdio.h>

int main(void) {
    int i = 5;
    printf("%d\\n", i++);
    // ++i를 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "5\n7",
        hint: "i++는 5를 출력한 뒤 i가 6이 되고, ++i는 먼저 7로 만든 뒤 출력해요.",
        solution: `#include <stdio.h>

int main(void) {
    int i = 5;
    printf("%d\\n", i++);
    printf("%d\\n", ++i);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "세 자리 수 분해",
        task: "입력으로 주어지는 세 자리 정수(입력 칸: 472)의 백의 자리, 십의 자리, 일의 자리를 각각 출력하세요.\n\n백의 자리: 4\n십의 자리: 7\n일의 자리: 2",
        starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // / 와 %를 조합해 각 자리수를 구하세요

    return 0;
}`,
        stdin: "472",
        expected: "백의 자리: 4\n십의 자리: 7\n일의 자리: 2",
        hint: "백의 자리는 n / 100, 십의 자리는 (n / 10) % 10, 일의 자리는 n % 10이에요.",
        solution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("백의 자리: %d\\n", n / 100);
    printf("십의 자리: %d\\n", (n / 10) % 10);
    printf("일의 자리: %d\\n", n % 10);
    return 0;
}`,
      },
    ],
  },
};
