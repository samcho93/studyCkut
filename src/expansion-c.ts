// 확장 콘텐츠 C: 5~6챕터
import type { ChapterExpansion } from "./course";

export const EXPANSION_C: Record<string, ChapterExpansion> = {
  ch05: {
    extraGoals: [
      "중첩 if로 여러 조건을 단계별로 검사할 수 있다",
      "switch의 fallthrough를 의도적으로 활용할 수 있다",
    ],
    extraSlides: [
      {
        title: "중첩 if: 조건 안의 조건",
        bullets: [
          "if 블록 안에 또 if를 넣을 수 있어요",
          "바깥 조건을 통과한 경우에만 안쪽을 검사해요",
          "들여쓰기로 단계를 구분하면 읽기 쉬워요",
          "너무 깊어지면 &&로 합치는 것도 방법이에요",
        ],
        code: {
          title: "입장 검사",
          stdin: "20 1",
          code: `#include <stdio.h>

int main(void) {
    int age, ticket;
    scanf("%d %d", &age, &ticket);
    if (age >= 19) {
        if (ticket) {
            printf("입장하세요\\n");
        } else {
            printf("표가 필요해요\\n");
        }
    } else {
        printf("19세 이상만 입장할 수 있어요\\n");
    }
    return 0;
}`,
        },
      },
      {
        title: "switch의 fallthrough 활용",
        bullets: [
          "break가 없으면 다음 case로 흘러내려요(fallthrough)",
          "여러 case가 같은 처리를 할 때 묶어서 써요",
          "의도한 fallthrough인지 주석으로 표시하세요",
          "default는 어떤 case에도 안 맞을 때 실행돼요",
        ],
        code: {
          title: "주말 판정",
          stdin: "6",
          code: `#include <stdio.h>

int main(void) {
    int day;
    scanf("%d", &day);
    switch (day) {
        case 6:
        case 7:
            printf("주말이에요\\n");
            break;
        default:
            printf("평일이에요\\n");
            break;
    }
    return 0;
}`,
        },
        cici: "case 6과 7을 붙여 쓴 게 fallthrough 활용이야. break를 빼먹은 실수와 구분되게 주석을 달자!",
      },
      {
        title: "범위 검사 패턴",
        bullets: [
          "0 <= x && x <= 100 처럼 양쪽을 모두 검사해요",
          "수학처럼 0 <= x <= 100 으로 쓰면 안 돼요",
          "C에서는 (0 <= x) 결과가 0/1이라 엉뚱해져요",
          "범위 밖 입력을 거르는 검증에 자주 써요",
        ],
        code: {
          title: "점수 범위 검사",
          stdin: "85",
          code: `#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    if (score >= 0 && score <= 100) {
        printf("유효한 점수예요\\n");
    } else {
        printf("점수는 0~100 사이여야 해요\\n");
    }
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "조건문은 프로그램의 갈림길",
        body: [
          "프로그램이 단순히 위에서 아래로만 실행되면 계산기에 불과해요. 조건문이 있어야 입력과 상황에 따라 다른 길을 선택할 수 있죠. if는 조건식이 0이 아니면 참으로 취급해 블록을 실행하고, 0이면 건너뛰어요. 비교 연산자뿐 아니라 변수 자체도 조건이 될 수 있어요. if (count)는 count가 0이 아닐 때 참이에요.",
          "else if 사다리는 위에서부터 차례로 검사해 처음 참인 블록 하나만 실행해요. 그래서 순서가 중요해요. 학점 판정에서 90점 이상(A)을 먼저 검사해야 85점 조건(B)에 걸리지 않죠. 범위가 큰 조건을 뒤에 두는 것이 사다리 설계의 핵심이에요.",
        ],
        diagram: "branch",
      },
      {
        heading: "if와 switch, 언제 무엇을 쓸까",
        body: [
          "비교 대상이 하나의 변수이고 값이 딱 떨어지는 경우(메뉴 번호, 요일, 등급 문자)에는 switch가 읽기 쉬워요. 범위 비교(score >= 90)나 복합 조건(age >= 19 && ticket)에는 if가 맞아요. switch의 case에는 정수 상수만 올 수 있고, 실수나 문자열은 쓸 수 없어요.",
          "switch에서 break를 빼먹으면 다음 case까지 실행되는 fallthrough가 일어나요. 의도적으로 묶을 때는 유용하지만, 실수로 빠뜨리면 찾기 어려운 버그가 돼요. case마다 break를 확인하는 습관을 들이세요.",
        ],
      },
      {
        heading: "조건을 뒤집어 읽기 쉽게",
        body: [
          "조건이 복잡하면 부정 연산자 !와 드모르간 법칙으로 단순화할 수 있어요. !(a && b)는 !a || !b와 같고, !(a || b)는 !a && !b와 같아요. 예를 들어 '범위 밖'은 score < 0 || score > 100으로 쓰는 편이 !(score >= 0 && score <= 100)보다 읽기 쉬워요.",
          "삼항 연산자 조건 ? 값1 : 값2는 짧은 선택을 한 줄로 표현해요. 변수 초기화나 printf 인자에서 빛나지만, 중첩해서 쓰면 오히려 읽기 어려워져요. 한 단계까지만 쓰는 것을 권해요.",
        ],
        code: {
          title: "삼항 연산자 활용",
          stdin: "72",
          code: `#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    printf("%d점은 %s예요\\n", score,
           score >= 60 ? "합격" : "불합격");
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "if 뒤 세미콜론",
        desc: "if (x > 0); 처럼 세미콜론을 찍으면 빈 문장이 조건에 걸리고, 다음 블록은 항상 실행돼요.",
        fix: "if 조건 뒤에는 세미콜론을 찍지 마세요",
      },
      {
        title: "범위 검사를 수학식으로 쓰기",
        desc: "0 <= x <= 100은 C에서 항상 참이 될 수 있어요. (0 <= x)의 결과 0/1과 100을 비교하기 때문이에요.",
        fix: "x >= 0 && x <= 100으로 나눠 쓰세요",
      },
      {
        title: "switch break 누락",
        desc: "break가 없으면 다음 case까지 줄줄이 실행돼요.",
        fix: "case 끝마다 break를 확인하세요",
      },
    ],
    extraCici: [
      "조건문을 짤 때는 경계값을 꼭 시험해 보세요. 60점 합격이면 59, 60, 61을 넣어 보는 거예요. >=와 >의 차이는 경계에서만 드러나거든요. 실습 입력 칸의 값을 바꿔 가며 확인하는 습관이 중요해요.",
      "윤년 판정 실습은 조건 조합의 좋은 연습이에요. '4로 나누어떨어지고, (100으로 나누어떨어지지 않거나 400으로 나누어떨어진다)'를 괄호로 묶어 표현하면 규칙이 코드에 그대로 드러나요.",
    ],
    extraSummary: [
      "else if 사다리는 순서가 중요하다, 좁은 범위부터 검사한다",
      "범위 검사는 &&로 양쪽을 나눠 쓴다",
      "switch fallthrough는 묶음 처리에 활용하되 break를 확인한다",
    ],
    legacyLevel: "도전",
    legacyIndex: 4,
    legacySolution: `#include <stdio.h>

int main(void) {
    int year;
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        printf("윤년\\n");
    } else {
        printf("평년\\n");
    }
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "양수·음수·0 판정",
        task: "입력으로 주어지는 정수(입력 칸: -3)가 양수면 \"양수\", 음수면 \"음수\", 0이면 \"0\"을 출력하세요.",
        starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // if - else if - else로 판정하세요

    return 0;
}`,
        stdin: "-3",
        expected: "음수",
        hint: "if (n > 0) ... else if (n < 0) ... else ... 순서로 검사하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n > 0) {
        printf("양수\\n");
    } else if (n < 0) {
        printf("음수\\n");
    } else {
        printf("0\\n");
    }
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "성인 판정",
        task: "입력으로 주어지는 나이(입력 칸: 19)가 19세 이상이면 \"성인입니다\", 아니면 \"미성년자입니다\"를 출력하세요.",
        starter: `#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    // age >= 19인지 검사하세요

    return 0;
}`,
        stdin: "19",
        expected: "성인입니다",
        hint: "경계값 19가 포함되도록 >=를 쓰세요.",
        solution: `#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    if (age >= 19) {
        printf("성인입니다\\n");
    } else {
        printf("미성년자입니다\\n");
    }
    return 0;
}`,
      },
      {
        id: "e3",
        level: "기본",
        title: "학점 계산기",
        task: "입력으로 주어지는 점수(입력 칸: 85)에 대해 90 이상 A, 80 이상 B, 70 이상 C, 60 이상 D, 그 외 F로 학점을 출력하세요.\n\n학점: B",
        starter: `#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    char grade;
    // else if 사다리로 grade를 정하세요

    printf("학점: %c\\n", grade);
    return 0;
}`,
        stdin: "85",
        expected: "학점: B",
        hint: "90 이상부터 차례로 검사하면 범위를 양쪽 다 적지 않아도 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    int score;
    scanf("%d", &score);
    char grade;
    if (score >= 90) grade = 'A';
    else if (score >= 80) grade = 'B';
    else if (score >= 70) grade = 'C';
    else if (score >= 60) grade = 'D';
    else grade = 'F';
    printf("학점: %c\\n", grade);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "응용",
        title: "세 수 중 가장 큰 수",
        task: "입력으로 주어지는 세 정수(입력 칸: 12 30 7) 중 가장 큰 수를 출력하세요.\n\n가장 큰 수: 30",
        starter: `#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    // b, c와 비교해 max를 갱신하세요

    printf("가장 큰 수: %d\\n", max);
    return 0;
}`,
        stdin: "12 30 7",
        expected: "가장 큰 수: 30",
        hint: "if (b > max) max = b; if (c > max) max = c; 처럼 후보를 하나씩 비교하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("가장 큰 수: %d\\n", max);
    return 0;
}`,
      },
    ],
  },

  ch06: {
    extraGoals: [
      "누적 패턴(합·곱·개수·최댓값)을 반복문으로 구현한다",
      "무한 반복의 원인과 탈출 조건을 설명할 수 있다",
    ],
    extraSlides: [
      {
        title: "누적 패턴 총정리",
        bullets: [
          "합: sum = 0에서 시작해 sum += i",
          "곱: fact = 1에서 시작해 fact *= i",
          "개수: 조건에 맞으면 count++",
          "최댓값: 첫 값으로 시작해 더 크면 교체",
        ],
        code: {
          title: "개수 세기",
          code: `#include <stdio.h>

