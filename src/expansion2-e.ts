// 2배 확장 콘텐츠 E: 9~10챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_E: Record<string, ChapterExpansion2> = {
  ch09: {
    extraGoals: [
      "포인터 선언을 소리 내어 읽고 해석할 수 있다",
      "const 포인터의 두 형태를 구분할 수 있다",
      "포인터로 문자열을 순회할 수 있다",
      "댕글링 포인터가 왜 위험한지 설명할 수 있다",
    ],
    extraSlides: [
      {
        title: "포인터 선언 읽는 법",
        bullets: [
          "int *p; 는 'p는 int를 가리키는 포인터'",
          "*는 선언에서는 '포인터'라는 표시예요",
          "int* p와 int *p는 같은 뜻이에요",
          "int *p, q; 에서 q는 그냥 int예요. 주의!",
        ],
        code: {
          title: "declare_ptr.c",
          code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    printf("x = %d, *p = %d\\n", x, *p);
    return 0;
}`,
        },
      },
      {
        title: "주소 출력하기: %p",
        bullets: [
          "%p 서식으로 주소를 16진수로 찍어요",
          "주소는 실행할 때마다 달라질 수 있어요",
          "(void *)로 변환해 넘기는 것이 표준이에요",
          "이웃 변수 주소 차이는 자료형 크기와 같아요",
        ],
        code: {
          title: "print_addr.c",
          code: `#include <stdio.h>

int main(void) {
    int a = 1, b = 2;
    printf("a 주소: %p\\n", (void *)&a);
    printf("b 주소: %p\\n", (void *)&b);
    return 0;
}`,
        },
      },
      {
        title: "const 포인터 두 형태",
        bullets: [
          "const int *p : 가리키는 값을 못 바꿔요",
          "int *const p : 포인터 자체를 못 바꿔요",
          "읽기 전용 매개변수에 const를 붙여요",
          "실수를 컴파일 단계에서 잡아 줘요",
        ],
        code: {
          title: "const_ptr.c",
          code: `#include <stdio.h>

void print_value(const int *p) {
    printf("값: %d\\n", *p);
}

int main(void) {
    int x = 7;
    print_value(&x);
    return 0;
}`,
        },
      },
      {
        title: "포인터와 문자열",
        bullets: [
          "char *s = \"씨씨\"; 는 문자열 주소를 가리켜요",
          "포인터를 이동하며 한 글자씩 읽을 수 있어요",
          "문자열 리터럴은 수정하면 안 돼요",
          "수정하려면 char 배열에 복사해 두세요",
        ],
        code: {
          title: "ptr_string.c",
          code: `#include <stdio.h>

int main(void) {
    const char *s = "Cici";
    while (*s != '\\0') {
        printf("%c ", *s);
        s++;
    }
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "포인터로 배열 순회",
        bullets: [
          "p++ 하면 다음 칸으로 이동해요",
          "이동 단위는 자료형 크기만큼이에요",
          "끝 주소와 비교해 종료를 판단해요",
          "인덱스 방식과 결과는 같아요",
        ],
        code: {
          title: "ptr_walk.c",
          code: `#include <stdio.h>

int main(void) {
    int a[] = {10, 20, 30, 40};
    int *p = a;
    int *end = a + 4;
    while (p < end) {
        printf("%d ", *p);
        p++;
    }
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "여러 결과를 돌려주는 함수",
        bullets: [
          "반환값은 하나뿐이지만 포인터로는 여럿 가능해요",
          "결과를 담을 변수의 주소를 넘겨요",
          "함수가 역참조해 값을 채워 넣어요",
          "scanf가 바로 이 패턴이에요",
        ],
        code: {
          title: "multi_out.c",
          code: `#include <stdio.h>

void min_max(int a, int b, int *min, int *max) {
    *min = a < b ? a : b;
    *max = a > b ? a : b;
}

int main(void) {
    int lo, hi;
    min_max(17, 42, &lo, &hi);
    printf("작은 값 %d, 큰 값 %d\\n", lo, hi);
    return 0;
}`,
        },
      },
      {
        title: "포인터 뺄셈과 거리",
        bullets: [
          "같은 배열의 포인터끼리 빼면 칸 수 차이가 나와요",
          "문자열 길이 계산에 활용돼요",
          "다른 배열끼리의 뺄셈은 의미가 없어요",
          "결과 타입은 ptrdiff_t예요",
        ],
        code: {
          title: "ptr_diff.c",
          code: `#include <stdio.h>

int main(void) {
    int a[] = {5, 10, 15, 20, 25};
    int *p = &a[1];
    int *q = &a[4];
    printf("거리: %td칸\\n", q - p);
    return 0;
}`,
        },
      },
      {
        title: "이중 포인터 활용",
        bullets: [
          "포인터의 주소를 담는 포인터예요",
          "함수가 포인터 자체를 바꿔야 할 때 써요",
          "문자열 배열 argv가 대표 예예요",
          "**p로 두 번 역참조해 값에 닿아요",
        ],
        code: {
          title: "double_ptr.c",
          code: `#include <stdio.h>

int main(void) {
    int x = 99;
    int *p = &x;
    int **pp = &p;
    printf("x=%d, *p=%d, **pp=%d\\n", x, *p, **pp);
    return 0;
}`,
        },
      },
      {
        title: "댕글링 포인터의 위험",
        bullets: [
          "사라진 변수를 가리키는 포인터예요",
          "역참조하면 정의되지 않은 동작이 돼요",
          "함수 지역 변수의 주소를 반환하면 생겨요",
          "free한 메모리도 같은 위험이 있어요",
        ],
        diagram: "pointer",
      },
    ],
    lecture: [
      {
        heading: "포인터에 자료형이 필요한 이유",
        body: [
          "주소는 숫자일 뿐인데 왜 int *, double *처럼 자료형을 구분할까요? 역참조할 때 몇 바이트를 어떤 방식으로 읽을지 알아야 하고, p++로 이동할 때 한 칸의 크기를 알아야 하기 때문이에요. int 포인터는 4바이트씩, double 포인터는 8바이트씩 움직여요.",
          "그래서 서로 다른 자료형 포인터끼리 대입하면 경고가 떠요. 주소 숫자만 보면 같아도 해석 방식이 다르거든요. void *는 자료형이 정해지지 않은 범용 포인터로, malloc의 반환값처럼 어떤 자료형으로든 바꿔 쓸 수 있는 자리에 등장해요.",
        ],
        diagram: "pointer",
      },
      {
        heading: "문자열 리터럴과 char 배열의 차이",
        body: [
          "char *s = \"hello\"; 에서 s는 읽기 전용 영역에 놓인 문자열 리터럴을 가리켜요. s[0] = 'H'처럼 수정하려 하면 프로그램이 죽을 수 있어요. 반면 char s[] = \"hello\"; 는 배열에 글자를 복사해 둔 것이라 자유롭게 수정할 수 있어요.",
          "이 차이 때문에 수정하지 않을 문자열 포인터에는 const char *를 쓰는 것이 현대 C의 관례예요. 컴파일러가 수정을 막아 주어 실수를 일찍 잡을 수 있거든요. 문자열을 다루는 함수 매개변수에도 const를 붙이는 습관을 들이세요.",
        ],
        code: {
          title: "수정 가능한 문자열",
          code: `#include <stdio.h>

int main(void) {
    char s[] = "hello";
    s[0] = 'H';
    printf("%s\\n", s);
    const char *t = "world";
    printf("%s\\n", t);
    return 0;
}`,
        },
      },
      {
        heading: "포인터 안전 체크리스트",
        body: [
          "포인터를 쓰기 전에는 네 가지를 확인하세요. 초기화했는가, NULL이 아닌가, 가리키는 대상이 아직 살아 있는가, 배열 범위 안인가. 이 네 가지가 포인터 버그의 대부분을 막아 줘요. 특히 함수 매개변수로 받은 포인터는 NULL 검사를 먼저 하는 것이 관례예요.",
          "포인터 버그는 오류가 난 자리와 원인이 멀리 떨어져 있어 찾기 어려워요. 그래서 포인터를 다루는 코드는 짧게 유지하고, 주소와 값을 printf로 찍어 확인하는 습관이 중요해요. 다음 챕터의 동적 메모리에서 이 체크리스트가 다시 등장해요.",
        ],
        code: {
          title: "NULL 검사 패턴",
          code: `#include <stdio.h>

void print_if_valid(const int *p) {
    if (p == NULL) {
        printf("값이 없어요\\n");
        return;
    }
    printf("값: %d\\n", *p);
}

int main(void) {
    int x = 5;
    print_if_valid(&x);
    print_if_valid(NULL);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "문자열 리터럴 수정",
        desc: "char *s = \"hi\"; s[0] = 'H'; 는 정의되지 않은 동작이에요.",
        fix: "수정하려면 char 배열에 복사해 두세요",
      },
      {
        title: "자료형 다른 포인터 대입",
        desc: "int *에 double 변수의 주소를 넣으면 해석이 어긋나요.",
        fix: "포인터 자료형과 대상 자료형을 맞추세요",
      },
      {
        title: "범위 밖 포인터 이동",
        desc: "배열 끝을 넘어 이동·역참조하면 남의 메모리를 건드려요.",
        fix: "끝 주소와 비교하며 순회하세요",
      },
    ],
    extraCici: [
      "포인터 선언에서 int *p, q; 의 q가 포인터가 아니라는 함정, 꼭 기억해. 별표는 변수마다 붙여야 해. 그래서 한 줄에 포인터 하나씩 선언하는 습관이 안전해.",
      "const int *p와 int *const p는 별표 위치로 구분해. const가 별표 왼쪽이면 값이 고정, 오른쪽이면 포인터가 고정. 처음엔 헷갈리지만 읽는 연습을 하면 금방 익숙해져.",
      "문자열을 포인터로 순회하는 while (*s) 패턴은 C 프로그래머의 관용구야. 널 문자에서 멈추는 원리를 이해하면 strlen 같은 함수도 직접 만들 수 있어.",
      "댕글링 포인터는 '이사 간 집 주소'와 같아. 주소는 있는데 그 집에 누가 사는지 보장할 수 없지. 대상의 수명을 항상 의식하는 게 포인터의 핵심이야.",
      "이중 포인터가 어렵게 느껴지면 그림을 그려 봐. 상자에서 상자로 화살표가 이어지는 그림 한 장이 백 줄 설명보다 나아.",
    ],
    extraSummary: [
      "포인터 선언의 *는 변수마다 붙인다",
      "const 위치에 따라 값 고정과 포인터 고정이 갈린다",
      "문자열 리터럴은 수정할 수 없고 const로 받는다",
      "포인터 이동 단위는 자료형 크기다",
      "초기화·NULL·수명·범위 네 가지를 검사한다",
    ],
    exercises: [
      {
        id: "ex2-deref",
        level: "기초",
        title: "포인터로 값 바꾸기",
        task: "변수 x에 10을 저장하고, 포인터 p로 x를 가리킨 뒤 *p에 25를 대입해 x를 출력하세요.\n\nx = 25",
        starter: `#include <stdio.h>

int main(void) {
    int x = 10;
    // int *p = &x; 후 *p로 값을 바꾸세요

    return 0;
}`,
        stdin: "",
        expected: "x = 25",
        hint: "*p = 25; 라고 쓰면 p가 가리키는 x의 값이 바뀌어요.",
        solution: `#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = 25;
    printf("x = %d\\n", x);
    return 0;
}`,
      },
      {
        id: "ex2-ptrwalk",
        level: "기본",
        title: "포인터로 배열 합",
        task: "배열 {4, 8, 15, 16, 23, 42}를 포인터 이동으로 순회해 합을 출력하세요. 인덱스 []는 쓰지 마세요.\n\n합: 108",
        starter: `#include <stdio.h>

int main(void) {
    int a[] = {4, 8, 15, 16, 23, 42};
    // int *p = a; 부터 시작해 p++로 이동하세요

    return 0;
}`,
        stdin: "",
        expected: "합: 108",
        hint: "for (int *p = a; p < a + 6; p++) sum += *p; 패턴이에요.",
        solution: `#include <stdio.h>

int main(void) {
    int a[] = {4, 8, 15, 16, 23, 42};
    int sum = 0;
    for (int *p = a; p < a + 6; p++) sum += *p;
    printf("합: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "ex2-strlenptr",
        level: "기본",
        title: "포인터로 문자열 길이",
        task: "포인터 순회로 문자열 \"pointer\"의 길이를 세어 출력하세요. strlen은 쓰지 마세요.\n\n길이: 7",
        starter: `#include <stdio.h>

int main(void) {
    const char *s = "pointer";
    // *s가 '\\0'이 아닐 때까지 세어 보세요

    return 0;
}`,
        stdin: "",
        expected: "길이: 7",
        hint: "const char *p = s; while (*p) { len++; p++; } 패턴이에요.",
        solution: `#include <stdio.h>

int main(void) {
    const char *s = "pointer";
    const char *p = s;
    int len = 0;
    while (*p != '\\0') {
        len++;
        p++;
    }
    printf("길이: %d\\n", len);
    return 0;
}`,
      },
      {
        id: "ex2-minmax",
        level: "응용",
        title: "최솟값과 최댓값 동시에",
        task: "배열과 개수를 받아 최솟값과 최댓값을 포인터 매개변수로 돌려주는 min_max 함수를 만들고, {7, 2, 9, 4}의 결과를 출력하세요.\n\n최솟값: 2, 최댓값: 9",
        starter: `#include <stdio.h>

// void min_max(int a[], int n, int *min, int *max) 정의

int main(void) {
    int a[] = {7, 2, 9, 4};
    int lo, hi;
    min_max(a, 4, &lo, &hi);
    printf("최솟값: %d, 최댓값: %d\\n", lo, hi);
    return 0;
}`,
        stdin: "",
        expected: "최솟값: 2, 최댓값: 9",
        hint: "*min = a[0]; *max = a[0]; 으로 시작해 순회하며 갱신해요.",
        solution: `#include <stdio.h>

void min_max(int a[], int n, int *min, int *max) {
    *min = a[0];
    *max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *min) *min = a[i];
        if (a[i] > *max) *max = a[i];
    }
}

int main(void) {
    int a[] = {7, 2, 9, 4};
    int lo, hi;
    min_max(a, 4, &lo, &hi);
    printf("최솟값: %d, 최댓값: %d\\n", lo, hi);
    return 0;
}`,
      },
      {
        id: "ex2-reverseptr",
        level: "도전",
        title: "두 포인터로 배열 뒤집기",
        task: "배열 {1, 2, 3, 4, 5}를 양쪽 끝 포인터 두 개로 뒤집어 출력하세요.\n\n5 4 3 2 1",
        starter: `#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    // int *left = a, *right = a + 4; 로 시작하세요

    return 0;
}`,
        stdin: "",
        expected: "5 4 3 2 1",
        hint: "left < right인 동안 *left와 *right를 교환하고 left++, right-- 해요.",
        solution: `#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5};
    int *left = a;
    int *right = a + 4;
    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
    for (int i = 0; i < 5; i++) {
        printf("%d", a[i]);
        if (i < 4) printf(" ");
    }
    printf("\\n");
    return 0;
}`,
      },
    ],
  },
  ch10: {
    extraGoals: [
      "지정 초기화자로 멤버를 골라 초기화할 수 있다",
      "구조체를 반환하는 함수를 만들 수 있다",
      "enum으로 이름 있는 상수 집합을 만들 수 있다",
      "자기참조 구조체가 연결 리스트로 이어짐을 안다",
    ],
    extraSlides: [
      {
        title: "지정 초기화자",
        bullets: [
          ".멤버 = 값 형태로 골라서 초기화해요",
          "순서를 바꿔 써도 돼요",
          "적지 않은 멤버는 0으로 채워져요",
          "멤버가 많을 때 실수를 줄여 줘요",
        ],
        code: {
          title: "designated.c",
          code: `#include <stdio.h>

struct Student {
    char name[20];
    int score;
    int age;
};

int main(void) {
    struct Student s = {.score = 95, .name = "씨씨", .age = 3};
    printf("%s %d점 %d살\\n", s.name, s.score, s.age);
    return 0;
}`,
        },
      },
      {
        title: "구조체 배열 정렬 맛보기",
        bullets: [
          "멤버 값을 기준으로 구조체끼리 교환해요",
          "교환은 구조체 통째로 복사 대입해요",
          "점수순 정렬 같은 실전 패턴이에요",
          "비교 기준을 바꾸면 이름순도 가능해요",
        ],
        code: {
          title: "sort_struct.c",
          code: `#include <stdio.h>
#include <string.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[3] = {{"민수", 70}, {"씨씨", 95}, {"영희", 85}};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2 - i; j++)
            if (a[j].score < a[j + 1].score) {
                struct Student tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
            }
    for (int i = 0; i < 3; i++)
        printf("%s %d\\n", a[i].name, a[i].score);
    return 0;
}`,
        },
      },
      {
        title: "구조체를 반환하는 함수",
        bullets: [
          "함수가 구조체 값을 통째로 돌려줄 수 있어요",
          "여러 결과를 묶어 반환하는 방법이에요",
          "복사가 일어나므로 큰 구조체는 포인터가 나아요",
          "점의 중점 계산 같은 예가 대표적이에요",
        ],
        code: {
          title: "return_struct.c",
          code: `#include <stdio.h>

struct Point { double x, y; };

struct Point midpoint(struct Point a, struct Point b) {
    struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main(void) {
    struct Point p = {0, 0}, q = {4, 6};
    struct Point m = midpoint(p, q);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`,
        },
      },
      {
        title: "enum: 이름 있는 상수",
        bullets: [
          "enum은 정수 상수에 이름을 붙인 집합이에요",
          "요일, 상태, 방향 같은 값에 어울려요",
          "기본값은 0부터 차례로 매겨져요",
          "switch와 함께 쓰면 코드가 읽혀요",
        ],
        code: {
          title: "enum.c",
          code: `#include <stdio.h>

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN };

int main(void) {
    enum Day today = WED;
    printf("오늘은 %d번째 요일\\n", today + 1);
    if (today == SAT || today == SUN) printf("주말\\n");
    else printf("평일\\n");
    return 0;
}`,
        },
      },
      {
        title: "공용체 union 맛보기",
        bullets: [
          "멤버들이 같은 메모리를 나눠 써요",
          "크기는 가장 큰 멤버 크기와 같아요",
          "한 번에 한 멤버만 유효해요",
          "메모리 절약과 비트 해석에 쓰여요",
        ],
        code: {
          title: "union.c",
          code: `#include <stdio.h>

union Value {
    int i;
    double d;
};

int main(void) {
    union Value v;
    v.i = 42;
    printf("정수: %d, 크기: %zu\\n", v.i, sizeof(v));
    return 0;
}`,
        },
      },
      {
        title: "구조체 패딩 심화",
        bullets: [
          "멤버 정렬을 위해 빈 공간이 끼어들어요",
          "멤버 순서에 따라 전체 크기가 달라져요",
          "큰 멤버부터 배치하면 패딩이 줄어요",
          "sizeof로 실제 크기를 확인하세요",
        ],
        code: {
          title: "padding.c",
          code: `#include <stdio.h>

struct A { char c; int i; };
struct B { int i; char c; char d; };

int main(void) {
    printf("A: %zu, B: %zu\\n", sizeof(struct A), sizeof(struct B));
    return 0;
}`,
        },
      },
      {
        title: "자기참조 구조체 예고",
        bullets: [
          "구조체 안에 같은 구조체의 포인터를 담아요",
          "노드끼리 줄줄이 연결하면 연결 리스트예요",
          "크기가 변하는 데이터 구조의 출발점이에요",
          "동적 메모리 챕터와 합쳐져 완성돼요",
        ],
        code: {
          title: "node.c",
          code: `#include <stdio.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node third = {3, NULL};
    struct Node second = {2, &third};
    struct Node first = {1, &second};
    for (struct Node *p = &first; p != NULL; p = p->next)
        printf("%d ", p->value);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "구조체와 함수: 포인터 전달",
        bullets: [
          "큰 구조체는 주소로 넘겨 복사를 피하세요",
          "읽기만 하면 const 포인터로 받아요",
          "멤버 접근은 -> 연산자를 써요",
          "수정 의도가 코드에 드러나요",
        ],
        code: {
          title: "struct_ptr_param.c",
          code: `#include <stdio.h>

struct Student { char name[20]; int score; };

void print_student(const struct Student *s) {
    printf("%s: %d점\\n", s->name, s->score);
}

int main(void) {
    struct Student s = {"씨씨", 100};
    print_student(&s);
    return 0;
}`,
        },
      },
      {
        title: "데이터 모델링 연습",
        bullets: [
          "현실의 대상을 멤버로 쪼개는 것이 설계예요",
          "책: 제목, 저자, 가격, 재고",
          "주문: 상품, 수량, 날짜, 상태(enum)",
          "멤버 선택이 프로그램 구조를 결정해요",
        ],
        diagram: "struct",
      },
    ],
    lecture: [
      {
        heading: "데이터 모델링 심화",
        body: [
          "구조체 설계는 프로그램이 다룰 대상을 정확히 정의하는 일이에요. 어떤 속성이 필요한지, 각 속성의 자료형은 무엇인지, 어떤 값이 유효한지를 정하는 것이죠. 상태처럼 정해진 값만 갖는 속성은 enum으로, 날짜처럼 묶이는 속성은 중첩 구조체로 표현하면 코드가 스스로를 설명해요.",
          "구조체 배열은 표 데이터를 다루는 기본 단위예요. 정렬, 검색, 집계가 모두 구조체 배열 위에서 일어나고, 파일 챕터에서는 이 구조체를 통째로 저장하고 불러오는 방법까지 이어져요. 작은 데이터베이스를 만드는 감각으로 접근해 보세요.",
        ],
        diagram: "struct",
      },
      {
        heading: "enum과 typedef로 이름 짓기",
        body: [
          "enum은 매직 넘버를 이름으로 바꿔 줘요. status == 2보다 status == SHIPPED가 훨씬 읽기 쉽고, 잘못된 값을 넣는 실수도 줄어요. typedef와 함께 쓰면 enum Day 대신 Day라고 짧게 쓸 수 있어요.",
          "typedef는 새 자료형을 만드는 것이 아니라 기존 자료형에 별명을 붙이는 것이에요. 구조체, enum, 함수 포인터처럼 길게 쓰이는 타입에 별명을 붙이면 코드가 간결해져요. 다만 별명이 너무 많으면 오히려 헷갈리니, 도메인 개념에만 붙이는 것이 좋아요.",
        ],
        code: {
          title: "typedef enum",
          code: `#include <stdio.h>

typedef enum { READY, RUNNING, DONE } Status;

int main(void) {
    Status s = RUNNING;
    switch (s) {
        case READY: printf("준비 중\\n"); break;
        case RUNNING: printf("실행 중\\n"); break;
        case DONE: printf("완료\\n"); break;
    }
    return 0;
}`,
        },
      },
      {
        heading: "연결 리스트로 가는 길",
        body: [
          "자기참조 구조체는 데이터 구조의 문을 열어요. 각 노드가 다음 노드의 주소를 들고 있으면, 배열과 달리 중간 삽입·삭제가 쉬운 연결 리스트가 돼요. 대신 인덱스로 바로 접근할 수 없어 처음부터 따라가야 해요. 자료구조마다 장단점이 있다는 첫 교훈이죠.",
          "지금은 스택에 만든 노드를 연결해 봤지만, 실전에서는 동적 메모리로 노드를 만들어 붙여요. 다음다음 챕터의 malloc과 합쳐지면 크기가 자유롭게 변하는 자료구조를 완성할 수 있어요.",
        ],
        code: {
          title: "리스트 순회와 합",
          code: `#include <stdio.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node c = {30, NULL};
    struct Node b = {20, &c};
    struct Node a = {10, &b};
    int sum = 0;
    for (struct Node *p = &a; p != NULL; p = p->next)
        sum += p->value;
    printf("합: %d\\n", sum);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "구조체끼리 == 비교",
        desc: "구조체는 ==로 비교할 수 없어요. 멤버별로 비교해야 해요.",
        fix: "필요한 멤버를 하나씩 비교하세요",
      },
      {
        title: "얕은 복사 주의",
        desc: "포인터 멤버가 있는 구조체를 복사하면 같은 대상을 공유해요.",
        fix: "포인터 멤버는 복사 정책을 정해 두세요",
      },
      {
        title: "패딩 크기 착각",
        desc: "구조체 크기는 멤버 크기 합보다 클 수 있어요.",
        fix: "크기는 sizeof로 확인하세요",
      },
    ],
    extraCici: [
      "지정 초기화자는 멤버가 많은 구조체에서 진가를 발휘해. .score = 95처럼 이름이 붙어 있으면 순서 실수가 사라지거든.",
      "enum은 숫자 대신 이름을 쓰는 습관의 시작이야. 요일, 상태, 방향처럼 정해진 값 집합이 보이면 enum을 떠올려 봐.",
      "구조체 정렬에서 교환이 통째 복사 대입으로 되는 것, 봤지? 배열은 안 되지만 구조체는 돼. 이 차이가 구조체의 매력이야.",
      "연결 리스트 예고편 어땠어? 포인터와 구조체가 만나면 자료구조라는 새로운 세계가 열려. 동적 메모리 챕터에서 완성해 보자.",
      "패딩 때문에 구조체 크기가 예상과 다를 수 있어. 파일에 구조체를 그대로 저장할 때 이 점이 중요해지니, 파일 챕터에서 다시 짚어 줄게.",
    ],
    extraSummary: [
      "지정 초기화자로 멤버를 골라 초기화한다",
      "구조체는 반환·대입·교환이 통째로 가능하다",
      "enum은 정해진 값 집합에 이름을 붙인다",
      "패딩 때문에 구조체 크기는 합보다 클 수 있다",
      "자기참조 구조체가 연결 리스트로 이어진다",
    ],
    exercises: [
      {
        id: "ex2-pointdist",
        level: "기초",
        title: "점 구조체와 거리",
        task: "struct Point { double x, y; } 로 점 (0,0)과 (3,4)를 만들고 두 점 사이 거리를 소수점 첫째 자리까지 출력하세요. sqrt를 사용하세요.\n\n거리: 5.0",
        starter: `#include <stdio.h>
#include <math.h>

struct Point { double x, y; };

int main(void) {
    // 두 점을 만들고 sqrt((dx*dx)+(dy*dy))를 구하세요

    return 0;
}`,
        stdin: "",
        expected: "거리: 5.0",
        hint: "dx = 3, dy = 4이므로 sqrt(9 + 16) = 5예요.",
        solution: `#include <stdio.h>
#include <math.h>

struct Point { double x, y; };

int main(void) {
    struct Point a = {0, 0};
    struct Point b = {3, 4};
    double dx = b.x - a.x;
    double dy = b.y - a.y;
    printf("거리: %.1f\\n", sqrt(dx * dx + dy * dy));
    return 0;
}`,
      },
      {
        id: "ex2-studentavg",
        level: "기본",
        title: "학생 배열 평균",
        task: "구조체 배열에 학생 3명(민수 80, 씨씨 100, 영희 90)의 점수를 담고 평균을 소수점 첫째 자리까지 출력하세요.\n\n평균: 90.0",
        starter: `#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    // 구조체 배열을 만들고 점수 합을 구하세요

    return 0;
}`,
        stdin: "",
        expected: "평균: 90.0",
        hint: "순회하며 a[i].score를 누적한 뒤 3.0으로 나눠요.",
        solution: `#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[3] = {{"민수", 80}, {"씨씨", 100}, {"영희", 90}};
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += a[i].score;
    printf("평균: %.1f\\n", sum / 3.0);
    return 0;
}`,
      },
      {
        id: "ex2-enumday",
        level: "기본",
        title: "enum으로 요일 판정",
        task: "enum Day { MON, TUE, WED, THU, FRI, SAT, SUN } 을 정의하고 today가 SAT일 때 \"주말\"을 출력하세요.\n\n주말",
        starter: `#include <stdio.h>

// enum Day를 정의하세요

int main(void) {
    // today 변수를 SAT로 두고 판정하세요

    return 0;
}`,
        stdin: "",
        expected: "주말",
        hint: "today == SAT || today == SUN이면 주말이에요.",
        solution: `#include <stdio.h>

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN };

