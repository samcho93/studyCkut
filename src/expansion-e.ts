// 확장 콘텐츠 E: 9~10챕터
import type { ChapterExpansion } from "./course";

export const EXPANSION_E: Record<string, ChapterExpansion> = {
  ch09: {
    extraGoals: [
      "포인터 연산 p + i가 자료형 크기만큼 이동함을 설명한다",
      "초기화하지 않은 포인터와 NULL 역참조의 위험을 안다",
    ],
    extraSlides: [
      {
        title: "포인터 연산: 칸 단위 이동",
        bullets: [
          "int 포인터에 1을 더하면 주소가 4바이트 이동해요",
          "자료형 크기만큼 자동으로 건너뛰어요",
          "arr[i]와 *(arr + i)는 완전히 같은 표현이에요",
          "배열 끝을 넘어가면 위험한 영역이에요",
        ],
        code: {
          title: "인덱스와 포인터",
          code: `#include <stdio.h>

int main(void) {
    int arr[4] = {10, 20, 30, 40};
    printf("arr[2] = %d\\n", arr[2]);
    printf("*(arr + 2) = %d\\n", *(arr + 2));
    int *p = arr;
    p++;
    printf("p++ 뒤 *p = %d\\n", *p);
    return 0;
}`,
        },
      },
      {
        title: "이중 포인터 맛보기",
        bullets: [
          "포인터 변수의 주소도 포인터로 가리킬 수 있어요",
          "int **pp는 'int 포인터를 가리키는 포인터'",
          "함수 안에서 포인터 자체를 바꿀 때 필요해요",
          "문자열 배열(char *names[])과도 연결돼요",
        ],
        code: {
          title: "이중 포인터",
          code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    int **pp = &p;
    printf("x = %d, *p = %d, **pp = %d\\n", x, *p, **pp);
    return 0;
}`,
        },
        cici: "지도를 가리키는 지도야. 별이 두 개면 두 번 찾아가야 원본이 나와!",
      },
      {
        title: "포인터 안전 수칙 총정리",
        bullets: [
          "선언만 한 포인터에는 쓰레기 주소가 들어 있어요",
          "NULL로 초기화하고, 쓰기 전에 검사하세요",
          "사라진 지역 변수의 주소를 반환하면 안 돼요",
          "역참조 전에 '이 주소가 유효한가'를 생각하세요",
        ],
        code: {
          title: "NULL 검사 패턴",
          code: `#include <stdio.h>

int main(void) {
    int *p = NULL;
    if (p != NULL) {
        printf("%d\\n", *p);
    } else {
        printf("아직 가리키는 곳이 없어요\\n");
    }
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "주소는 메모리의 번지",
        body: [
          "변수를 선언하면 메모리 어딘가에 칸이 확보되고, 그 칸에는 주소라는 번지가 있어요. & 연산자는 변수의 주소를, * 연산자는 주소에 저장된 값을 꺼내요. 포인터 변수는 이 주소를 저장하는 전용 상자예요. int *p = &age; 라고 쓰면 p에는 age의 번지가 들어가고, *p는 age 그 자체와 같아져요.",
          "포인터에도 자료형이 붙는 이유는 찾아가서 몇 바이트를 어떻게 읽을지 알아야 하기 때문이에요. int 포인터는 4바이트를 정수로, double 포인터는 8바이트를 실수로 읽어요. 포인터 연산에서 이동 폭이 자료형 크기를 따르는 것도 같은 이유예요.",
        ],
        diagram: "pointer",
        image: "map",
      },
      {
        heading: "함수가 원본을 바꾸는 법",
        body: [
          "값 복사 전달에서는 함수가 원본을 바꿀 수 없었죠. 주소를 건네면 이야기가 달라져요. swap(int *a, int *b)처럼 주소를 받으면 *a, *b로 원본 칸에 직접 써 넣을 수 있어요. scanf에 &를 붙이던 이유도 정확히 이것이에요.",
          "또 다른 활용은 결과를 여러 개 돌려주는 거예요. 반환값은 하나뿐이지만, 주소 매개변수를 쓰면 몫과 나머지처럼 두 결과를 한 번에 채워 줄 수 있어요. 도전 실습에서 직접 만들어 봐요.",
        ],
        code: {
          title: "두 결과 채워 주기",
          code: `#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫 %d, 나머지 %d\\n", q, r);
    return 0;
}`,
        },
      },
      {
        heading: "배열과 포인터의 관계",
        body: [
          "배열 이름은 식 안에서 첫 칸의 주소로 변환돼요. 그래서 int *p = arr; 이 가능하고, p[i]와 arr[i]가 같아져요. 함수 매개변수의 int arr[]도 실제로는 int *arr과 같아서, 함수 안에서는 sizeof로 길이를 알 수 없어요. 길이를 함께 넘기는 패턴이 그래서 필요해요.",
          "다만 배열과 포인터가 완전히 같은 것은 아니에요. 배열 이름 자체에 다른 주소를 대입할 수는 없고, sizeof(arr)은 전체 크기를 알려 줘요. '배열 이름은 주소처럼 동작하지만 포인터 변수는 아니다'로 정리해 두세요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "초기화하지 않은 포인터 역참조",
        desc: "int *p; *p = 10; 은 쓰레기 주소에 쓰는 위험한 코드예요. 프로그램이 죽을 수 있어요.",
        fix: "포인터는 NULL이나 유효한 주소로 초기화하세요",
      },
      {
        title: "*와 & 혼동",
        desc: "선언 int *p와 역참조 *p, 주소 &x의 역할을 섞으면 오류가 나요.",
        fix: "&는 주소 얻기, *는 주소로 찾아가기로 구분하세요",
      },
      {
        title: "지역 변수 주소 반환",
        desc: "함수 안 지역 변수의 주소를 반환하면, 함수가 끝난 뒤 사라진 칸을 가리켜요.",
        fix: "반환할 데이터는 호출한 쪽 공간이나 힙에 두세요",
      },
    ],
    extraCici: [
      "포인터가 어렵게 느껴지는 건 정상이에요. 그림을 그려 보세요. 상자 두 개를 그리고, 포인터 상자에서 원본 상자로 화살표를 긋는 거예요. *p를 볼 때마다 화살표를 따라가면 헷갈리지 않아요.",
      "주소 자체를 출력해 보고 싶다면 printf(\"%p\", (void *)&x)처럼 %p 서식을 써요. 실행할 때마다 주소가 달라질 수 있는데, 보안 때문에 운영체제가 배치 위치를 무작위로 바꾸기 때문이에요.",
    ],
    extraSummary: [
      "포인터 연산은 자료형 크기 단위로 이동한다",
      "arr[i]와 *(arr + i)는 같은 표현이다",
      "포인터는 NULL 초기화와 사용 전 검사가 안전 수칙이다",
    ],
    legacyLevel: "기본",
    legacyIndex: 1,
    legacySolution: `#include <stdio.h>

void doubleIt(int *p) {
    *p = *p * 2;
}

int main(void) {
    int value = 21;
    printf("원래 값: %d\\n", value);
    doubleIt(&value);
    printf("두 배 값: %d\\n", value);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "포인터로 값 읽기",
        task: "int x = 42의 주소를 포인터 p에 저장하고, *p로 값을 읽어 출력하세요.\n\n*p = 42",
        starter: `#include <stdio.h>

int main(void) {
    int x = 42;
    // int *p에 x의 주소를 저장하세요

    // *p를 출력하세요
    return 0;
}`,
        stdin: "",
        expected: "*p = 42",
        hint: "int *p = &x; 로 선언하고 printf(\"*p = %d\\n\", *p); 로 출력하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    printf("*p = %d\\n", *p);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "포인터로 배열 합 구하기",
        task: "배열 {5, 10, 15, 20}의 합을 *(arr + i) 표현으로 구해 출력하세요.\n\n합계: 50",
        starter: `#include <stdio.h>

int main(void) {
    int arr[4] = {5, 10, 15, 20};
    int sum = 0;
    // *(arr + i)로 각 원소를 더하세요

    printf("합계: %d\\n", sum);
    return 0;
}`,
        stdin: "",
        expected: "합계: 50",
        hint: "for (int i = 0; i < 4; i++) sum += *(arr + i); 로 누적하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int arr[4] = {5, 10, 15, 20};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += *(arr + i);
    }
    printf("합계: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "swap 함수 완성",
        task: "두 변수의 값을 교환하는 함수 swap(int *a, int *b)를 완성하고, a = 3, b = 9를 교환해 출력하세요.\n\na = 9, b = 3",
        starter: `#include <stdio.h>

void swap(int *a, int *b) {
    // 임시 변수로 *a와 *b를 교환하세요

}

int main(void) {
    int a = 3, b = 9;
    swap(&a, &b);
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
        stdin: "",
        expected: "a = 9, b = 3",
        hint: "int temp = *a; *a = *b; *b = temp; 순서로 교환하세요.",
        solution: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int a = 3, b = 9;
    swap(&a, &b);
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "몫과 나머지 동시에 구하기",
        task: "divide(17, 5, &q, &r)처럼 주소 매개변수로 몫과 나머지를 채워 주는 함수를 완성하고 결과를 출력하세요.\n\n몫: 3, 나머지: 2",
        starter: `#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    // *q에 몫, *r에 나머지를 저장하세요

}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫: %d, 나머지: %d\\n", q, r);
    return 0;
}`,
        stdin: "",
        expected: "몫: 3, 나머지: 2",
        hint: "*q = a / b; *r = a % b; 두 줄이면 돼요.",
        solution: `#include <stdio.h>

void divide(int a, int b, int *q, int *r) {
    *q = a / b;
    *r = a % b;
}

int main(void) {
    int q, r;
    divide(17, 5, &q, &r);
    printf("몫: %d, 나머지: %d\\n", q, r);
    return 0;
}`,
      },
    ],
  },

  ch10: {
    extraGoals: [
      "typedef로 구조체 타입 이름을 줄여 쓸 수 있다",
      "구조체 대입 복사와 중첩 구조체를 활용할 수 있다",
    ],
    extraSlides: [
      {
        title: "typedef로 이름 줄이기",
        bullets: [
          "typedef struct { ... } Student; 로 별명을 붙여요",
          "struct Student 대신 Student만 쓰면 돼요",
          "표준 라이브러리의 size_t도 typedef예요",
          "긴 타입 이름을 짧게 만드는 도구예요",
        ],
        code: {
          title: "typedef 사용",
          code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student s;
    strcpy(s.name, "씨씨");
    s.score = 95;
    printf("%s: %d점\\n", s.name, s.score);
    return 0;
}`,
        },
      },
      {
        title: "구조체 복사 대입",
        bullets: [
          "Student b = a; 로 전체 멤버가 한 번에 복사돼요",
          "배열과 달리 구조체는 대입이 가능해요",
          "함수에 값으로 넘기면 복사본이 전달돼요",
          "큰 구조체는 포인터로 넘기는 편이 효율적이에요",
        ],
        code: {
          title: "구조체 복사",
          code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student a = {"민준", 88};
    Student b = a;
    b.score = 100;
    printf("a: %d점, b: %d점\\n", a.score, b.score);
    return 0;
}`,
        },
        cici: "복사본 b를 바꿔도 원본 a는 그대로야. 값 복사 전달, 기억나지?",
      },
      {
        title: "중첩 구조체",
        bullets: [
          "구조체 안에 다른 구조체를 멤버로 넣을 수 있어요",
          "s.birth.year처럼 점을 이어서 접근해요",
          "날짜, 좌표, 주소 같은 묶음을 재사용해요",
          "데이터 모델링의 기본 기법이에요",
        ],
        diagram: "struct",
        code: {
          title: "생일 품은 학생",
          code: `#include <stdio.h>

typedef struct {
    int year, month, day;
} Date;

typedef struct {
    char name[20];
    Date birth;
} Student;

int main(void) {
    Student s = {"씨씨", {2020, 5, 3}};
    printf("%s 생일: %d-%02d-%02d\\n",
           s.name, s.birth.year, s.birth.month, s.birth.day);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "구조체는 데이터 모델링의 시작",
        body: [
          "현실의 대상은 여러 속성을 함께 가져요. 학생은 이름, 학번, 점수를, 책은 제목, 저자, 가격을 가지죠. 구조체는 이 속성들을 하나의 타입으로 묶어, 관련 데이터가 흩어지지 않게 해 줘요. 변수 여러 개를 따로 관리할 때 생기는 순서 실수가 사라져요.",
          "구조체 배열과 반복문을 결합하면 명단, 상품 목록, 성적표 같은 데이터를 다룰 수 있어요. 여기에 정렬과 검색을 얹으면 작은 데이터베이스가 되고, 파일 입출력과 결합하면 저장까지 가능해져요. 종합 프로젝트의 뼈대가 바로 이 조합이에요.",
        ],
        image: "bento",
      },
      {
        heading: "멤버 접근: 점과 화살표",
        body: [
          "구조체 변수에서는 점(.)으로 멤버에 접근해요. s.score처럼요. 구조체 포인터에서는 화살표(->)를 써요. p->score는 (*p).score의 줄임말이에요. 함수에 구조체 주소를 넘겨 원본을 수정할 때 화살표가 등장해요.",
          "문자열 멤버는 char 배열이라 대입 연산자로 바꿀 수 없어요. s.name = \"씨씨\"; 는 오류이고, strcpy(s.name, \"씨씨\"); 를 써야 해요. 초기화할 때만 Student s = {\"씨씨\", 95}; 처럼 한 번에 넣을 수 있어요.",
        ],
        code: {
          title: "포인터로 멤버 수정",
          code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int score;
} Student;

void bonus(Student *s, int point) {
    s->score += point;
}

int main(void) {
    Student s = {"서연", 90};
    bonus(&s, 5);
    printf("%s: %d점\\n", s.name, s.score);
    return 0;
}`,
        },
      },
      {
        heading: "구조체 크기와 패딩",
        body: [
          "sizeof로 구조체 크기를 재 보면 멤버 합보다 클 수 있어요. CPU가 빠르게 읽도록 멤버 사이에 빈 공간(패딩)을 넣기 때문이에요. 예를 들어 char와 int를 섞으면 정렬 때문에 크기가 늘어날 수 있어요.",
          "지금 단계에서는 '구조체 크기는 멤버 합의 단순 합이 아닐 수 있다' 정도만 알아 두면 돼요. 파일에 구조체를 그대로 저장할 때 이 패딩이 문제가 될 수 있다는 점은 파일 챕터에서 이어져요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "문자열 멤버에 대입 시도",
        desc: "s.name = \"씨씨\"; 는 배열에 대입할 수 없어 오류예요.",
        fix: "strcpy(s.name, \"씨씨\"); 를 쓰세요",
      },
      {
        title: "포인터에 점 연산자",
        desc: "Student *p에서 p.score는 오류예요. 포인터는 화살표가 필요해요.",
        fix: "p->score로 접근하세요",
      },
      {
        title: "구조체 정의 뒤 세미콜론 누락",
        desc: "struct { ... } 뒤의 세미콜론을 빼먹으면 뒤쪽 코드에서 오류가 터져요.",
        fix: "닫는 중괄호 뒤에 ;를 찍으세요",
      },
    ],
    extraCici: [
      "구조체를 설계할 때는 '이 대상을 설명하는 데 꼭 필요한 속성이 무엇인가'를 먼저 적어 보세요. 상품이면 이름과 가격, 학생이면 이름과 점수처럼요. 속성이 정해지면 타입 정의는 금방이에요.",
      "가장 비싼 상품 찾기 실습은 최댓값 패턴의 구조체 버전이에요. 값만 기억하는 대신 '몇 번째인지'를 기억하면 이름까지 함께 출력할 수 있어요.",
    ],
    extraSummary: [
      "typedef로 구조체 타입에 짧은 별명을 붙인다",
      "구조체는 대입으로 전체 복사가 된다",
      "중첩 구조체로 날짜·좌표 같은 묶음을 재사용한다",
    ],
    legacyLevel: "기초",
    legacyIndex: 0,
    legacySolution: `#include <stdio.h>
#include <string.h>

typedef struct {
    char title[30];
    int price;
} Book;

int main(void) {
    Book b;
    strcpy(b.title, "C언어 입문");
    b.price = 25000;
    printf("제목: %s\\n", b.title);
    printf("가격: %d원\\n", b.price);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기본",
        title: "학생 평균 구하기",
        task: "이름(name), 국어(kor), 영어(eng) 멤버를 가진 Student 구조체로 씨씨의 점수 90, 80을 저장하고 평균을 출력하세요.\n\n씨씨 평균: 85.0",
        starter: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int kor;
    int eng;
} Student;

int main(void) {
    Student s = {"씨씨", 90, 80};
    // 평균을 구해 \"이름 평균: 값\" 형식으로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "씨씨 평균: 85.0",
        hint: "(s.kor + s.eng) / 2.0 으로 실수 평균을 구하세요.",
        solution: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[20];
    int kor;
    int eng;
} Student;

int main(void) {
    Student s = {"씨씨", 90, 80};
    double avg = (s.kor + s.eng) / 2.0;
    printf("%s 평균: %.1f\\n", s.name, avg);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "상품 가격 합계",
        task: "이름(name)과 가격(price)을 가진 Product 구조체 배열에 상품 3개(연필 1000원, 공책 2500원, 지우개 500원)를 담고 가격 합계를 출력하세요.\n\n총 가격: 4000원",
        starter: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"연필", 1000}, {"공책", 2500}, {"지우개", 500}};
    int sum = 0;
    // 반복문으로 가격을 누적하세요

    printf("총 가격: %d원\\n", sum);
    return 0;
}`,
        stdin: "",
        expected: "총 가격: 4000원",
        hint: "sum += items[i].price; 로 누적하세요.",
        solution: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"연필", 1000}, {"공책", 2500}, {"지우개", 500}};
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        sum += items[i].price;
    }
    printf("총 가격: %d원\\n", sum);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "가장 비싼 상품 찾기",
        task: "Product 배열 {마우스 30000원, 키보드 55000원, 모니터 180000원}에서 가장 비싼 상품의 이름을 출력하세요. 가장 비싼 상품의 인덱스를 기억하는 방식을 사용하세요.\n\n가장 비싼 상품: 모니터",
        starter: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"마우스", 30000}, {"키보드", 55000}, {"모니터", 180000}};
    int best = 0;
    // 더 비싼 상품을 찾으면 best를 그 인덱스로 바꾸세요

    printf("가장 비싼 상품: %s\\n", items[best].name);
    return 0;
}`,
        stdin: "",
        expected: "가장 비싼 상품: 모니터",
        hint: "if (items[i].price > items[best].price) best = i; 로 갱신하세요.",
        solution: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

int main(void) {
    Product items[3] = {{"마우스", 30000}, {"키보드", 55000}, {"모니터", 180000}};
    int best = 0;
    for (int i = 1; i < 3; i++) {
        if (items[i].price > items[best].price) best = i;
    }
    printf("가장 비싼 상품: %s\\n", items[best].name);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "포인터로 할인 적용",
        task: "Product 포인터와 할인율(%)을 받아 가격을 깎는 함수 applyDiscount를 완성하세요. 10000원 상품에 20% 할인을 적용해 출력합니다.\n\n할인 후 가격: 8000원",
        starter: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

void applyDiscount(Product *p, int percent) {
    // p->price를 percent만큼 깎으세요

}

int main(void) {
    Product item = {"헤드폰", 10000};
    applyDiscount(&item, 20);
    printf("할인 후 가격: %d원\\n", item.price);
    return 0;
}`,
        stdin: "",
        expected: "할인 후 가격: 8000원",
        hint: "p->price = p->price * (100 - percent) / 100; 으로 계산하세요.",
        solution: `#include <stdio.h>

typedef struct {
    char name[20];
    int price;
} Product;

void applyDiscount(Product *p, int percent) {
    p->price = p->price * (100 - percent) / 100;
}

int main(void) {
    Product item = {"헤드폰", 10000};
    applyDiscount(&item, 20);
    printf("할인 후 가격: %d원\\n", item.price);
    return 0;
}`,
      },
    ],
  },
};