int main(void) {
    int count = 0;
    for (int i = 1; i <= 20; i++) {
        if (i % 3 == 0) count++;
    }
    printf("1~20 중 3의 배수: %d개\\n", count);
    return 0;
}`,
        },
      },
      {
        title: "무한 반복과 탈출 조건",
        bullets: [
          "조건이 영원히 참이면 프로그램이 멈추지 않아요",
          "반복 변수를 바꾸는 코드가 있는지 확인하세요",
          "while (1) + break 패턴은 입력 종료에 자주 써요",
          "이 강좌에서는 실행 시간 초과로 중단돼요",
        ],
        code: {
          title: "0 입력까지 합산",
          stdin: "5 3 8 0",
          code: `#include <stdio.h>

int main(void) {
    int n, sum = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) break;
        sum += n;
    }
    printf("합계: %d\\n", sum);
    return 0;
}`,
        },
        cici: "입력 칸의 마지막 0을 지우고 실행하면 어떻게 될까? 무한 반복을 체험해 봐!",
      },
      {
        title: "반복문으로 패턴 만들기",
        bullets: [
          "바깥 반복은 줄, 안쪽 반복은 칸을 담당해요",
          "줄마다 별 개수가 바뀌면 안쪽 조건에 바깥 변수를 써요",
          "printf(\"*\")로 줄바꿈 없이 찍고, 줄 끝에서 \\n",
          "별 삼각형, 구구단 표가 대표 패턴이에요",
        ],
        image: "carousel",
        code: {
          title: "역삼각형",
          code: `#include <stdio.h>

