// 확장 콘텐츠 D: 7~8챕터
import type { ChapterExpansion } from "./course";

export const EXPANSION_D: Record<string, ChapterExpansion> = {
  ch07: {
    extraGoals: [
      "strcmp, strcat, strcpy 등 문자열 함수를 구분해 쓴다",
      "2차원 배열을 이중 반복문으로 순회할 수 있다",
    ],
    extraSlides: [
      {
        title: "배열 경계 지키기",
        bullets: [
          "int a[5]의 유효 인덱스는 0~4뿐이에요",
          "a[5] 접근은 다른 메모리를 건드리는 위험한 실수",
          "C는 경계를 검사해 주지 않아요. 개발자 책임!",
          "크기를 변수로 관리하면 실수가 줄어요",
        ],
        diagram: "array",
        cici: "기차 칸이 5개인데 6번째 칸에 앉으려는 것과 같아. 인덱스 범위를 꼭 확인하자!",
      },
      {
        title: "문자열 함수 심화",
        bullets: [
          "strlen: 길이, strcpy: 복사, strcat: 이어 붙이기",
          "strcmp(a, b): 같으면 0, 사전 순 비교 결과 반환",
          "문자열 비교에 ==를 쓰면 주소 비교가 돼요",
          "#include <string.h> 가 필요해요",
        ],
        code: {
          title: "문자열 비교와 연결",
          code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char a[20] = "cici";
    char b[20] = "cici";
    printf("비교 결과: %d\\n", strcmp(a, b));
    strcat(a, " cat");
    printf("연결 결과: %s\\n", a);
    return 0;
}`,
        },
      },
      {
        title: "2차원 배열 순회",
        bullets: [
          "int grid[2][3]은 2행 3열 표예요",
          "바깥 반복은 행, 안쪽 반복은 열을 담당해요",
          "grid[row][col] 순서로 접근해요",
          "좌석표, 게임 보드, 행렬에 쓰여요",
        ],
        code: {
          title: "표 출력",
          code: `#include <stdio.h>

int main(void) {
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int r = 0; r < 2; r++) {
        for (int c = 0; c < 3; c++) {
            printf("%d ", grid[r][c]);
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
        heading: "배열은 메모리에 연속으로 놓인다",
        body: [
          "배열의 칸들은 메모리에 빈틈없이 연속으로 배치돼요. int scores[5]라면 4바이트 칸 다섯 개가 이어져 총 20바이트를 차지하죠. 그래서 scores[i]의 주소는 시작 주소 + i × 4바이트로 바로 계산할 수 있고, 어떤 칸이든 같은 속도로 접근할 수 있어요.",
          "인덱스가 0부터 시작하는 이유도 여기에 있어요. 인덱스는 '시작점에서 몇 칸 떨어졌는가'를 뜻하거든요. 첫 칸은 0칸 떨어져 있으니 scores[0]이죠. 포인터 챕터에서 scores[i]가 *(scores + i)와 같다는 것을 확인하게 돼요.",
        ],
        image: "train",
      },
      {
        heading: "문자열의 끝을 알리는 널 문자",
        body: [
          "C에는 별도의 문자열 타입이 없어요. 문자열은 char 배열에 문자들을 담고, 끝에 널 문자 '\\0'(값 0)을 붙여 끝을 표시해요. \"cat\"은 'c', 'a', 't', '\\0' 네 칸을 차지해요. strlen은 널 문자를 만날 때까지 세고, printf의 %s도 널 문자에서 멈춰요.",
          "그래서 문자열을 담을 배열은 글자 수 + 1칸 이상이어야 해요. char name[20]에 19글자까지 안전하게 담을 수 있는 이유죠. scanf(\"%19s\", name)처럼 너비를 제한하면 넘치는 입력을 막을 수 있어요.",
        ],
        diagram: "string",
      },
      {
        heading: "배열 크기를 코드에 박지 않기",
        body: [
          "반복 조건에 5 같은 숫자를 직접 쓰면 배열 크기가 바뀔 때 여러 곳을 고쳐야 해요. sizeof(scores) / sizeof(scores[0])으로 칸 수를 계산하거나, const int N = 5; 처럼 상수로 관리하면 한 곳만 바꾸면 돼요.",
          "다만 함수에 배열을 넘기면 sizeof 트릭이 동작하지 않아요. 배열이 포인터로 변환되어 넘어가기 때문이죠. 그래서 함수에는 배열과 길이를 함께 넘기는 패턴이 표준이에요. 다음 챕터에서 자세히 다뤄요.",
        ],
        code: {
          title: "칸 수 계산하기",
          code: `#include <stdio.h>

int main(void) {
    int scores[] = {90, 85, 77, 92, 88};
    int n = sizeof(scores) / sizeof(scores[0]);
    int sum = 0;
    for (int i = 0; i < n; i++) sum += scores[i];
    printf("%d명 평균: %.1f\\n", n, (double)sum / n);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "인덱스 범위 초과",
        desc: "a[5]처럼 마지막 칸 다음을 접근하면 엉뚱한 값을 읽거나 프로그램이 죽어요.",
        fix: "인덱스는 0부터 크기-1까지만 쓰세요",
      },
      {
        title: "문자열 비교에 == 사용",
        desc: "if (a == b)는 내용이 아니라 주소를 비교해요. 항상 거짓이 되기 쉬워요.",
        fix: "strcmp(a, b) == 0으로 비교하세요",
      },
      {
        title: "널 문자 자리 부족",
        desc: "char s[3] = \"cat\"; 은 널 문자가 들어갈 자리가 없어 위험해요.",
        fix: "글자 수 + 1칸 이상 확보하세요",
      },
    ],
    extraCici: [
      "배열과 반복문은 단짝이에요. 합, 평균, 최대, 최소, 개수 세기 같은 통계는 전부 '순회하면서 누적' 패턴이죠. 이 패턴을 몸에 익히면 데이터 처리의 절반은 해결돼요.",
      "문자열 뒤집기 도전 실습에서는 인덱스를 거꾸로 세는 연습을 해요. strlen(word) - 1부터 0까지 내려가며 한 글자씩 출력하면 돼요. 경계값을 손으로 세어 보는 것도 잊지 마세요.",
    ],
    extraSummary: [
      "배열 칸은 메모리에 연속 배치되어 인덱스로 바로 접근한다",
      "문자열 끝에는 널 문자, 배열은 글자 수 + 1칸 필요",
      "문자열 비교는 strcmp, 연결은 strcat, 복사는 strcpy",
    ],
    legacyLevel: "기본",
    legacyIndex: 2,
    legacySolution: `#include <stdio.h>

int main(void) {
    int nums[5] = {42, 17, 88, 5, 63};
    int min = nums[0];
    for (int i = 1; i < 5; i++) {
        if (nums[i] < min) min = nums[i];
    }
    printf("최솟값: %d\\n", min);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "배열 합계 구하기",
        task: "배열 {10, 20, 30, 40}의 모든 원소 합을 반복문으로 구해 출력하세요.\n\n합계: 100",
        starter: `#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int sum = 0;
    // 반복문으로 sum에 누적하세요

    printf("합계: %d\\n", sum);
    return 0;
}`,
        stdin: "",
        expected: "합계: 100",
        hint: "for (int i = 0; i < 4; i++) sum += nums[i]; 로 누적하세요.",
        solution: `#include <stdio.h>

int main(void) {
    int nums[4] = {10, 20, 30, 40};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += nums[i];
    }
    printf("합계: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "문자열 길이 재기",
        task: "문자열 \"hello\"의 길이를 strlen으로 구해 출력하세요. string.h를 포함해야 해요.\n\n길이: 5",
        starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "hello";
    // strlen(word)를 %zu로 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "길이: 5",
        hint: "printf(\"길이: %zu\\n\", strlen(word)); 처럼 쓰세요. 널 문자는 길이에 포함되지 않아요.",
        solution: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "hello";
    printf("길이: %zu\\n", strlen(word));
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "평균 이상인 학생 수",
        task: "점수 배열 {70, 85, 90, 60, 95}의 평균과, 평균 이상인 학생 수를 출력하세요.\n\n평균: 80.0\n평균 이상: 3명",
        starter: `#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 60, 95};
    int sum = 0;
    // 1) 합과 평균을 구하세요

    // 2) 평균 이상인 개수를 세세요

    return 0;
}`,
        stdin: "",
        expected: "평균: 80.0\n평균 이상: 3명",
        hint: "평균은 (double)sum / 5로 구하고, 다시 순회하며 scores[i] >= avg인 개수를 세세요.",
        solution: `#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 60, 95};
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += scores[i];
    double avg = (double)sum / 5;
    int count = 0;
    for (int i = 0; i < 5; i++) {
        if (scores[i] >= avg) count++;
    }
    printf("평균: %.1f\\n", avg);
    printf("평균 이상: %d명\\n", count);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "문자열 거꾸로 출력",
        task: "문자열 \"coding\"을 거꾸로 뒤집어 출력하세요. 인덱스를 뒤에서부터 세는 반복문을 사용하세요.\n\ngnidoc",
        starter: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "coding";
    int len = strlen(word);
    // len - 1부터 0까지 내려가며 한 글자씩 출력하세요

    printf("\\n");
    return 0;
}`,
        stdin: "",
        expected: "gnidoc",
        hint: "for (int i = len - 1; i >= 0; i--) printf(\"%c\", word[i]); 로 출력하세요.",
        solution: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "coding";
    int len = strlen(word);
    for (int i = len - 1; i >= 0; i--) {
        printf("%c", word[i]);
    }
    printf("\\n");
    return 0;
}`,
      },
    ],
  },

  ch08: {
    extraGoals: [
      "함수 원형(prototype)을 선언해 정의 순서 문제를 해결한다",
      "지역 변수와 전역 변수의 범위 차이를 설명할 수 있다",
    ],
    extraSlides: [
      {
        title: "함수 원형: 먼저 알리기",
        bullets: [
          "함수는 사용하기 전에 선언되어 있어야 해요",
          "원형: int square(int x); 처럼 머리만 먼저 적어요",
          "정의는 main 아래에 두어도 돼요",
          "큰 프로그램에서는 헤더 파일에 원형을 모아 둬요",
        ],
        code: {
          title: "원형 선언",
          code: `#include <stdio.h>

int square(int x);   // 함수 원형

int main(void) {
    printf("9의 제곱: %d\\n", square(9));
    return 0;
}

int square(int x) {
    return x * x;
}`,
        },
      },
      {
        title: "지역 변수와 전역 변수",
        bullets: [
          "함수 안에서 만든 변수는 그 함수 안에서만 살아요",
          "함수 밖 전역 변수는 어디서든 접근할 수 있어요",
          "전역 변수가 많으면 누가 바꿨는지 추적하기 어려워요",
          "매개변수와 반환값으로 주고받는 편이 깔끔해요",
        ],
        code: {
          title: "지역 변수 실험",
          code: `#include <stdio.h>

void test(void) {
    int local = 10;
    printf("test 안: %d\\n", local);
}

int main(void) {
    int local = 99;
    test();
    printf("main 안: %d\\n", local);
    return 0;
}`,
        },
        cici: "이름이 같아도 사는 집(함수)이 다르면 서로 다른 변수야!",
      },
      {
        title: "재귀의 종료 조건",
        bullets: [
          "재귀 함수는 자기 자신을 더 작은 문제로 불러요",
          "종료 조건이 없으면 무한히 불러 스택이 넘쳐요",
          "factorial(0) = 1 같은 바닥 경우가 필요해요",
          "호출이 깊어질수록 메모리를 더 써요",
        ],
        diagram: "function",
        code: {
          title: "재귀 합",
          code: `#include <stdio.h>

int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "함수는 왜 나누는가",
        body: [
          "함수는 코드를 의미 단위로 나누는 도구예요. 같은 계산을 여러 번 쓸 때 복사-붙여넣기 대신 함수 하나로 모으면, 수정할 곳이 한 군데로 줄어요. 입력(매개변수)과 출력(반환값)이 명확하면 함수 내부를 몰라도 사용할 수 있어, 큰 프로그램을 조각조각 만들 수 있게 돼요.",
          "좋은 함수는 한 가지 일만 해요. 이름이 그 일을 설명하고, 길이가 화면 한 페이지를 넘지 않으며, 전역 변수에 기대지 않아요. '평균 계산 함수'처럼 이름만 봐도 역할이 드러나는 것이 목표예요.",
        ],
        image: "vending",
      },
      {
        heading: "값 복사 전달의 의미",
        body: [
          "C의 함수 호출은 인자 값을 복사해서 매개변수에 넣어요. 그래서 함수 안에서 매개변수를 바꿔도 호출한 쪽 원본은 그대로예요. 숫자나 문자 같은 작은 값은 복사가 싸고 안전해요.",
          "하지만 배열은 다르게 동작해요. 배열 이름이 첫 칸 주소로 변환되어 넘어가므로, 함수 안에서 원소를 바꾸면 원본 배열이 바뀌어요. 이 차이는 포인터 챕터의 핵심 주제예요. 원본을 바꿔야 할 때는 주소를 건네는 패턴을 쓰게 돼요.",
        ],
        code: {
          title: "배열은 원본이 바뀐다",
          code: `#include <stdio.h>

void addTen(int arr[], int n) {
    for (int i = 0; i < n; i++) arr[i] += 10;
}

int main(void) {
    int scores[3] = {70, 80, 90};
    addTen(scores, 3);
    printf("%d %d %d\\n", scores[0], scores[1], scores[2]);
    return 0;
}`,
        },
      },
      {
        heading: "호출 스택: 함수가 쌓이는 방식",
        body: [
          "함수를 호출하면 스택(stack) 영역에 그 함수의 지역 변수와 돌아갈 위치가 쌓여요. 함수가 끝나면 쌓인 칸이 치워지고 호출한 곳으로 돌아가죠. 재귀 호출은 같은 함수가 스택에 여러 겹 쌓이는 경우예요.",
          "종료 조건 없는 재귀는 스택을 끝없이 쌓아 결국 스택 오버플로로 프로그램이 죽어요. 재귀를 쓸 때는 '문제가 작아지는 방향'과 '멈추는 조건'을 먼저 정하는 습관이 중요해요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "반환값 누락",
        desc: "int 함수에서 return 없이 끝나면 엉뚱한 값이 반환돼요. 컴파일러 경고를 확인하세요.",
        fix: "모든 경로에서 값을 반환하세요",
      },
      {
        title: "정의 전에 호출",
        desc: "선언되지 않은 함수를 부르면 오류가 나요. main 아래에 정의했다면 원형이 필요해요.",
        fix: "함수 원형을 위에 선언하세요",
      },
      {
        title: "매개변수 바꿔도 원본 불변",
        desc: "함수 안에서 매개변수를 바꿔도 호출한 쪽 변수는 그대로예요. 값 복사 전달 때문이에요.",
        fix: "원본을 바꾸려면 주소를 건네세요 (포인터 챕터)",
      },
    ],
    extraCici: [
      "함수를 만들 때는 먼저 '무엇을 받고 무엇을 돌려주는가'를 정하세요. int max(int a, int b)처럼 머리 부분만 정해도 몸통은 자연스럽게 따라와요. 이 머리가 바로 함수 원형이에요.",
      "거듭제곱 실습에서는 반복문으로 곱을 누적해요. 지수가 0인 경우 결과가 1이 되는지 경계값을 확인해 보세요. 누적 곱은 1에서 시작한다는 패턴, 기억나죠?",
    ],
    extraSummary: [
      "함수 원형을 선언하면 정의 순서를 자유롭게 둘 수 있다",
      "지역 변수는 함수 안에서만 살고, 전역 변수는 공유된다",
      "재귀는 종료 조건과 작아지는 방향이 필수다",
    ],
    legacyLevel: "기본",
    legacyIndex: 1,
    legacySolution: `#include <stdio.h>

int absValue(int x) {
    return x < 0 ? -x : x;
}

int main(void) {
    printf("-7의 절댓값: %d\\n", absValue(-7));
    printf("3의 절댓값: %d\\n", absValue(3));
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "인사 함수 만들기",
        task: "\"안녕하세요!\"를 출력하는 void 함수 greet를 만들고, main에서 두 번 호출하세요.\n\n안녕하세요!\n안녕하세요!",
        starter: `#include <stdio.h>

// greet 함수를 정의하세요

int main(void) {
    // greet를 두 번 호출하세요

    return 0;
}`,
        stdin: "",
        expected: "안녕하세요!\n안녕하세요!",
        hint: "void greet(void) { printf(\"안녕하세요!\\n\"); } 로 정의하고 greet(); 로 호출해요.",
        solution: `#include <stdio.h>

void greet(void) {
    printf("안녕하세요!\\n");
}

int main(void) {
    greet();
    greet();
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "최댓값 함수",
        task: "두 정수 중 큰 값을 반환하는 함수 maxValue를 완성하고 maxValue(12, 30)의 결과를 출력하세요.\n\n큰 수: 30",
        starter: `#include <stdio.h>

int maxValue(int a, int b) {
    // 삼항 연산자나 if로 큰 값을 반환하세요

}

int main(void) {
    printf("큰 수: %d\\n", maxValue(12, 30));
    return 0;
}`,
        stdin: "",
        expected: "큰 수: 30",
        hint: "return a > b ? a : b; 한 줄로 표현할 수 있어요.",
        solution: `#include <stdio.h>

int maxValue(int a, int b) {
    return a > b ? a : b;
}

int main(void) {
    printf("큰 수: %d\\n", maxValue(12, 30));
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "거듭제곱 함수",
        task: "밑 base와 지수 exp를 받아 거듭제곱을 반환하는 함수 power를 반복문으로 완성하고, 2의 10제곱을 출력하세요.\n\n2의 10제곱: 1024",
        starter: `#include <stdio.h>

int power(int base, int exp) {
    int result = 1;
    // exp번 반복하며 result에 base를 곱하세요

    return result;
}

int main(void) {
    printf("2의 10제곱: %d\\n", power(2, 10));
    return 0;
}`,
        stdin: "",
        expected: "2의 10제곱: 1024",
        hint: "for (int i = 0; i < exp; i++) result *= base; 로 누적하세요.",
        solution: `#include <stdio.h>

int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    printf("2의 10제곱: %d\\n", power(2, 10));
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "재귀로 합 구하기",
        task: "1부터 n까지의 합을 재귀로 구하는 함수 sumTo를 완성하고 sumTo(10)의 결과를 출력하세요. 종료 조건은 n == 0일 때 0 반환이에요.\n\n1부터 10까지 합: 55",
        starter: `#include <stdio.h>

int sumTo(int n) {
    // 종료 조건: n == 0이면 0
    // 그 외: n + sumTo(n - 1)

}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`,
        stdin: "",
        expected: "1부터 10까지 합: 55",
        hint: "if (n == 0) return 0; return n + sumTo(n - 1); 두 줄이 핵심이에요.",
        solution: `#include <stdio.h>

int sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}

int main(void) {
    printf("1부터 10까지 합: %d\\n", sumTo(10));
    return 0;
}`,
      },
    ],
  },
};
