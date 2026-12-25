// 2배 확장 콘텐츠 C: 5~6챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_C: Record<string, ChapterExpansion2> = {
  ch05: {
    extraGoals: [
      "0이 아닌 모든 값이 참임을 활용할 수 있다",
      "else가 가장 가까운 if와 짝지어짐을 설명할 수 있다",
      "문자로 switch 분기를 만들 수 있다",
      "guard clause로 중첩을 평평하게 만들 수 있다",
    ],
    extraSlides: [
      {
        title: "참과 거짓의 기준: 0",
        bullets: [
          "C에서는 0만 거짓, 나머지는 전부 참이에요",
          "if (count) 는 count가 0이 아닐 때 실행돼요",
          "음수도 참으로 취급돼요",
          "비교 결과 1과 0이 이 규칙과 맞물려요",
        ],
        code: {
          title: "truthy.c",
          code: `#include <stdio.h>

int main(void) {
    int count = 3;
    if (count) printf("개수가 있어요\\n");
    if (!count) printf("비어 있어요\\n");
    return 0;
}`,
        },
      },
      {
        title: "else는 가장 가까운 if와 짝",
        bullets: [
          "else는 들여쓰기가 아니라 가장 가까운 if와 짝지어요",
          "들여쓰기로 속인 코드는 읽는 사람을 헷갈리게 해요",
          "중괄호를 쓰면 짝이 명확해져요",
          "이 규칙을 dangling else 문제라고 불러요",
        ],
        code: {
          title: "dangling.c",
          code: `#include <stdio.h>

int main(void) {
    int a = 1, b = 0;
    if (a)
        if (b) printf("둘 다 참\\n");
        else printf("a만 참\\n");
    return 0;
}`,
        },
      },
      {
        title: "문자로 switch 분기",
        bullets: [
          "switch는 문자 값으로도 분기할 수 있어요",
          "메뉴 선택, 등급 판정에 자주 써요",
          "case 'A': 처럼 문자 리터럴을 써요",
          "default로 예상 밖 입력을 처리해요",
        ],
        code: {
          title: "grade_switch.c",
          code: `#include <stdio.h>

int main(void) {
    char grade = 'B';
    switch (grade) {
        case 'A': printf("최우수\\n"); break;
        case 'B': printf("우수\\n"); break;
        case 'C': printf("보통\\n"); break;
        default: printf("노력 필요\\n");
    }
    return 0;
}`,
        },
      },
      {
        title: "switch가 못 하는 것",
        bullets: [
          "범위 검사(90점 이상)는 switch로 못 해요",
          "실수 값으로도 분기할 수 없어요",
          "case 값은 컴파일 시점 상수여야 해요",
          "범위 문제는 else if 사다리가 정답이에요",
        ],
        cici: "switch는 '정확히 이 값'일 때, if 사다리는 '이 범위'일 때! 도구마다 잘하는 일이 달라.",
      },
      {
        title: "삼항 연산자 중첩 주의",
        bullets: [
          "삼항 연산자는 값 선택에 간결해요",
          "겹겹이 중첩하면 읽기 어려워져요",
          "두 단계까지만 쓰고 그 이상은 if로 풀어요",
          "괄호로 묶으면 의도가 드러나요",
        ],
        code: {
          title: "ternary.c",
          code: `#include <stdio.h>

int main(void) {
    int score = 75;
    const char *msg = score >= 90 ? "우수"
                    : score >= 60 ? "합격" : "재시험";
    printf("%s\\n", msg);
    return 0;
}`,
        },
      },
      {
        title: "조건 결합 패턴",
        bullets: [
          "범위 안: x >= 10 && x <= 20",
          "범위 밖: x < 10 || x > 20",
          "예외 제외: day != 0 && day != 6",
          "드모르간 법칙으로 뒤집어 쓸 수 있어요",
        ],
        code: {
          title: "range.c",
          code: `#include <stdio.h>

int main(void) {
    int temp = 25;
    if (temp >= 18 && temp <= 26)
        printf("쾌적한 온도\\n");
    else
        printf("조절이 필요해요\\n");
    return 0;
}`,
        },
      },
      {
        title: "guard clause: 먼저 걸러내기",
        bullets: [
          "예외 조건을 먼저 검사해 일찍 빠져나와요",
          "중첩이 줄어 코드가 평평해져요",
          "정상 흐름이 아래에 곧게 이어져요",
          "함수 챕터의 조기 반환과 같은 패턴이에요",
        ],
        code: {
          title: "guard.c",
          code: `#include <stdio.h>

int main(void) {
    int score = 85;
    if (score < 0 || score > 100) {
        printf("잘못된 점수\\n");
        return 1;
    }
    printf(score >= 60 ? "합격\\n" : "불합격\\n");
    return 0;
}`,
        },
      },
      {
        title: "플래그 변수 패턴",
        bullets: [
          "조건 결과를 변수에 저장해 두고 써요",
          "복잡한 조건에 이름을 붙이는 효과가 있어요",
          "여러 곳에서 재사용할 때 특히 좋아요",
          "isValid처럼 is로 시작하는 이름이 관례예요",
        ],
        code: {
          title: "flag.c",
          code: `#include <stdio.h>

int main(void) {
    int age = 20, hasTicket = 1;
    int canEnter = age >= 19 && hasTicket;
    if (canEnter) printf("입장 가능\\n");
    else printf("입장 불가\\n");
    return 0;
}`,
        },
      },
      {
        title: "경계값으로 테스트하기",
        bullets: [
          "조건의 경계 바로 아래·위 값을 넣어 보세요",
          "60점 합격이면 59, 60, 61을 테스트해요",
          "off-by-one 실수는 경계에서 드러나요",
          "입력값을 바꿔 가며 실행해 확인하세요",
        ],
        diagram: "branch",
      },
    ],
    lecture: [
      {
        heading: "dangling else와 중괄호의 힘",
        body: [
          "else는 들여쓰기와 무관하게 가장 가까운, 아직 짝이 없는 if와 연결돼요. 사람이 들여쓰기를 보고 짝을 짐작하는 것과 컴파일러의 규칙이 어긋나면, 겉보기와 다르게 동작하는 코드가 돼요. 그래서 중첩 조건문에서는 중괄호를 생략하지 않는 것이 안전한 습관이에요.",
          "한 줄짜리 if라도 중괄호를 쓰면 나중에 줄을 추가할 때 생기는 사고를 막을 수 있어요. 실제로 유명한 보안 버그 중에는 중괄호 누락으로 한 줄이 조건 밖에 놓인 사례가 있어요. 중괄호는 공짜 보험이에요.",
        ],
        code: {
          title: "중괄호로 짝 명확히",
          code: `#include <stdio.h>

int main(void) {
    int a = 1, b = 0;
    if (a) {
        if (b) {
            printf("둘 다 참\\n");
        }
    } else {
        printf("a가 거짓\\n");
    }
    return 0;
}`,
        },
      },
      {
        heading: "guard clause로 평평하게 만들기",
        body: [
          "조건이 겹겹이 쌓인 코드는 읽는 사람이 머릿속에 조건 스택을 유지해야 해서 피곤해요. guard clause는 예외·오류 조건을 맨 앞에서 검사해 return이나 break로 빠져나오고, 정상 흐름을 들여쓰기 없이 곧게 이어 가는 기법이에요.",
          "입력 검증, 범위 검사, NULL 검사처럼 '안 되면 일찍 끝내기' 패턴은 함수와 파일 챕터에서도 반복 등장해요. 조건문을 설계할 때 '정상 흐름이 한눈에 보이는가'를 기준으로 삼으면 코드 품질이 확 올라가요.",
        ],
        diagram: "branch",
      },
      {
        heading: "조건 설계와 경계값 테스트",
        body: [
          "조건을 쓸 때는 값의 전체 범위를 구간으로 나눠 보고, 각 구간이 빠짐없이·겹침 없이 처리되는지 확인하세요. else if 사다리에서 순서가 중요한 이유도 구간이 위에서부터 잘려 나가기 때문이에요. 마지막 else는 '그 외 전부'를 받는 안전망 역할을 해요.",
          "테스트는 경계값에서 하세요. 합격 기준이 60점이면 59, 60, 61을, 나이 기준이 19세면 18, 19, 20을 넣어 보는 거예요. 부등호 방향이나 등호 포함 여부의 실수는 경계에서만 드러나거든요. 이 강좌의 입력칸에 값을 바꿔 넣으며 직접 확인해 보세요.",
        ],
        code: {
          title: "경계값 확인",
          code: `#include <stdio.h>

int main(void) {
    int score = 60;
    if (score >= 60) printf("%d점 합격\\n", score);
    else printf("%d점 불합격\\n", score);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "else 짝 착각",
        desc: "들여쓰기와 다르게 else는 가장 가까운 if와 짝지어져요.",
        fix: "중첩 조건문에는 중괄호를 꼭 쓰세요",
      },
      {
        title: "실수를 ==로 비교",
        desc: "double 값을 ==로 비교하면 오차 때문에 거짓이 되기 쉬워요.",
        fix: "차이가 작은지 범위로 검사하세요",
      },
      {
        title: "조건에 대입 연산자",
        desc: "if (score = 60)은 대입 후 60이 참이라 항상 실행돼요.",
        fix: "비교는 ==, 경고 메시지를 눈여겨보세요",
      },
    ],
    extraCici: [
      "0만 거짓이라는 규칙은 처음엔 낯설지만, '개수가 있으면', '찾았으면' 같은 검사를 짧게 써 줘. if (count != 0)과 if (count)는 같은 뜻이니, 읽기 좋은 쪽을 고르면 돼.",
      "dangling else는 시험 단골 문제이기도 해. else의 짝은 들여쓰기가 아니라 가장 가까운 if! 이 한 문장만 기억하면 돼. 물론 실무에선 중괄호로 애초에 헷갈릴 일을 만들지 않아.",
      "guard clause는 내가 가장 좋아하는 패턴 중 하나야. 예외를 먼저 치우고 나면 본문이 곧게 읽히거든. 함수 챕터에서 조기 반환으로 다시 만나게 될 거야.",
      "플래그 변수에 이름을 붙이는 건 조건에 설명을 다는 것과 같아. canEnter, isValid 같은 이름이 있으면 복잡한 논리식도 한눈에 읽혀.",
      "경계값 테스트 습관은 채점 실습에서도 빛을 발해. 기대 출력과 다르면 경계 근처 입력으로 바꿔 실행해 봐. 실수의 위치가 금방 좁혀질 거야.",
    ],
    extraSummary: [
      "0만 거짓이고 나머지는 전부 참이다",
      "else는 가장 가까운 if와 짝지어진다",
      "switch는 정확한 값, if 사다리는 범위에 쓴다",
      "guard clause로 예외를 먼저 걸러낸다",
      "조건 테스트는 경계값 바로 아래·위에서 한다",
    ],
    exercises: [
      {
        id: "ex2-oddeven",
        level: "기초",
        title: "짝수·홀수 판정",
        task: "정수 하나를 입력받아 짝수인지 홀수인지 출력하세요. 입력은 7 입니다.\n\n7은 홀수",
        starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n % 2 로 판정하세요

    return 0;
}`,
        stdin: "7",
        expected: "7은 홀수",
        hint: "n % 2 == 0이면 짝수, 아니면 홀수예요.",
        solution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("%d은 짝수\\n", n);
    else printf("%d은 홀수\\n", n);
    return 0;
}`,
      },
      {
        id: "ex2-fare",
        level: "기본",
        title: "나이별 요금 계산",
        task: "나이를 입력받아 요금을 출력하세요. 7세 미만 무료, 7~18세 800원, 19~64세 1500원, 65세 이상 무료입니다. 입력은 25 입니다.\n\n요금: 1500원",
        starter: `#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    // else if 사다리로 구간을 나누세요

    return 0;
}`,
        stdin: "25",
        expected: "요금: 1500원",
        hint: "age < 7 또는 age >= 65면 0원, age <= 18이면 800원, 나머지는 1500원이에요.",
        solution: `#include <stdio.h>

int main(void) {
    int age;
    scanf("%d", &age);
    int fare;
    if (age < 7 || age >= 65) fare = 0;
    else if (age <= 18) fare = 800;
    else fare = 1500;
    printf("요금: %d원\\n", fare);
    return 0;
}`,
      },
      {
        id: "ex2-vowel",
        level: "기본",
        title: "모음 판정",
        task: "소문자 하나를 입력받아 모음(a, e, i, o, u)인지 출력하세요. 입력은 e 입니다.\n\ne는 모음",
        starter: `#include <stdio.h>

int main(void) {
    char ch;
    scanf(" %c", &ch);
    // switch의 fallthrough를 활용해 보세요

    return 0;
}`,
        stdin: "e",
        expected: "e는 모음",
        hint: "case 'a': case 'e': ... 처럼 break 없이 이어 붙이면 한 번에 처리돼요.",
        solution: `#include <stdio.h>

int main(void) {
    char ch;
    scanf(" %c", &ch);
    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
            printf("%c는 모음\\n", ch);
            break;
        default:
            printf("%c는 자음\\n", ch);
    }
    return 0;
}`,
      },
      {
        id: "ex2-bmi",
        level: "응용",
        title: "BMI 판정",
        task: "몸무게(kg)와 키(m)를 입력받아 BMI를 소수점 첫째 자리까지 출력하고, 18.5 미만 저체중, 25 미만 정상, 그 이상 과체중으로 판정하세요. 입력은 70 1.75 입니다.\n\nBMI: 22.9 (정상)",
        starter: `#include <stdio.h>

int main(void) {
    double weight, height;
    scanf("%lf %lf", &weight, &height);
    // BMI = 몸무게 / (키 * 키)

    return 0;
}`,
        stdin: "70 1.75",
        expected: "BMI: 22.9 (정상)",
        hint: "double bmi = weight / (height * height); 로 구하고 구간을 나눠 판정해요.",
        solution: `#include <stdio.h>

int main(void) {
    double weight, height;
    scanf("%lf %lf", &weight, &height);
    double bmi = weight / (height * height);
    const char *label = bmi < 18.5 ? "저체중"
                      : bmi < 25 ? "정상" : "과체중";
    printf("BMI: %.1f (%s)\\n", bmi, label);
    return 0;
}`,
      },
      {
        id: "ex2-rps",
        level: "도전",
        title: "가위바위보 판정",
        task: "두 사람의 손을 숫자로 입력받으세요. 0=가위, 1=바위, 2=보 입니다. 첫 번째 사람이 이기면 \"첫 번째 승리\", 지면 \"두 번째 승리\", 비기면 \"무승부\"를 출력하세요. 입력은 1 0 입니다.",
        starter: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    // 비기는 경우를 먼저 처리하면 쉬워요

    return 0;
}`,
        stdin: "1 0",
        expected: "첫 번째 승리",
        hint: "a == b면 무승부, (a - b + 3) % 3 == 1이면 첫 번째가 이겨요. 가위(0)는 보(2)를, 바위(1)는 가위(0)를, 보(2)는 바위(1)를 이기는 순환 구조예요.",
        solution: `#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    if (a == b) printf("무승부\\n");
    else if ((a - b + 3) % 3 == 1) printf("첫 번째 승리\\n");
    else printf("두 번째 승리\\n");
    return 0;
}`,
      },
    ],
  },
  ch06: {
    extraGoals: [
      "for문의 감소·건너뛰기 변형을 쓸 수 있다",
      "누적 곱과 개수 세기 패턴을 구분할 수 있다",
      "종료 조건이 입력에 달린 while문을 설계할 수 있다",
      "중첩 반복의 실행 횟수를 계산할 수 있다",
    ],
    extraSlides: [
      {
        title: "for문 변형: 감소와 건너뛰기",
        bullets: [
          "i-- 로 거꾸로 셀 수 있어요",
          "i += 2 로 두 칸씩 건너뛰어요",
          "초기·조건·증감 세 자리가 자유로워요",
          "조건 방향과 증감 방향을 맞춰야 해요",
        ],
        code: {
          title: "for_variants.c",
          code: `#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i--) printf("%d ", i);
    printf("\\n");
    for (int i = 0; i < 10; i += 3) printf("%d ", i);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "누적 패턴: 곱과 개수",
        bullets: [
          "합 누적은 0에서, 곱 누적은 1에서 시작해요",
          "개수 세기는 조건을 만족할 때만 ++ 해요",
          "초기값 선택이 누적 패턴의 핵심이에요",
          "팩토리얼은 곱 누적의 대표 예예요",
        ],
        code: {
          title: "accumulate.c",
          code: `#include <stdio.h>

int main(void) {
    int product = 1, count = 0;
    for (int i = 1; i <= 10; i++) {
        product *= i;
        if (i % 3 == 0) count++;
    }
    printf("10! = %d, 3의 배수 %d개\\n", product, count);
    return 0;
}`,
        },
      },
      {
        title: "입력이 정하는 종료 조건",
        bullets: [
          "0이 입력될 때까지 계속 읽는 패턴이에요",
          "while (1) 안에서 break로 빠져나와요",
          "읽기 → 검사 → 처리 순서가 중요해요",
          "합계·평균 계산에 자주 쓰여요",
        ],
        code: {
          title: "until_zero.c",
          code: `#include <stdio.h>

int main(void) {
    int n, sum = 0;
    while (1) {
        scanf("%d", &n);
        if (n == 0) break;
        sum += n;
    }
    printf("합: %d\\n", sum);
    return 0;
}`,
          stdin: "3 5 7 0",
        },
      },
      {
        title: "do-while 메뉴 패턴",
        bullets: [
          "메뉴는 최소 한 번은 보여 줘야 해요",
          "do-while은 본문을 먼저 실행하고 검사해요",
          "종료 선택이 나올 때까지 반복해요",
          "게임·도구 프로그램의 기본 골격이에요",
        ],
        code: {
          title: "menu.c",
          code: `#include <stdio.h>

int main(void) {
    int choice;
    do {
        printf("1. 시작 2. 종료\\n");
        scanf("%d", &choice);
    } while (choice != 2);
    printf("종료합니다\\n");
    return 0;
}`,
          stdin: "1 2",
        },
      },
      {
        title: "중첩 반복 탈출과 플래그",
        bullets: [
          "break는 가장 안쪽 반복문만 빠져나와요",
          "바깥까지 나가려면 플래그 변수를 써요",
          "찾았는지 여부를 플래그에 기록해요",
          "함수 안이라면 return이 깔끔한 탈출이에요",
        ],
        code: {
          title: "nested_break.c",
          code: `#include <stdio.h>

int main(void) {
    int found = 0;
    for (int i = 1; i <= 3 && !found; i++)
        for (int j = 1; j <= 3; j++)
            if (i * j == 6) {
                printf("%d x %d = 6\\n", i, j);
                found = 1;
                break;
            }
    return 0;
}`,
        },
      },
      {
        title: "패턴 만들기 심화: 피라미드",
        bullets: [
          "공백 개수와 별 개수를 행마다 계산해요",
          "행 i에서 별은 2*i-1개예요",
          "안쪽 반복문이 두 개 필요해요",
          "수식을 먼저 세우면 코드가 따라와요",
        ],
        code: {
          title: "pyramid.c",
          code: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 4; i++) {
        for (int s = 0; s < 4 - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
        },
      },
      {
        title: "약수와 소수 패턴",
        bullets: [
          "n % i == 0이면 i는 n의 약수예요",
          "약수를 세면 소수인지 판정할 수 있어요",
          "검사 범위는 n/2까지면 충분해요",
          "제곱근까지 줄이면 더 빨라져요",
        ],
        code: {
          title: "divisors.c",
          code: `#include <stdio.h>

int main(void) {
    int n = 12;
    for (int i = 1; i <= n; i++)
        if (n % i == 0) printf("%d ", i);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "반복 횟수 계산법",
        bullets: [
          "for (i = 0; i < n; i++) 는 정확히 n번 돌아요",
          "i <= n 이면 n+1번 돌아요",
          "시작값과 조건의 등호가 횟수를 정해요",
          "헷갈리면 작은 n으로 손으로 세어 보세요",
        ],
        diagram: "loop",
      },
      {
        title: "반복문과 배열 예고",
        bullets: [
          "배열의 모든 칸을 도는 것이 순회예요",
          "인덱스 i가 0부터 크기-1까지 가요",
          "합·최댓값·검색이 전부 순회 패턴이에요",
          "다음 챕터에서 본격적으로 만나요",
        ],
        diagram: "array",
      },
    ],
    lecture: [
      {
        heading: "누적 패턴 세 가지: 합·곱·개수",
        body: [
          "반복문 문제의 절반은 누적 패턴이에요. 합은 0에서 시작해 더하고, 곱은 1에서 시작해 곱하고, 개수는 조건을 만족할 때만 1씩 늘려요. 초기값을 잘못 고르면(곱을 0에서 시작하면) 결과가 통째로 무너지니, '아무것도 누적하지 않은 상태의 값'이 무엇인지 먼저 생각하세요.",
          "최댓값·최솟값 찾기도 누적의 친척이에요. 첫 번째 값을 기준으로 삼고, 더 큰 값을 만날 때마다 교체해요. 평균은 합과 개수를 함께 누적한 뒤 마지막에 나누는 조합 패턴이죠. 패턴을 알아보면 새 문제도 익숙하게 보여요.",
        ],
        code: {
          title: "합·개수·평균 한 번에",
          code: `#include <stdio.h>

int main(void) {
    int sum = 0, count = 0;
    for (int i = 1; i <= 100; i++) {
        if (i % 7 == 0) {
            sum += i;
            count++;
        }
    }
    printf("7의 배수 %d개, 합 %d, 평균 %.1f\\n",
           count, sum, (double)sum / count);
    return 0;
}`,
        },
      },
      {
        heading: "종료 조건 설계하기",
        body: [
          "반복문이 끝나려면 조건이 거짓이 되는 길이 반드시 있어야 해요. 횟수가 정해진 for문은 증감이 그 길을 만들고, 입력 주도 while문은 종료 신호(0, -1, EOF)가 그 역할을 해요. 무한 반복이 생겼다면 '조건을 거짓으로 만드는 코드가 어디인가'를 먼저 찾으세요.",
          "continue를 쓸 때는 증감 코드가 건너뛰어지지 않는지 확인하세요. while문에서 continue 아래에 i++가 있으면 무한 반복이 되기 쉬워요. for문은 증감이 머리 부분에 있어 이 사고가 적다는 것도 for문을 선호하는 이유 중 하나예요.",
        ],
        diagram: "loop",
      },
      {
        heading: "중첩 반복과 실행 횟수 감각",
        body: [
          "반복문 안에 반복문이 있으면 실행 횟수는 곱셈으로 늘어나요. 바깥 100번 × 안쪽 100번이면 본문은 10,000번 실행돼요. 구구단처럼 작은 규모는 문제없지만, 데이터가 커지면 이 곱셈이 성능을 결정해요. 알고리즘의 시간 복잡도라는 개념이 여기서 출발해요.",
          "중첩 반복을 설계할 때는 바깥 변수가 '행', 안쪽 변수가 '열'이라고 생각하면 표·패턴·2차원 배열 문제가 한결 쉬워져요. 안쪽 반복의 범위가 바깥 변수에 따라 달라지는 삼각형 패턴도 이 관점에서 수식을 세울 수 있어요.",
        ],
        code: {
          title: "실행 횟수 세기",
          code: `#include <stdio.h>

int main(void) {
    int count = 0;
    for (int i = 0; i < 10; i++)
        for (int j = 0; j < 10; j++)
            count++;
    printf("본문 실행: %d번\\n", count);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "경계 off-by-one",
        desc: "i < 5와 i <= 5는 실행 횟수가 하나 차이 나요. 배열에서는 범위 초과로 이어져요.",
        fix: "작은 값으로 횟수를 손으로 세어 확인하세요",
      },
      {
        title: "continue 뒤 증감 누락",
        desc: "while문에서 continue가 i++를 건너뛰면 무한 반복이 돼요.",
        fix: "증감을 continue보다 앞에 두거나 for문을 쓰세요",
      },
      {
        title: "중첩에서 같은 변수 재사용",
        desc: "안쪽과 바깥쪽이 같은 i를 쓰면 바깥 반복이 망가져요.",
        fix: "i, j, k처럼 단계마다 다른 변수를 쓰세요",
      },
    ],
    extraCici: [
      "누적 패턴은 요리 레시피와 같아. 합은 빈 그릇(0), 곱은 1에서 시작하는 것만 기억하면 팩토리얼도, 평균도, 개수 세기도 같은 틀로 풀려.",
      "종료 신호로 0을 쓰는 패턴은 '센티넬 값'이라고 불러. 실제 데이터와 겹치지 않는 값을 신호로 정하는 게 핵심이야. 점수 입력이라면 -1이 좋은 센티넬이지.",
      "피라미드 같은 패턴 문제는 수식 세우기가 8할이야. 행마다 공백 몇 개, 별 몇 개인지 표로 적어 보면 코드가 저절로 따라와.",
      "중첩 반복의 실행 횟수를 세는 감각은 나중에 알고리즘 공부에서 큰 자산이 돼. 100×100=10,000, 1000×1000=백만이라는 곱셈 감각을 지금 몸에 익혀 두자.",
      "무한 반복에 빠지면 당황하지 말고 조건 변수가 실제로 변하는지 printf로 찍어 봐. 변하지 않는 변수가 범인이야.",
    ],
    extraSummary: [
      "for문은 감소·건너뛰기 등 자유롭게 변형된다",
      "합은 0, 곱은 1에서 누적 시작한다",
      "입력 주도 반복은 종료 신호를 설계해야 한다",
      "break는 가장 안쪽 반복문만 빠져나온다",
      "중첩 반복 실행 횟수는 곱셈으로 늘어난다",
    ],
    exercises: [
      {
        id: "ex2-countdown",
        level: "기초",
        title: "거꾸로 세기",
        task: "for문으로 5부터 1까지 한 줄에 공백으로 구분해 출력하세요.\n\n5 4 3 2 1",
        starter: `#include <stdio.h>

int main(void) {
    // i-- 를 사용하는 for문을 쓰세요

    return 0;
}`,
        stdin: "",
        expected: "5 4 3 2 1",
        hint: "for (int i = 5; i >= 1; i--) 로 돌며 printf(\"%d\", i) 후 마지막이 아니면 공백을 찍거나, \"%d \"로 찍고 다듬어요. 기대 출력은 끝 공백이 없어도 채점 시 다듬어져요.",
        solution: `#include <stdio.h>

int main(void) {
    for (int i = 5; i >= 1; i--) {
        printf("%d", i);
        if (i > 1) printf(" ");
    }
    printf("\\n");
    return 0;
}`,
      },
      {
        id: "ex2-mult3",
        level: "기본",
        title: "3의 배수 합",
        task: "1부터 30까지 중 3의 배수의 합을 출력하세요.\n\n합: 165",
        starter: `#include <stdio.h>

int main(void) {
    int sum = 0;
    // 조건을 만족할 때만 누적하세요

    return 0;
}`,
        stdin: "",
        expected: "합: 165",
        hint: "i % 3 == 0일 때 sum += i; 해요. 3+6+...+30 = 165예요.",
        solution: `#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 30; i++) {
        if (i % 3 == 0) sum += i;
    }
    printf("합: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "ex2-divisors",
        level: "기본",
        title: "약수 모두 출력",
        task: "입력받은 수의 약수를 오름차순으로 공백 구분해 출력하세요. 입력은 18 입니다.\n\n1 2 3 6 9 18",
        starter: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n % i == 0 인 i를 출력하세요

    return 0;
}`,
        stdin: "18",
        expected: "1 2 3 6 9 18",
        hint: "i를 1부터 n까지 돌며 나누어떨어지면 출력해요. 공백 처리는 첫 출력인지 플래그로 구분하면 깔끔해요.",
        solution: `#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int first = 1;
    for (int i = 1; i <= n; i++) {
        if (n % i == 0) {
            if (!first) printf(" ");
            printf("%d", i);
            first = 0;
        }
    }
    printf("\\n");
    return 0;
}`,
      },
      {
        id: "ex2-fibonacci",
        level: "응용",
        title: "피보나치 수열",
        task: "피보나치 수열의 처음 10개 항을 공백으로 구분해 출력하세요. 첫 두 항은 1, 1 입니다.\n\n1 1 2 3 5 8 13 21 34 55",
        starter: `#include <stdio.h>

int main(void) {
    int a = 1, b = 1;
    // 다음 항은 a + b, 그다음을 위해 값을 밀어 주세요

    return 0;
}`,
        stdin: "",
        expected: "1 1 2 3 5 8 13 21 34 55",
        hint: "a를 출력한 뒤 next = a + b; a = b; b = next; 순서로 밀어 주면 돼요.",
        solution: `#include <stdio.h>

int main(void) {
    int a = 1, b = 1;
    for (int i = 0; i < 10; i++) {
        printf("%d", a);
        if (i < 9) printf(" ");
        int next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}`,
      },
      {
        id: "ex2-pyramid",
        level: "도전",
        title: "별 피라미드",
        task: "높이 5의 별 피라미드를 출력하세요.\n\n    *\n   ***\n  *****\n *******\n*********",
        starter: `#include <stdio.h>

int main(void) {
    // 행 i(1~5)에서 공백은 5-i개, 별은 2*i-1개예요

    return 0;
}`,
        stdin: "",
        expected: "    *\n   ***\n  *****\n *******\n*********",
        hint: "바깥 반복이 행, 안쪽 반복 두 개가 공백과 별을 담당해요.",
        solution: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        for (int s = 0; s < 5 - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
      },
    ],
  },
};