int main(void) {
    for (int row = 4; row >= 1; row--) {
        for (int col = 1; col <= row; col++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "반복문 세 형제, 선택 기준",
        body: [
          "for는 횟수가 정해졌거나 카운터가 중심일 때, while은 조건이 중심일 때, do-while은 최소 한 번은 실행해야 할 때 써요. 세 문법은 서로 바꿔 쓸 수 있지만, 의도가 드러나는 쪽을 고르면 코드가 읽기 쉬워져요. 배열 순회처럼 시작·끝·증감이 한눈에 보이는 경우 for가 특히 좋아요.",
          "for의 세 부분(초기화; 조건; 증감)은 모두 생략할 수 있어요. for (;;)는 무한 반복이죠. 조건 검사는 매 반복 시작 전에 일어나므로, 처음부터 거짓이면 몸통은 한 번도 실행되지 않아요. do-while만 몸통을 먼저 실행하고 조건을 검사해요.",
        ],
        diagram: "loop",
      },
      {
        heading: "break와 continue의 자리",
        body: [
          "break는 반복문을 즉시 빠져나가고, continue는 이번 회차의 나머지를 건너뛰고 다음 회차로 넘어가요. 중첩 반복문에서 break는 가장 안쪽 반복문 하나만 빠져나가요. 바깥까지 한 번에 나가려면 플래그 변수를 쓰거나 함수로 분리해 return하는 방법이 있어요.",
          "continue를 쓸 때는 증감 코드가 건너뛰어지지 않는지 조심하세요. while문에서 i++ 앞에 continue가 있으면 i가 영원히 그대로라 무한 반복이 될 수 있어요. for문은 증감이 자동으로 실행돼 상대적으로 안전해요.",
        ],
      },
      {
        heading: "반복 횟수 세기: 경계값의 기술",
        body: [
          "for (int i = 0; i < 5; i++)는 0,1,2,3,4 다섯 번, for (int i = 1; i <= 5; i++)는 1부터 5까지 다섯 번 실행돼요. 배열 인덱스는 0부터라 i < n 패턴이 표준이고, 사람 기준 횟수는 i <= n이 직관적이에요. 한 번 더 또는 덜 도는 실수(off-by-one)는 가장 흔한 반복문 버그예요.",
          "확인법은 간단해요. n에 1 같은 작은 값을 넣어 손으로 세어 보는 거예요. 경계값 테스트는 조건문에서 배운 습관 그대로 반복문에도 적용돼요.",
        ],
        code: {
          title: "두 가지 세기",
          code: `#include <stdio.h>

int main(void) {
    for (int i = 0; i < 5; i++) printf("%d ", i);
    printf("\\n");
    for (int i = 1; i <= 5; i++) printf("%d ", i);
    printf("\\n");
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "for 뒤 세미콜론",
        desc: "for (int i = 0; i < 5; i++); 처럼 세미콜론을 찍으면 몸통이 빈 문장이 돼요.",
        fix: "for 조건 뒤에는 세미콜론을 찍지 마세요",
      },
      {
        title: "누적 변수 초기화 누락",
        desc: "sum을 0으로 초기화하지 않으면 쓰레기 값부터 누적돼요. 곱셈 누적은 1에서 시작해야 해요.",
        fix: "합은 0, 곱은 1로 초기화하세요",
      },
      {
        title: "무한 반복",
        desc: "반복 변수를 바꾸지 않거나 조건 방향이 반대면 끝나지 않아요.",
        fix: "몸통에서 조건이 거짓 쪽으로 가는지 확인하세요",
      },
    ],
    extraCici: [
      "구구단 실습처럼 표를 출력할 때는 %2d 같은 너비 서식으로 칸을 맞추면 훨씬 보기 좋아요. printf(\"%d x %d = %2d\\n\", ...)처럼요. 서식 문자는 출력 디자인의 도구예요.",
      "소수 판정 도전 실습은 '나누어떨어지는 수가 하나라도 있으면 소수가 아니다'라는 판정을 플래그 변수로 표현해요. break로 일찍 빠져나오는 최적화도 함께 연습해 보세요.",
    ],
    extraSummary: [
      "합은 0, 곱은 1, 개수는 0에서 누적을 시작한다",
      "break는 탈출, continue는 이번 회차 건너뛰기",
      "i < n과 i <= n의 경계를 작은 값으로 검증한다",
    ],
    legacyLevel: "기본",
    legacyIndex: 2,
    legacySolution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    printf("%d! = %d\\n", n, fact);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "1부터 5까지 출력",
        task: "for 반복문으로 1부터 5까지 한 줄에 하나씩 출력하세요.\n\n1\n2\n3\n4\n5",
        starter: `#include <stdio.h>

int main(void) {
    // for (int i = 1; i <= 5; i++) 로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "1\n2\n3\n4\n5",
        hint: "printf(\"%d\\n\", i); 를 반복 몸통에 넣으면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "짝수만 출력",
        task: "1부터 10까지 중 짝수만 공백으로 구분해 한 줄에 출력하세요.\n\n2 4 6 8 10",
        starter: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        // 짝수일 때만 출력하세요
    }
    printf("\\n");
    return 0;
}`,
        stdin: "",
        expected: "2 4 6 8 10",
        hint: "if (i % 2 == 0) printf(\"%d \", i); 처럼 조건을 걸면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 == 0) printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "구구단 3단",
        task: "반복문으로 구구단 3단을 아래 형식으로 출력하세요.\n\n3 x 1 = 3\n3 x 2 = 6\n... (9단까지)\n3 x 9 = 27",
        starter: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        // \"3 x i = 결과\" 형식으로 출력하세요
    }
    return 0;
}`,
        stdin: "",
        expected:
          "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27",
        hint: "printf(\"3 x %d = %d\\n\", i, 3 * i); 한 줄이면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        printf("3 x %d = %d\\n", i, 3 * i);
    }
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "소수 판정",
        task: "입력으로 주어지는 정수(입력 칸: 17)가 소수면 \"소수입니다\", 아니면 \"소수가 아닙니다\"를 출력하세요. 2부터 자기 자신 직전까지 나누어떨어지는 수가 있는지 검사해 보세요.",
        starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int isPrime = 1;
    // 2부터 n-1까지 나누어떨어지면 isPrime = 0

    printf("%s\\n", isPrime ? "소수입니다" : "소수가 아닙니다");
    return 0;
}`,
        stdin: "17",
        expected: "소수입니다",
        hint: "for (int i = 2; i < n; i++) if (n % i == 0) { isPrime = 0; break; } 로 검사하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int isPrime = 1;
    for (int i = 2; i < n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }
    printf("%s\\n", isPrime ? "소수입니다" : "소수가 아닙니다");
    return 0;
}`,
      },
    ],
  },
};
