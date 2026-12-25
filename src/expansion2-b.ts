// 2배 확장 콘텐츠 B: 3~4챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_B: Record<string, ChapterExpansion2> = {
  ch03: {
    extraGoals: [
      "printf의 폭·정렬·0 채우기를 조절할 수 있다",
      "소수점 자리수를 지정해 반올림 출력할 수 있다",
      "getchar와 putchar로 문자 하나를 다룰 수 있다",
      "fgets로 공백 포함 한 줄을 안전하게 입력받을 수 있다",
    ],
    extraSlides: [
      {
        title: "printf 폭과 정렬",
        bullets: [
          "%5d는 최소 5칸을 확보해 오른쪽 정렬해요",
          "%-5d는 왼쪽 정렬, 빈칸이 오른쪽에 붙어요",
          "%05d는 빈칸을 0으로 채워요",
          "표 모양 출력의 핵심 도구예요",
        ],
        code: {
          title: "width.c",
          code: `#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 42);
    printf("[%-5d]\\n", 42);
    printf("[%05d]\\n", 42);
    return 0;
}`,
        },
      },
      {
        title: "소수점 자리와 반올림",
        bullets: [
          "%.2f는 소수점 아래 2자리까지 출력해요",
          "자리수를 줄이면 자동으로 반올림돼요",
          "%8.2f는 전체 폭 8칸에 소수점 2자리예요",
          "돈·평균 출력에서 자주 써요",
        ],
        code: {
          title: "round.c",
          code: `#include <stdio.h>

int main(void) {
    double pi = 3.14159265;
    printf("%.2f\\n", pi);
    printf("%.4f\\n", pi);
    printf("[%8.2f]\\n", pi);
    return 0;
}`,
        },
      },
      {
        title: "scanf로 여러 값 한 번에",
        bullets: [
          "서식을 나란히 쓰면 공백으로 구분해 입력해요",
          "입력 개수가 부족하면 Enter를 기다려요",
          "반환값은 성공적으로 읽은 개수예요",
          "형식이 어긋나면 그 지점에서 멈춰요",
        ],
        code: {
          title: "multi_scan.c",
          code: `#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("합: %d\\n", a + b + c);
    return 0;
}`,
          stdin: "10 20 30",
        },
      },
      {
        title: "getchar와 putchar",
        bullets: [
          "getchar()는 문자 하나를 읽어 와요",
          "putchar(c)는 문자 하나를 출력해요",
          "반환형은 int예요. EOF(-1)를 구분하기 위해서죠",
          "한 글자씩 처리하는 문제의 기본 도구예요",
        ],
        code: {
          title: "getchar.c",
          code: `#include <stdio.h>

int main(void) {
    int ch = getchar();
    printf("입력한 문자: ");
    putchar(ch);
    printf("\\n코드: %d\\n", ch);
    return 0;
}`,
          stdin: "Z",
        },
      },
      {
        title: "fgets로 한 줄 통째로",
        bullets: [
          "scanf %s는 공백에서 끊기지만 fgets는 한 줄을 읽어요",
          "버퍼 크기를 넘지 않게 막아 줘서 안전해요",
          "줄 끝의 개행 문자 \\n까지 포함될 수 있어요",
          "이름·문장 입력의 표준 방법이에요",
        ],
        code: {
          title: "fgets.c",
          code: `#include <stdio.h>

int main(void) {
    char line[100];
    fgets(line, sizeof(line), stdin);
    printf("입력: %s", line);
    return 0;
}`,
          stdin: "안녕 씨씨",
        },
      },
      {
        title: "입력 검증 패턴",
        bullets: [
          "scanf 반환값이 기대 개수와 같은지 검사해요",
          "실패하면 안내 메시지를 내고 종료해요",
          "잘못된 입력으로 계산이 폭주하는 것을 막아요",
          "return 1로 실패를 알리는 패턴과 짝을 이뤄요",
        ],
        code: {
          title: "validate.c",
          code: `#include <stdio.h>

int main(void) {
    int score;
    if (scanf("%d", &score) != 1) {
        printf("숫자를 입력해 주세요\\n");
        return 1;
    }
    printf("점수: %d\\n", score);
    return 0;
}`,
          stdin: "85",
        },
      },
      {
        title: "출력 버퍼와 fflush",
        bullets: [
          "printf 출력은 버퍼에 모였다가 한 번에 나가요",
          "줄바꿈 \\n이 있으면 보통 바로 출력돼요",
          "입력 전에 안내문을 확실히 보이려면 fflush(stdout)",
          "프롬프트 출력 뒤 scanf 전에 자주 써요",
        ],
        code: {
          title: "prompt.c",
          code: `#include <stdio.h>

int main(void) {
    int age;
    printf("나이 입력: ");
    fflush(stdout);
    scanf("%d", &age);
    printf("내년에는 %d살\\n", age + 1);
    return 0;
}`,
          stdin: "20",
        },
      },
      {
        title: "서식 문자 총표",
        bullets: [
          "%d 정수, %lld 큰 정수, %u 부호 없는 정수",
          "%f 실수, %c 문자, %s 문자열",
          "%x 16진수, %zu 크기(sizeof 결과)",
          "서식과 자료형이 어긋나면 엉뚱한 값이 나와요",
        ],
        diagram: "io",
      },
      {
        title: "표 모양으로 출력하기",
        bullets: [
          "폭 지정과 탭을 섞으면 표가 깔끔해져요",
          "제목 줄과 구분선을 먼저 찍어요",
          "숫자는 오른쪽, 글자는 왼쪽 정렬이 보기 좋아요",
          "아래 성적표를 실행해 정렬을 확인하세요",
        ],
        code: {
          title: "table.c",
          code: `#include <stdio.h>

int main(void) {
    printf("%-8s %5s\\n", "이름", "점수");
    printf("----------------\\n");
    printf("%-8s %5d\\n", "씨씨", 100);
    printf("%-8s %5d\\n", "멍멍이", 85);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "printf 서식 해부: 폭·정밀도·플래그",
        body: [
          "서식 지정자는 % 뒤에 플래그, 폭, 정밀도, 변환 문자가 순서대로 붙는 작은 언어예요. %-8.2f라면 왼쪽 정렬(-), 최소 폭 8칸, 소수점 아래 2자리, 실수(f)라는 뜻이죠. 폭보다 긴 값은 잘리지 않고 그대로 출력되므로, 폭은 '최소 너비' 보장이라고 이해하면 돼요.",
          "정수에서 정밀도는 최소 자릿수를 뜻해 %.5d는 42를 00042로 찍어요. 문자열에서는 %.3s처럼 최대 길이를 제한하는 데 쓰여요. 같은 점(.)이라도 자료형마다 뜻이 조금씩 다르니, 표를 외우기보다 실행해 보며 감을 잡는 편이 빨라요.",
        ],
        code: {
          title: "서식 조합 실험",
          code: `#include <stdio.h>

int main(void) {
    printf("[%8.3f]\\n", 3.14159);
    printf("[%-8.3f]\\n", 3.14159);
    printf("[%.5d]\\n", 42);
    printf("[%.3s]\\n", "abcdef");
    return 0;
}`,
        },
      },
      {
        heading: "scanf가 멈추는 지점과 입력 버퍼",
        body: [
          "키보드로 친 글자는 입력 버퍼에 줄 단위로 쌓이고, scanf는 거기서 필요한 만큼만 꺼내 가요. %d는 앞의 공백을 건너뛰고 숫자만 읽은 뒤, 숫자가 아닌 문자 앞에서 멈춰요. 그래서 12abc를 입력하면 12만 읽히고 abc는 버퍼에 남아 다음 입력을 방해해요.",
          "문자 입력 %c는 공백을 건너뛰지 않아서, 앞선 scanf가 남긴 개행 문자를 그대로 읽어 버리는 사고가 잦아요. 서식 앞에 공백을 넣어 \" %c\"로 쓰면 공백과 개행을 건너뛰어 이 문제를 피할 수 있어요. 입력이 꼬일 때는 버퍼에 무엇이 남았는지 상상하는 것이 핵심이에요.",
        ],
        diagram: "io",
      },
      {
        heading: "안전한 문자열 입력: fgets",
        body: [
          "scanf의 %s는 버퍼 크기를 모르기 때문에, 긴 입력이 들어오면 배열을 넘쳐 메모리를 망가뜨릴 수 있어요. %99s처럼 폭을 제한하거나, fgets처럼 크기를 함께 넘기는 함수를 쓰는 것이 안전해요. 실무에서는 fgets로 한 줄을 읽은 뒤 필요하면 sscanf로 값을 뽑아내는 패턴을 많이 써요.",
          "fgets는 줄 끝 개행 문자까지 버퍼에 넣어요. 그래서 출력할 때 줄이 두 번 바뀌어 보일 수 있죠. 문자열 챕터에서 배우는 strcspn으로 개행을 지우는 패턴을 함께 익히면 한 줄 입력이 완성돼요.",
        ],
        code: {
          title: "fgets와 개행 제거",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';
    printf("[%s]님 환영해요\\n", name);
    return 0;
}`,
          stdin: "씨씨 고양이",
        },
      },
    ],
    pitfalls: [
      {
        title: "문자열 scanf에 & 붙이기",
        desc: "char name[50]에 scanf(\"%s\", &name)처럼 &를 붙이면 타입이 어긋나 경고가 떠요.",
        fix: "배열 이름은 그 자체가 주소라 & 없이 쓰세요",
      },
      {
        title: "폭 없는 %s 입력",
        desc: "버퍼보다 긴 문자열이 들어오면 배열을 넘쳐 프로그램이 망가져요.",
        fix: "%49s처럼 폭을 제한하거나 fgets를 쓰세요",
      },
      {
        title: "printf 서식과 값 불일치",
        desc: "%d 자리에 double 값을 넣으면 엉뚱한 숫자가 출력돼요.",
        fix: "서식 문자와 값의 자료형을 짝 맞춰 주세요",
      },
    ],
    extraCici: [
      "printf 서식은 처음엔 암호 같지만, '폭은 최소 너비, 정밀도는 소수점 자리' 두 가지만 잡으면 표 출력이 자유로워져. 성적표나 영수증처럼 정렬이 필요한 출력에서 진가를 발휘하지.",
      "입력 버퍼를 '대기 줄'로 상상해 봐. scanf는 줄 맨 앞부터 필요한 만큼만 데려가고, 나머지는 그대로 서 있어. 다음 scanf가 엉뚱한 값을 읽는다면, 앞사람이 남긴 글자가 원인인 경우가 대부분이야.",
      "getchar의 반환형이 char가 아니라 int인 이유, 기억나? 파일 끝을 알리는 EOF가 -1이라서, 모든 문자 코드와 구분하려면 int가 필요해. 이런 설계 이유를 아는 게 C를 깊이 이해하는 길이야.",
      "fgets로 읽은 문자열에 개행이 붙어 있는 건 버그가 아니라 사양이야. 지우는 패턴 name[strcspn(name, \"\\n\")] = '\\0'; 은 통째로 외워 두면 평생 써먹어.",
      "입력 검증은 귀찮아 보여도 프로그램의 품격을 결정해. 숫자를 기대했는데 글자가 들어왔을 때 조용히 폭주하는 프로그램과, 안내하고 멈추는 프로그램은 신뢰도가 완전히 다르거든.",
    ],
    extraSummary: [
      "%5d, %-5d, %05d로 폭·정렬·0 채우기를 조절한다",
      "%.2f는 소수점 자리 지정과 반올림을 함께 한다",
      "scanf는 버퍼에서 필요한 만큼만 읽고 나머지를 남긴다",
      "getchar/putchar는 문자 하나, 반환형은 int다",
      "문자열 입력은 fgets가 안전하고 개행 제거가 필요하다",
    ],
    exercises: [
      {
        id: "ex2-align",
        level: "기초",
        title: "숫자 정렬 출력",
        task: "7, 42, 315를 각각 폭 5칸 오른쪽 정렬로 대괄호 안에 출력하세요.\n\n[    7]\n[   42]\n[  315]",
        starter: `#include <stdio.h>

int main(void) {
    // %5d 서식을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "[    7]\n[   42]\n[  315]",
        hint: "printf(\"[%5d]\\n\", 7); 처럼 폭을 지정해요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("[%5d]\\n", 7);
    printf("[%5d]\\n", 42);
    printf("[%5d]\\n", 315);
    return 0;
}`,
      },
      {
        id: "ex2-round",
        level: "기본",
        title: "평균 소수점 맞추기",
        task: "double 변수 average에 87.456을 저장하고 소수점 둘째 자리까지 출력하세요.\n\n평균: 87.46",
        starter: `#include <stdio.h>

int main(void) {
    double average = 87.456;
    // %.2f 서식을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "평균: 87.46",
        hint: "%.2f는 셋째 자리에서 반올림해 87.46이 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    double average = 87.456;
    printf("평균: %.2f\\n", average);
    return 0;
}`,
      },
      {
        id: "ex2-threesum",
        level: "기본",
        title: "세 수 입력받아 합 구하기",
        task: "정수 세 개를 입력받아 합을 출력하세요. 입력은 5 8 13 입니다.\n\n합: 26",
        starter: `#include <stdio.h>

int main(void) {
    int a, b, c;
    // scanf로 세 개를 한 번에 읽으세요

    return 0;
}`,
        stdin: "5 8 13",
        expected: "합: 26",
        hint: "scanf(\"%d %d %d\", &a, &b, &c); 로 읽어요.",
        solution: `#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("합: %d\\n", a + b + c);
    return 0;
}`,
      },
      {
        id: "ex2-getchar",
        level: "응용",
        title: "문자 하나 읽어 코드 출력",
        task: "getchar로 문자 하나를 읽어 아래 형식으로 출력하세요. 입력은 Q 입니다.\n\n문자: Q\n코드: 81",
        starter: `#include <stdio.h>

int main(void) {
    // getchar의 반환값은 int 변수에 받으세요

    return 0;
}`,
        stdin: "Q",
        expected: "문자: Q\n코드: 81",
        hint: "int ch = getchar(); 후 %c와 %d로 각각 출력해요.",
        solution: `#include <stdio.h>

int main(void) {
    int ch = getchar();
    printf("문자: %c\\n", ch);
    printf("코드: %d\\n", ch);
    return 0;
}`,
      },
      {
        id: "ex2-fgets",
        level: "도전",
        title: "한 줄 입력받아 인사하기",
        task: "fgets로 한 줄을 입력받아 개행을 지운 뒤 아래 형식으로 출력하세요. 입력은 씨씨 고양이 입니다.\n\n[씨씨 고양이]님, 안녕하세요!",
        starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    // fgets로 읽고 strcspn으로 개행을 지우세요

    return 0;
}`,
        stdin: "씨씨 고양이",
        expected: "[씨씨 고양이]님, 안녕하세요!",
        hint: "fgets(name, sizeof(name), stdin); 후 name[strcspn(name, \"\\n\")] = '\\0'; 로 개행을 지워요.",
        solution: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';
    printf("[%s]님, 안녕하세요!\\n", name);
    return 0;
}`,
      },
    ],
  },
  ch04: {
    extraGoals: [
      "대입 연산자 자체도 값을 가진다는 것을 활용할 수 있다",
      "비트 연산으로 짝·홀 판정과 2배 만들기를 할 수 있다",
      "시프트 연산이 곱셈·나눗셈과 연결됨을 설명할 수 있다",
      "음수 나머지의 부호 규칙을 안다",
    ],
    extraSlides: [
      {
        title: "대입도 값을 가진다",
        bullets: [
          "a = 5 라는 식 자체의 값은 5예요",
          "a = b = 0; 처럼 연달아 대입할 수 있어요",
          "오른쪽부터 결합하는 연산자예요",
          "if (a = 5) 실수가 생기는 이유이기도 해요",
        ],
        code: {
          title: "assign_value.c",
          code: `#include <stdio.h>

int main(void) {
    int a, b, c;
    a = b = c = 7;
    printf("%d %d %d\\n", a, b, c);
    return 0;
}`,
        },
      },
      {
        title: "복합 대입 심화",
        bullets: [
          "x += 3 은 x = x + 3 의 줄임말이에요",
          "*=, /=, %= 도 같은 방식으로 써요",
          "x *= 2 + 3 은 x = x * (2 + 3) 이에요",
          "오른쪽 전체가 먼저 계산된다는 점이 중요해요",
        ],
        code: {
          title: "compound.c",
          code: `#include <stdio.h>

int main(void) {
    int score = 10;
    score += 5;
    score *= 2;
    score %= 7;
    printf("점수: %d\\n", score);
    return 0;
}`,
        },
      },
      {
        title: "비트 연산 실전: 짝·홀 판정",
        bullets: [
          "수의 맨 끝 비트가 0이면 짝수, 1이면 홀수예요",
          "n & 1 로 끝 비트만 확인할 수 있어요",
          "% 2 와 같은 결과지만 비트 관점이 새로워요",
          "플래그 검사에도 같은 패턴을 써요",
        ],
        code: {
          title: "bit_odd.c",
          code: `#include <stdio.h>

int main(void) {
    int n = 13;
    printf("%d는 %s\\n", n, (n & 1) ? "홀수" : "짝수");
    printf("12 & 10 = %d\\n", 12 & 10);
    printf("12 | 10 = %d\\n", 12 | 10);
    return 0;
}`,
        },
      },
      {
        title: "시프트 연산: 비트 밀기",
        bullets: [
          "x << 1 은 비트를 왼쪽으로 밀어 2배가 돼요",
          "x >> 1 은 오른쪽으로 밀어 절반이 돼요",
          "1 << n 은 2의 n제곱을 만들어요",
          "음수 시프트는 주의가 필요해요",
        ],
        code: {
          title: "shift.c",
          code: `#include <stdio.h>

int main(void) {
    printf("3 << 2 = %d\\n", 3 << 2);
    printf("40 >> 3 = %d\\n", 40 >> 3);
    printf("1 << 10 = %d\\n", 1 << 10);
    return 0;
}`,
        },
      },
      {
        title: "연산자 우선순위 표 심화",
        bullets: [
          "단항 연산자(!, -, ++)가 가장 먼저예요",
          "곱셈·나눗셈이 덧셈·뺄셈보다 먼저예요",
          "비교가 논리보다, &&가 ||보다 먼저예요",
          "헷갈리면 괄호로 의도를 드러내세요",
        ],
        diagram: "precedence",
      },
      {
        title: "결합 방향: 왼쪽부터? 오른쪽부터?",
        bullets: [
          "대부분의 연산자는 왼쪽부터 결합해요",
          "10 - 4 - 3 은 (10 - 4) - 3 = 3 이에요",
          "대입과 단항 연산자는 오른쪽부터 결합해요",
          "a = b = 5 는 a = (b = 5) 로 읽어요",
        ],
        code: {
          title: "assoc.c",
          code: `#include <stdio.h>

int main(void) {
    printf("%d\\n", 10 - 4 - 3);
    printf("%d\\n", 100 / 10 / 2);
    return 0;
}`,
        },
      },
      {
        title: "정수 오버플로 주의",
        bullets: [
          "int끼리 곱하면 결과도 int 범위에서 계산돼요",
          "100000 * 100000 은 int를 넘어 엉뚱해져요",
          "한쪽을 long long으로 만들면 안전해요",
          "계산 전에 결과 크기를 먼저 생각하세요",
        ],
        code: {
          title: "overflow.c",
          code: `#include <stdio.h>

int main(void) {
    long long safe = 100000LL * 100000;
    printf("안전한 곱: %lld\\n", safe);
    return 0;
}`,
        },
      },
      {
        title: "음수 나머지의 부호",
        bullets: [
          "C에서 -7 % 3 은 -1 이에요",
          "나머지의 부호는 나누어지는 수를 따라요",
          "수학의 모듈러와 다를 수 있어 주의해요",
          "양수 나머지가 필요하면 보정이 필요해요",
        ],
        code: {
          title: "neg_mod.c",
          code: `#include <stdio.h>

int main(void) {
    printf("-7 %% 3 = %d\\n", -7 % 3);
    printf("7 %% -3 = %d\\n", 7 % -3);
    printf("-7 / 3 = %d\\n", -7 / 3);
    return 0;
}`,
        },
      },
      {
        title: "비교 결과는 0 아니면 1",
        bullets: [
          "비교 연산의 결과는 참이면 1, 거짓이면 0이에요",
          "결과를 변수에 저장해 셀 수 있어요",
          "(score >= 60) + (score >= 80) 같은 셈도 가능해요",
          "논리 연산 결과도 0 또는 1이에요",
        ],
        code: {
          title: "compare_value.c",
          code: `#include <stdio.h>

int main(void) {
    int score = 85;
    int passed = score >= 60;
    int excellent = score >= 90;
    printf("합격: %d, 우수: %d\\n", passed, excellent);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "우선순위와 결합 방향, 괄호의 역할",
        body: [
          "연산자가 여럿 섞인 식은 우선순위가 높은 연산자부터, 같은 순위끼리는 결합 방향대로 계산돼요. a + b * c에서 곱셈이 먼저인 것은 우선순위 때문이고, a - b - c가 왼쪽부터인 것은 결합 방향 때문이에요. 표를 전부 외울 필요는 없지만, 단항 > 곱셈·나눗셈 > 덧셈·뺄셈 > 비교 > && > || > 대입이라는 큰 흐름은 익혀 두세요.",
          "실무에서는 헷갈리는 식에 괄호를 쳐서 의도를 드러내는 것이 좋은 습관이에요. 괄호는 실행 속도를 늦추지 않으면서 읽는 사람의 실수를 막아 줘요. 특히 비트 연산자는 우선순위가 낮아서 (n & 1) == 0처럼 괄호가 꼭 필요해요.",
        ],
        diagram: "precedence",
      },
      {
        heading: "비트 연산 실전 활용",
        body: [
          "비트 연산은 여러 개의 켜짐/꺼짐 상태를 한 변수에 담는 플래그 기법의 핵심이에요. | 로 비트를 켜고, & 로 검사하고, ^ 로 뒤집고, ~ 로 전체를 반전해요. 파일 권한, 옵션 설정, 하드웨어 레지스터 제어에서 이 패턴이 그대로 쓰여요.",
          "시프트 연산은 2의 거듭제곱 곱셈·나눗셈과 연결돼요. 1 << 10이 1024인 것처럼, 메모리 크기를 1 << 20(1MB)으로 쓰는 코드를 자주 만나게 돼요. 다만 가독성을 위해 일반 계산은 곱셈으로 쓰는 편이 낫고, 비트 의도가 있을 때 시프트를 쓰는 것이 관례예요.",
        ],
        code: {
          title: "플래그 켜고 검사하기",
          code: `#include <stdio.h>

int main(void) {
    int flags = 0;
    flags |= 1 << 0;   /* 0번 플래그 켜기 */
    flags |= 1 << 2;   /* 2번 플래그 켜기 */
    printf("flags = %d\\n", flags);
    printf("0번 켜짐? %d\\n", (flags & (1 << 0)) != 0);
    printf("1번 켜짐? %d\\n", (flags & (1 << 1)) != 0);
    return 0;
}`,
        },
      },
      {
        heading: "오버플로와 안전한 계산",
        body: [
          "정수 연산의 가장 흔한 사고는 오버플로예요. 두 int를 곱한 결과가 int 범위를 넘으면, long long 변수에 대입하더라도 이미 int끼리 계산된 뒤라 늦어요. 계산 전에 한쪽을 (long long)으로 변환하거나 LL 접미사를 붙여야 해요.",
          "나눗셈에서는 0으로 나누는 경우를 먼저 검사하고, 나머지 연산의 부호 규칙도 기억해 두세요. 음수가 섞인 나머지 계산은 달력·시계 같은 순환 문제에서 보정이 필요해요. '결과가 얼마나 커질 수 있는가, 0이 될 수 있는가'를 묻는 습관이 안전한 계산의 시작이에요.",
        ],
        code: {
          title: "안전한 곱셈",
          code: `#include <stdio.h>

int main(void) {
    int a = 100000, b = 100000;
    long long result = (long long)a * b;
    printf("곱: %lld\\n", result);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "증감 연산자 한 식에 두 번",
        desc: "i++ + i++ 같은 식은 평가 순서가 정해져 있지 않아 결과가 보장되지 않아요.",
        fix: "한 식에서 같은 변수는 한 번만 바꾸세요",
      },
      {
        title: "&와 && 혼동",
        desc: "&는 비트 AND, &&는 논리 AND예요. 조건 검사에 &를 쓰면 단락 평가가 사라져요.",
        fix: "조건 결합에는 &&와 ||를 쓰세요",
      },
      {
        title: "비트 연산 괄호 누락",
        desc: "n & 1 == 0 은 ==가 먼저 계산되어 의도와 달라져요.",
        fix: "(n & 1) == 0 처럼 괄호로 묶으세요",
      },
    ],
    extraCici: [
      "대입 연산자가 값을 가진다는 사실은 scanf 반환값 검사 같은 패턴의 바탕이야. while ((ch = getchar()) != EOF) 같은 유명한 코드도 이 성질을 이용해. 괄호를 빼면 비교가 먼저 일어나 버리니 주의해!",
      "비트 연산은 임베디드와 시스템 프로그래밍의 공용어야. 지금은 짝·홀 판정과 플래그 정도만 익혀도 충분하지만, 나중에 하드웨어를 다루게 되면 이 챕터가 다시 떠오를 거야.",
      "우선순위 표를 통째로 외우려고 애쓰지 마. 큰 흐름만 잡고, 애매하면 괄호를 치는 게 전문가의 방식이야. 괄호 많은 코드는 부끄러운 게 아니라 친절한 코드야.",
      "오버플로는 조용히 일어나서 더 무서워. 오류 메시지 없이 틀린 답만 나오거든. 큰 수를 다룰 땐 계산 전에 자료형부터 점검하는 습관을 들이자.",
      "음수 나머지는 언어마다 규칙이 달라. C는 나누어지는 수의 부호를 따르지만, 파이썬은 나누는 수의 부호를 따라. 다른 언어를 배울 때 비교해 보면 재미있을 거야.",
    ],
    extraSummary: [
      "대입 식 자체도 값을 가져 연달아 대입할 수 있다",
      "복합 대입은 오른쪽 전체를 먼저 계산한다",
      "n & 1로 짝·홀을, 시프트로 2의 거듭제곱을 다룬다",
      "우선순위가 애매하면 괄호로 의도를 드러낸다",
      "큰 곱셈은 계산 전에 long long으로 변환한다",
    ],
    exercises: [
      {
        id: "ex2-bitand",
        level: "기초",
        title: "비트 AND와 OR",
        task: "12와 10의 비트 AND와 OR 결과를 아래 형식으로 출력하세요.\n\n12 & 10 = 8\n12 | 10 = 14",
        starter: `#include <stdio.h>

int main(void) {
    // & 와 | 연산자를 사용하세요. % 기호가 아니에요

    return 0;
}`,
        stdin: "",
        expected: "12 & 10 = 8\n12 | 10 = 14",
        hint: "printf(\"12 & 10 = %d\\n\", 12 & 10); 처럼 써요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("12 & 10 = %d\\n", 12 & 10);
    printf("12 | 10 = %d\\n", 12 | 10);
    return 0;
}`,
      },
      {
        id: "ex2-shift",
        level: "기본",
        title: "시프트로 2의 거듭제곱",
        task: "시프트 연산으로 2의 5제곱과 2의 10제곱을 출력하세요.\n\n2^5 = 32\n2^10 = 1024",
        starter: `#include <stdio.h>

int main(void) {
    // 1 << n 형태를 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "2^5 = 32\n2^10 = 1024",
        hint: "1 << 5는 32, 1 << 10은 1024예요.",
        solution: `#include <stdio.h>

int main(void) {
    printf("2^5 = %d\\n", 1 << 5);
    printf("2^10 = %d\\n", 1 << 10);
    return 0;
}`,
      },
      {
        id: "ex2-chain",
        level: "기본",
        title: "연달아 대입하기",
        task: "변수 a, b, c에 연달아 대입으로 모두 0을 넣고 출력하세요.\n\na=0 b=0 c=0",
        starter: `#include <stdio.h>

int main(void) {
    int a, b, c;
    // a = b = c = 0; 형태를 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "a=0 b=0 c=0",
        hint: "대입은 오른쪽부터 결합해서 a = (b = (c = 0)) 순서로 동작해요.",
        solution: `#include <stdio.h>

int main(void) {
    int a, b, c;
    a = b = c = 0;
    printf("a=%d b=%d c=%d\\n", a, b, c);
    return 0;
}`,
      },
      {
        id: "ex2-days",
        level: "응용",
        title: "초를 일·시·분·초로",
        task: "변수 total에 90061초가 저장되어 있습니다. 일, 시, 분, 초로 나눠 출력하세요.\n\n1일 1시 1분 1초",
        starter: `#include <stdio.h>

int main(void) {
    int total = 90061;
    // 하루는 86400초, 한 시간은 3600초예요

    return 0;
}`,
        stdin: "",
        expected: "1일 1시 1분 1초",
        hint: "일은 total / 86400, 시는 (total % 86400) / 3600, 분은 (total % 3600) / 60, 초는 total % 60 이에요.",
        solution: `#include <stdio.h>

int main(void) {
    int total = 90061;
    int days = total / 86400;
    int hours = (total % 86400) / 3600;
    int minutes = (total % 3600) / 60;
    int seconds = total % 60;
    printf("%d일 %d시 %d분 %d초\\n", days, hours, minutes, seconds);
    return 0;
}`,
      },
      {
        id: "ex2-coins",
        level: "도전",
        title: "동전 개수 거스름돈",
        task: "변수 money에 3870원이 있습니다. 500원, 100원, 50원, 10원 동전을 큰 것부터 최대한 많이 사용해 거슬러 줄 때 각 개수를 출력하세요.\n\n500원: 7개\n100원: 3개\n50원: 1개\n10원: 2개",
        starter: `#include <stdio.h>

int main(void) {
    int money = 3870;
    // 나눗셈으로 개수를, 나머지로 남은 금액을 구하세요

    return 0;
}`,
        stdin: "",
        expected: "500원: 7개\n100원: 3개\n50원: 1개\n10원: 2개",
        hint: "개수는 money / 500, 남은 돈은 money % 500으로 갱신하며 반복해요.",
        solution: `#include <stdio.h>

int main(void) {
    int money = 3870;
    printf("500원: %d개\\n", money / 500);
    money %= 500;
    printf("100원: %d개\\n", money / 100);
    money %= 100;
    printf("50원: %d개\\n", money / 50);
    money %= 50;
    printf("10원: %d개\\n", money / 10);
    return 0;
}`,
      },
    ],
  },
};
