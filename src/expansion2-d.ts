// 2배 확장 콘텐츠 D: 7~8챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_D: Record<string, ChapterExpansion2> = {
  ch07: {
    extraGoals: [
      "배열 초기화의 여러 형태를 쓸 수 있다",
      "sizeof로 배열 원소 개수를 계산할 수 있다",
      "버블 정렬의 동작을 설명하고 구현할 수 있다",
      "ctype.h와 atoi로 문자를 분류·변환할 수 있다",
    ],
    extraSlides: [
      {
        title: "배열 초기화 변형",
        bullets: [
          "int a[5] = {0}; 이면 전부 0으로 채워져요",
          "일부만 적으면 나머지는 0이 돼요",
          "크기를 생략하면 초기값 개수로 정해져요",
          "초기화 없이 선언하면 쓰레기 값이 들어 있어요",
        ],
        code: {
          title: "array_init.c",
          code: `#include <stdio.h>

int main(void) {
    int a[5] = {1, 2};
    int b[] = {10, 20, 30};
    printf("%d %d %d\\n", a[0], a[1], a[4]);
    printf("b 원소: %zu개\\n", sizeof(b) / sizeof(b[0]));
    return 0;
}`,
        },
      },
      {
        title: "배열 크기 계산하기",
        bullets: [
          "sizeof(배열) / sizeof(원소) = 원소 개수예요",
          "크기를 코드 곳곳에 박지 않아도 돼요",
          "배열 크기가 바뀌어도 반복문이 따라가요",
          "함수에 넘긴 배열에서는 이 계산이 안 통해요",
        ],
        code: {
          title: "array_size.c",
          code: `#include <stdio.h>

int main(void) {
    int scores[] = {90, 85, 77, 100, 64};
    int n = sizeof(scores) / sizeof(scores[0]);
    int sum = 0;
    for (int i = 0; i < n; i++) sum += scores[i];
    printf("%d명 평균 %.1f\\n", n, (double)sum / n);
    return 0;
}`,
        },
      },
      {
        title: "검색 패턴: 찾기",
        bullets: [
          "순회하며 목표 값과 비교해요",
          "찾으면 인덱스를 기록하고 멈춰요",
          "못 찾으면 -1을 반환하는 관례가 있어요",
          "선형 검색이라고 부르는 기본 패턴이에요",
        ],
        code: {
          title: "search.c",
          code: `#include <stdio.h>

int main(void) {
    int a[] = {5, 12, 7, 20, 3};
    int target = 20, found = -1;
    for (int i = 0; i < 5; i++)
        if (a[i] == target) { found = i; break; }
    printf("%d의 위치: %d\\n", target, found);
    return 0;
}`,
        },
      },
      {
        title: "정렬 맛보기: 버블 정렬",
        bullets: [
          "이웃끼리 비교해 큰 값을 뒤로 밀어요",
          "한 바퀴 돌면 가장 큰 값이 끝에 자리해요",
          "이 과정을 반복하면 오름차순 정렬 완성",
          "교환에는 임시 변수가 필요해요",
        ],
        code: {
          title: "bubble.c",
          code: `#include <stdio.h>

int main(void) {
    int a[] = {5, 2, 8, 1, 9};
    int n = 5;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "문자열 복사: strcpy",
        bullets: [
          "문자열은 = 로 복사할 수 없어요",
          "strcpy(목적지, 원본) 으로 복사해요",
          "목적지 버퍼가 충분히 커야 해요",
          "strncpy는 최대 길이를 제한해 더 안전해요",
        ],
        code: {
          title: "strcpy.c",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char dest[20];
    strcpy(dest, "씨씨");
    printf("복사 결과: %s (길이 %zu)\\n", dest, strlen(dest));
    return 0;
}`,
        },
      },
      {
        title: "문자열 연결: strcat",
        bullets: [
          "strcat은 기존 문자열 뒤에 이어 붙여요",
          "목적지에는 합친 길이를 담을 공간이 필요해요",
          "sprintf로 형식 맞춰 조립하는 방법도 있어요",
          "버퍼 크기를 항상 먼저 계산하세요",
        ],
        code: {
          title: "strcat.c",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char msg[50] = "안녕, ";
    strcat(msg, "씨씨");
    strcat(msg, "!");
    printf("%s\\n", msg);
    return 0;
}`,
        },
      },
      {
        title: "문자 분류: ctype.h",
        bullets: [
          "isdigit, isalpha, isspace로 종류를 판별해요",
          "toupper, tolower로 대소문자를 바꿔요",
          "직접 범위 비교하는 것보다 안전해요",
          "문자열을 한 글자씩 검사할 때 써요",
        ],
        code: {
          title: "ctype.c",
          code: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "C언어 2026!";
    int digits = 0;
    for (int i = 0; s[i] != '\\0'; i++)
        if (isdigit((unsigned char)s[i])) digits++;
    printf("숫자 문자: %d개\\n", digits);
    return 0;
}`,
        },
      },
      {
        title: "문자열을 숫자로: atoi",
        bullets: [
          "atoi(\"123\")은 정수 123을 돌려줘요",
          "atof는 실수로 바꿔 줘요",
          "숫자가 아닌 글자에서 변환이 멈춰요",
          "엄격한 검사가 필요하면 strtol을 써요",
        ],
        code: {
          title: "atoi.c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int year = atoi("2026");
    double pi = atof("3.14");
    printf("%d년, 원주율 %.2f\\n", year, pi);
    return 0;
}`,
        },
      },
      {
        title: "2차원 배열 행 합 구하기",
        bullets: [
          "행마다 안쪽 반복문으로 합을 구해요",
          "표 데이터의 행·열 합계 패턴이에요",
          "초기화는 중괄호를 행 단위로 묶어요",
          "인덱스 순서는 [행][열]이에요",
        ],
        code: {
          title: "matrix_sum.c",
          code: `#include <stdio.h>

int main(void) {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int i = 0; i < 2; i++) {
        int sum = 0;
        for (int j = 0; j < 3; j++) sum += m[i][j];
        printf("%d행 합: %d\\n", i, sum);
    }
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "배열 이름은 첫 칸의 주소",
        body: [
          "배열 이름은 대부분의 상황에서 첫 번째 원소의 주소로 취급돼요. 그래서 문자열을 함수에 넘길 때 배열 이름만 적으면 되고, scanf에서 문자열에 &를 붙이지 않는 이유도 여기에 있어요. 포인터 챕터에서 이 연결을 본격적으로 파헤쳐요.",
          "다만 배열 자체를 통째로 대입하거나 비교하는 것은 안 돼요. a = b; 같은 코드는 컴파일 오류가 나고, 문자열 비교에 ==를 쓰면 주소끼리 비교하는 꼴이 돼요. 복사는 원소별로, 문자열은 strcpy와 strcmp로 하는 것이 규칙이에요.",
        ],
        diagram: "array",
      },
      {
        heading: "정렬 알고리즘 맛보기",
        body: [
          "버블 정렬은 이웃 비교와 교환만으로 정렬하는 가장 단순한 알고리즘이에요. 원소가 n개면 비교 횟수가 대략 n²/2 수준으로 늘어나, 데이터가 커지면 느려져요. 그래서 실무에서는 퀵 정렬 같은 빠른 알고리즘을 쓰고, C 표준 라이브러리는 qsort 함수를 제공해요.",
          "정렬을 배우는 진짜 이유는 '문제를 단계로 쪼개는 사고'예요. 가장 큰 값을 끝으로 보내는 한 바퀴, 그 바퀴를 반복하는 구조처럼, 큰 문제를 반복 가능한 작은 단계로 나누는 감각이 프로그래밍 전반에 쓰여요.",
        ],
        code: {
          title: "내림차순 정렬",
          code: `#include <stdio.h>

int main(void) {
    int a[] = {3, 9, 1, 7};
    int n = 4;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] < a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        heading: "문자열 처리 파이프라인",
        body: [
          "문자열 작업은 보통 '입력받기 → 다듬기 → 검사·변환 → 출력'의 흐름을 타요. fgets로 읽고, 개행을 지우고, ctype 함수로 분류하고, 필요하면 atoi로 숫자로 바꾸는 식이죠. 각 단계가 string.h, ctype.h, stdlib.h의 도구와 대응해요.",
          "한글 문자열은 UTF-8에서 한 글자가 3바이트라 strlen이 글자 수가 아니라 바이트 수를 돌려줘요. \"씨씨\"의 strlen이 6인 이유예요. 바이트 단위 처리가 필요한지, 글자 단위가 필요한지 구분하는 것이 문자열 처리의 첫 질문이에요.",
        ],
        diagram: "string",
      },
    ],
    pitfalls: [
      {
        title: "배열끼리 대입 시도",
        desc: "a = b; 처럼 배열을 통째로 대입하면 컴파일 오류가 나요.",
        fix: "원소별 복사나 strcpy를 사용하세요",
      },
      {
        title: "strcpy 버퍼 넘침",
        desc: "목적지보다 긴 문자열을 복사하면 메모리가 망가져요.",
        fix: "버퍼를 넉넉히 잡거나 strncpy를 쓰세요",
      },
      {
        title: "함수 안에서 sizeof 배열",
        desc: "함수 매개변수로 받은 배열은 포인터라 sizeof 계산이 어긋나요.",
        fix: "원소 개수를 매개변수로 함께 넘기세요",
      },
    ],
    extraCici: [
      "배열 초기화에서 {0} 하나면 전부 0이 되는 규칙, 은근히 자주 써먹어. 누적용 배열을 만들 때 특히 편하지.",
      "버블 정렬 이름의 유래는 큰 값이 거품처럼 위로 떠오르는 모습 때문이야. 느리지만 원리가 투명해서 정렬 입문으로 딱 좋아.",
      "strcpy는 편리하지만 버퍼 크기를 확인하지 않는 위험한 함수로 유명해. 목적지 크기를 항상 의식하는 습관이 보안의 시작이야.",
      "ctype 함수에 문자를 넘길 때 (unsigned char)로 변환하는 건 음수 char 값에서 생기는 문제를 피하려는 관례야. 지금은 패턴으로 외워 두면 돼.",
      "한글 strlen이 바이트 수라는 사실은 나중에 파일·네트워크 처리에서 중요해져. 글자 수와 바이트 수를 구분하는 감각을 지금 잡아 두자.",
    ],
    extraSummary: [
      "배열 초기화는 {0}, 부분 초기화, 크기 생략이 가능하다",
      "원소 개수는 sizeof(배열)/sizeof(원소)로 구한다",
      "버블 정렬은 이웃 비교·교환의 반복이다",
      "문자열 복사는 strcpy, 연결은 strcat, 버퍼 크기 주의",
      "ctype.h로 분류하고 atoi로 숫자로 바꾼다",
    ],
    exercises: [
      {
        id: "ex2-maxval",
        level: "기초",
        title: "배열 최댓값 찾기",
        task: "배열 {12, 45, 7, 89, 34}의 최댓값을 출력하세요.\n\n최댓값: 89",
        starter: `#include <stdio.h>

int main(void) {
    int a[] = {12, 45, 7, 89, 34};
    // 첫 원소를 기준으로 삼고 더 큰 값을 만나면 교체하세요

    return 0;
}`,
        stdin: "",
        expected: "최댓값: 89",
        hint: "int max = a[0]; 으로 시작해 순회하며 if (a[i] > max) max = a[i]; 해요.",
        solution: `#include <stdio.h>

int main(void) {
    int a[] = {12, 45, 7, 89, 34};
    int max = a[0];
    for (int i = 1; i < 5; i++)
        if (a[i] > max) max = a[i];
    printf("최댓값: %d\\n", max);
    return 0;
}`,
      },
      {
        id: "ex2-evencount",
        level: "기본",
        title: "짝수 개수 세기",
        task: "배열 {3, 8, 15, 22, 7, 10}에서 짝수의 개수를 출력하세요.\n\n짝수: 3개",
        starter: `#include <stdio.h>

int main(void) {
    int a[] = {3, 8, 15, 22, 7, 10};
    // 개수 세기 패턴을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "짝수: 3개",
        hint: "a[i] % 2 == 0일 때 count++ 해요.",
        solution: `#include <stdio.h>

int main(void) {
    int a[] = {3, 8, 15, 22, 7, 10};
    int count = 0;
    for (int i = 0; i < 6; i++)
        if (a[i] % 2 == 0) count++;
    printf("짝수: %d개\\n", count);
    return 0;
}`,
      },
      {
        id: "ex2-strcopy",
        level: "기본",
        title: "문자열 복사하고 연결하기",
        task: "char greeting[30]에 \"안녕\"을 복사한 뒤 \", 씨씨!\"를 연결해 출력하세요.\n\n안녕, 씨씨!",
        starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[30];
    // strcpy와 strcat을 사용하세요

    return 0;
}`,
        stdin: "",
        expected: "안녕, 씨씨!",
        hint: "strcpy(greeting, \"안녕\"); 후 strcat(greeting, \", 씨씨!\"); 해요.",
        solution: `#include <stdio.h>
#include <string.h>

int main(void) {
    char greeting[30];
    strcpy(greeting, "안녕");
    strcat(greeting, ", 씨씨!");
    printf("%s\\n", greeting);
    return 0;
}`,
      },
      {
        id: "ex2-bubble",
        level: "응용",
        title: "버블 정렬로 오름차순",
        task: "배열 {9, 3, 7, 1, 8}을 버블 정렬로 오름차순 정렬해 공백으로 구분해 출력하세요.\n\n1 3 7 8 9",
        starter: `#include <stdio.h>

int main(void) {
    int a[] = {9, 3, 7, 1, 8};
    int n = 5;
    // 이웃 비교와 교환을 반복하세요

    return 0;
}`,
        stdin: "",
        expected: "1 3 7 8 9",
        hint: "바깥 반복 i, 안쪽 반복 j에서 a[j] > a[j+1]이면 임시 변수로 교환해요.",
        solution: `#include <stdio.h>

int main(void) {
    int a[] = {9, 3, 7, 1, 8};
    int n = 5;
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < n; i++) {
        printf("%d", a[i]);
        if (i < n - 1) printf(" ");
    }
    printf("\\n");
    return 0;
}`,
      },
      {
        id: "ex2-palindrome",
        level: "도전",
        title: "회문 판정",
        task: "문자열 \"level\"이 앞에서 읽으나 뒤에서 읽으나 같은 회문인지 판정해 출력하세요.\n\nlevel은 회문",
        starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "level";
    // 양쪽 끝에서 가운데로 좁혀 오며 비교하세요

    return 0;
}`,
        stdin: "",
        expected: "level은 회문",
        hint: "i는 0부터, j는 strlen(s)-1부터 시작해 s[i]와 s[j]를 비교하며 좁혀 와요.",
        solution: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "level";
    int n = strlen(s);
    int ok = 1;
    for (int i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) ok = 0;
    printf("%s은 %s\\n", s, ok ? "회문" : "회문 아님");
    return 0;
}`,
      },
    ],
  },
  ch08: {
    extraGoals: [
      "반환값을 변수와 식에 활용할 수 있다",
      "배열을 함수에 넘기고 크기를 함께 전달할 수 있다",
      "static 지역 변수의 수명을 설명할 수 있다",
      "math.h 라이브러리 함수를 사용할 수 있다",
    ],
    extraSlides: [
      {
        title: "반환값 활용하기",
        bullets: [
          "함수 호출 자체가 하나의 값이에요",
          "변수에 저장하거나 식에 바로 넣을 수 있어요",
          "함수 결과를 다른 함수의 인자로 넘길 수 있어요",
          "반환값을 무시하면 경고가 뜰 수도 있어요",
        ],
        code: {
          title: "return_use.c",
          code: `#include <stdio.h>

int square(int x) { return x * x; }

int main(void) {
    int a = square(3);
    printf("%d, %d\\n", a, square(3) + square(4));
    return 0;
}`,
        },
      },
      {
        title: "void 함수: 반환 없는 함수",
        bullets: [
          "출력·그리기처럼 동작만 하는 함수예요",
          "return; 으로 중간에 빠져나올 수 있어요",
          "void 함수 결과를 변수에 넣으면 오류예요",
          "매개변수가 없으면 (void)로 적어요",
        ],
        code: {
          title: "void_fn.c",
          code: `#include <stdio.h>

void print_line(int n) {
    for (int i = 0; i < n; i++) printf("-");
    printf("\\n");
}

int main(void) {
    print_line(10);
    printf("씨씨\\n");
    print_line(10);
    return 0;
}`,
        },
      },
      {
        title: "매개변수 여러 개",
        bullets: [
          "쉼표로 구분해 여러 값을 받을 수 있어요",
          "각 매개변수는 독립된 지역 변수예요",
          "호출할 때 순서와 자료형을 맞춰야 해요",
          "너무 많으면 구조체로 묶는 것을 고려해요",
        ],
        code: {
          title: "multi_param.c",
          code: `#include <stdio.h>

double average3(int a, int b, int c) {
    return (a + b + c) / 3.0;
}

int main(void) {
    printf("평균: %.1f\\n", average3(80, 90, 100));
    return 0;
}`,
        },
      },
      {
        title: "함수에 배열 넘기기",
        bullets: [
          "배열 이름은 첫 칸 주소로 전달돼요",
          "그래서 함수 안에서 원본을 바꿀 수 있어요",
          "원소 개수는 따로 넘겨야 해요",
          "포인터 챕터에서 원리를 파헤쳐요",
        ],
        code: {
          title: "array_param.c",
          code: `#include <stdio.h>

int sum_array(int a[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    return sum;
}

int main(void) {
    int scores[] = {90, 80, 70};
    printf("합: %d\\n", sum_array(scores, 3));
    return 0;
}`,
        },
      },
      {
        title: "전역 변수 주의보",
        bullets: [
          "함수 밖 변수는 어디서든 접근할 수 있어요",
          "편하지만 누가 바꿨는지 추적하기 어려워요",
          "초기화하지 않으면 자동으로 0이 돼요",
          "꼭 필요할 때만, 이름을 분명히 지어 쓰세요",
        ],
        code: {
          title: "global.c",
          code: `#include <stdio.h>

int call_count = 0;

void greet(void) {
    call_count++;
    printf("인사 %d번째\\n", call_count);
}

int main(void) {
    greet();
    greet();
    return 0;
}`,
        },
      },
      {
        title: "static 지역 변수",
        bullets: [
          "함수가 끝나도 값이 사라지지 않아요",
          "다음 호출 때 이전 값을 기억해요",
          "초기화는 프로그램 시작 때 한 번만 돼요",
          "호출 횟수 세기 같은 패턴에 써요",
        ],
        code: {
          title: "static_var.c",
          code: `#include <stdio.h>

int next_id(void) {
    static int id = 0;
    id++;
    return id;
}

int main(void) {
    printf("%d %d %d\\n", next_id(), next_id(), next_id());
    return 0;
}`,
        },
      },
      {
        title: "재귀 심화: 피보나치",
        bullets: [
          "fib(n) = fib(n-1) + fib(n-2) 로 정의돼요",
          "종료 조건은 n이 0 또는 1일 때예요",
          "같은 계산을 반복해 느려지는 단점이 있어요",
          "반복문 버전과 비교해 보세요",
        ],
        code: {
          title: "fib.c",
          code: `#include <stdio.h>

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    for (int i = 0; i < 8; i++) printf("%d ", fib(i));
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "라이브러리 함수: math.h",
        bullets: [
          "sqrt 제곱근, pow 거듭제곱, fabs 절댓값",
          "sin, cos 같은 삼각함수도 들어 있어요",
          "각도는 라디안 단위를 써요",
          "직접 만들지 말고 검증된 도구를 쓰세요",
        ],
        code: {
          title: "math_fn.c",
          code: `#include <stdio.h>
#include <math.h>

int main(void) {
    printf("sqrt(16) = %.1f\\n", sqrt(16));
    printf("pow(2, 10) = %.0f\\n", pow(2, 10));
    printf("fabs(-3.5) = %.1f\\n", fabs(-3.5));
    return 0;
}`,
        },
      },
      {
        title: "좋은 함수 설계 원칙",
        bullets: [
          "한 함수는 한 가지 일만 해요",
          "이름만 보고 역할을 알 수 있게 지어요",
          "입력은 매개변수, 결과는 반환값으로 주고받아요",
          "길어지면 작은 함수로 쪼개세요",
        ],
        diagram: "function",
      },
    ],
    lecture: [
      {
        heading: "호출 스택과 재귀의 비용",
        body: [
          "함수를 호출하면 매개변수와 지역 변수를 담는 스택 프레임이 쌓이고, 반환하면 사라져요. 재귀는 이 프레임이 깊이만큼 쌓이는 구조라, 종료 조건이 없거나 너무 깊으면 스택 오버플로로 프로그램이 죽어요. 재귀 깊이는 입력 크기에 비례하므로 큰 입력에서는 반복문이 안전할 때가 많아요.",
          "피보나치 재귀처럼 같은 부분 문제를 반복 계산하면 호출 횟수가 폭발해요. 이런 경우 반복문으로 바꾸거나, 이미 계산한 값을 저장하는 메모이제이션을 쓰면 극적으로 빨라져요. 재귀는 구조가 우아하지만 비용을 함께 봐야 하는 도구예요.",
        ],
        diagram: "function",
      },
      {
        heading: "변수의 수명: 지역·전역·static",
        body: [
          "지역 변수는 함수가 실행되는 동안만 살고, 전역 변수는 프로그램 전체 기간 동안 살아요. static 지역 변수는 그 중간으로, 접근 범위는 함수 안으로 제한되지만 수명은 프로그램 끝까지예요. '어디서 보이는가(범위)'와 '언제까지 사는가(수명)'를 구분하면 변수 설계가 명확해져요.",
          "전역 변수는 편리하지만 함수 사이의 숨은 연결을 만들어 디버깅을 어렵게 해요. 값을 주고받을 때는 매개변수와 반환값을 우선하고, 전역은 정말 공유해야 하는 상태에만 쓰는 것이 원칙이에요.",
        ],
        code: {
          title: "수명 비교",
          code: `#include <stdio.h>

void counter(void) {
    int local = 0;
    static int kept = 0;
    local++;
    kept++;
    printf("지역 %d, static %d\\n", local, kept);
}

int main(void) {
    counter();
    counter();
    counter();
    return 0;
}`,
        },
      },
      {
        heading: "좋은 함수로 나누는 법",
        body: [
          "함수를 나누는 기준은 '한 문장으로 설명되는 일'이에요. 입력받기, 계산하기, 출력하기를 분리하면 각 부분을 따로 테스트할 수 있고, 계산 함수는 다른 프로그램에서도 재사용할 수 있어요. main은 전체 흐름을 조율하는 지휘자 역할만 남기는 것이 이상적이에요.",
          "함수 이름은 동사로 시작해 역할을 드러내게 짓고, 매개변수는 적을수록 좋아요. 반환값으로 성공·실패를 알리는 패턴, 포인터로 여러 결과를 돌려주는 패턴은 다음 챕터에서 이어져요.",
        ],
        code: {
          title: "역할 분리 예시",
          code: `#include <stdio.h>

int read_score(void) {
    int score;
    scanf("%d", &score);
    return score;
}

const char *grade_of(int score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    return "F";
}

int main(void) {
    int score = read_score();
    printf("%d점은 %s학점\\n", score, grade_of(score));
    return 0;
}`,
          stdin: "85",
        },
      },
    ],
    pitfalls: [
      {
        title: "반환형과 return 불일치",
        desc: "int 함수에서 실수를 반환하면 소수점이 잘려 나가요.",
        fix: "반환형과 return 값의 자료형을 맞추세요",
      },
      {
        title: "재귀 깊이 폭발",
        desc: "종료 조건이 없거나 깊이가 너무 크면 스택 오버플로로 죽어요.",
        fix: "종료 조건을 먼저 쓰고 깊이를 가늠하세요",
      },
      {
        title: "전역 변수 남용",
        desc: "어디서 값이 바뀌는지 몰라 버그 추적이 어려워져요.",
        fix: "매개변수와 반환값으로 주고받으세요",
      },
    ],
    extraCici: [
      "함수 호출이 값이라는 감각이 잡히면 square(3) + square(4) 같은 식이 자연스러워져. 수학의 함수와 같은 개념이야.",
      "배열을 함수에 넘기면 원본이 바뀔 수 있다는 점, 값 복사 전달과 대조해서 기억해 둬. 포인터 챕터에서 '왜 그런지'가 풀릴 거야.",
      "static 변수는 '기억하는 지역 변수'야. 호출 횟수나 일련번호처럼 상태를 유지해야 할 때 전역 변수보다 안전하게 쓸 수 있어.",
      "재귀 피보나치가 느린 이유는 같은 계산의 반복이야. fib(30)만 돼도 호출이 백만 번을 넘어. 우아함과 효율은 별개라는 좋은 교훈이지.",
      "math.h처럼 검증된 라이브러리를 쓰는 건 게으름이 아니라 실력이야. 직접 구현은 공부용으로, 실전에서는 도구를 쓰자.",
    ],
    extraSummary: [
      "함수 호출은 값이라 식에 바로 쓸 수 있다",
      "void 함수는 동작만 하고 값을 반환하지 않는다",
      "배열은 주소로 전달되어 원본 수정이 가능하다",
      "static 지역 변수는 호출 사이 값을 기억한다",
      "재귀는 종료 조건과 깊이 비용을 함께 봐야 한다",
    ],
    exercises: [
      {
        id: "ex2-squarefn",
        level: "기초",
        title: "제곱 함수 만들기",
        task: "정수를 받아 제곱을 반환하는 square 함수를 만들고, 9의 제곱을 출력하세요.\n\n9의 제곱: 81",
        starter: `#include <stdio.h>

// square 함수를 정의하세요

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`,
        stdin: "",
        expected: "9의 제곱: 81",
        hint: "int square(int x) { return x * x; } 로 정의해요.",
        solution: `#include <stdio.h>

int square(int x) {
    return x * x;
}

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}`,
      },
      {
        id: "ex2-avgfn",
        level: "기본",
        title: "배열 평균 함수",
        task: "배열과 개수를 받아 평균을 반환하는 average 함수를 만들고, {80, 90, 100, 70}의 평균을 소수점 첫째 자리까지 출력하세요.\n\n평균: 85.0",
        starter: `#include <stdio.h>

// double average(int a[], int n) 함수를 정의하세요

int main(void) {
    int scores[] = {80, 90, 100, 70};
    printf("평균: %.1f\\n", average(scores, 4));
    return 0;
}`,
        stdin: "",
        expected: "평균: 85.0",
        hint: "합을 구한 뒤 (double)sum / n 으로 나눠 반환해요.",
        solution: `#include <stdio.h>

double average(int a[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    return (double)sum / n;
}

int main(void) {
    int scores[] = {80, 90, 100, 70};
    printf("평균: %.1f\\n", average(scores, 4));
    return 0;
}`,
      },
      {
        id: "ex2-isprimefn",
        level: "기본",
        title: "소수 판정 함수",
        task: "소수이면 1, 아니면 0을 반환하는 is_prime 함수를 만들고 17과 18을 판정해 출력하세요.\n\n17: 소수\n18: 소수 아님",
        starter: `#include <stdio.h>

// is_prime 함수를 정의하세요

int main(void) {
    printf("17: %s\\n", is_prime(17) ? "소수" : "소수 아님");
    printf("18: %s\\n", is_prime(18) ? "소수" : "소수 아님");
    return 0;
}`,
        stdin: "",
        expected: "17: 소수\n18: 소수 아님",
        hint: "2부터 n-1까지 나누어떨어지는 수가 있으면 0, 끝까지 없으면 1을 반환해요. guard clause로 일찍 반환하면 깔끔해요.",
        solution: `#include <stdio.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i < n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    printf("17: %s\\n", is_prime(17) ? "소수" : "소수 아님");
    printf("18: %s\\n", is_prime(18) ? "소수" : "소수 아님");
    return 0;
}`,
      },
      {
        id: "ex2-factrec",
        level: "응용",
        title: "재귀 팩토리얼",
        task: "재귀로 팩토리얼을 구하는 factorial 함수를 만들고 6!을 출력하세요.\n\n6! = 720",
        starter: `#include <stdio.h>

// 종료 조건: n <= 1이면 1 반환

int main(void) {
    printf("6! = %d\\n", factorial(6));
    return 0;
}`,
        stdin: "",
        expected: "6! = 720",
        hint: "return n * factorial(n - 1); 이 핵심이에요.",
        solution: `#include <stdio.h>

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main(void) {
    printf("6! = %d\\n", factorial(6));
    return 0;
}`,
      },
      {
        id: "ex2-gcd",
        level: "도전",
        title: "최대공약수 함수",
        task: "유클리드 호제법으로 최대공약수를 구하는 gcd 함수를 만들고, 48과 36의 최대공약수를 출력하세요. gcd(a, b)는 b가 0이면 a, 아니면 gcd(b, a % b) 입니다.\n\ngcd(48, 36) = 12",
        starter: `#include <stdio.h>

// 재귀로 gcd를 정의하세요

int main(void) {
    printf("gcd(48, 36) = %d\\n", gcd(48, 36));
    return 0;
}`,
        stdin: "",
        expected: "gcd(48, 36) = 12",
        hint: "if (b == 0) return a; return gcd(b, a % b); 두 줄이면 돼요.",
        solution: `#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

int main(void) {
    printf("gcd(48, 36) = %d\\n", gcd(48, 36));
    return 0;
}`,
      },
    ],
  },
};