int main(void) {
    enum Day today = SAT;
    if (today == SAT || today == SUN) printf("주말\\n");
    else printf("평일\\n");
    return 0;
}`,
      },
      {
        id: "ex2-midpoint",
        level: "응용",
        title: "중점 반환 함수",
        task: "두 점을 받아 중점을 구조체로 반환하는 midpoint 함수를 만들고, (2, 4)와 (6, 8)의 중점을 출력하세요.\n\n중점: (4.0, 6.0)",
        starter: `#include <stdio.h>

struct Point { double x, y; };

// midpoint 함수를 정의하세요

int main(void) {
    struct Point a = {2, 4}, b = {6, 8};
    struct Point m = midpoint(a, b);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`,
        stdin: "",
        expected: "중점: (4.0, 6.0)",
        hint: "struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2}; return m; 이에요.",
        solution: `#include <stdio.h>

struct Point { double x, y; };

struct Point midpoint(struct Point a, struct Point b) {
    struct Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main(void) {
    struct Point a = {2, 4}, b = {6, 8};
    struct Point m = midpoint(a, b);
    printf("중점: (%.1f, %.1f)\\n", m.x, m.y);
    return 0;
}`,
      },
      {
        id: "ex2-topstudent",
        level: "도전",
        title: "최고 점수 학생 찾기",
        task: "학생 4명(민수 78, 씨씨 100, 영희 92, 철수 85) 중 가장 높은 점수의 학생 이름과 점수를 출력하세요.\n\n최고: 씨씨 100점",
        starter: `#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    // 가장 높은 점수의 인덱스를 기록하며 순회하세요

    return 0;
}`,
        stdin: "",
        expected: "최고: 씨씨 100점",
        hint: "int best = 0; 으로 시작해 a[i].score > a[best].score이면 best = i; 로 갱신해요.",
        solution: `#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student a[4] = {
        {"민수", 78}, {"씨씨", 100}, {"영희", 92}, {"철수", 85}
    };
    int best = 0;
    for (int i = 1; i < 4; i++)
        if (a[i].score > a[best].score) best = i;
    printf("최고: %s %d점\\n", a[best].name, a[best].score);
    return 0;
}`,
      },
    ],
  },
};
