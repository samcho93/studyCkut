// 확장 콘텐츠 F: 11~12챕터
import type { ChapterExpansion } from "./course";

export const EXPANSION_F: Record<string, ChapterExpansion> = {
  ch11: {
    extraGoals: [
      "파일 모드 r, w, a, r+의 차이를 표로 설명할 수 있다",
      "fscanf로 구조화된 데이터를 읽어 처리할 수 있다",
    ],
    extraSlides: [
      {
        title: "파일 모드 총정리",
        bullets: [
          "\"r\" 읽기 전용, 파일이 없으면 NULL",
          "\"w\" 새로 쓰기, 기존 내용은 삭제돼요",
          "\"a\" 이어 쓰기, 끝에 덧붙여요",
          "\"r+\" 읽기와 쓰기 모두 가능해요",
        ],
        diagram: "file",
        cici: "\"w\"는 공책을 새 페이지로 갈아 끼우는 것, \"a\"는 마지막 줄 뒤에 이어 쓰는 거야!",
      },
      {
        title: "구조화 데이터 읽고 쓰기",
        bullets: [
          "fprintf로 \"이름 점수\" 형식으로 저장해요",
          "fscanf(fp, \"%s %d\", name, &score)로 다시 읽어요",
          "읽기에 성공한 항목 수로 종료를 판단해요",
          "CSV 같은 텍스트 형식이 이 원리예요",
        ],
        code: {
          title: "성적 파일 왕복",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("grade.txt", "w");
    fprintf(fp, "씨씨 95\\n민준 88\\n");
    fclose(fp);

    fp = fopen("grade.txt", "r");
    char name[20];
    int score;
    while (fscanf(fp, "%19s %d", name, &score) == 2) {
        printf("%s: %d점\\n", name, score);
    }
    fclose(fp);
    return 0;
}`,
        },
      },
      {
        title: "파일 끝 판단의 정석",
        bullets: [
          "feof만으로 반복 조건을 만들면 한 번 더 읽는 실수가 생겨요",
          "fgets/fscanf의 반환값으로 종료를 판단하세요",
          "읽기 함수가 실패하면 그때가 파일 끝이에요",
          "while (fgets(...) != NULL) 패턴이 정석이에요",
        ],
        code: {
          title: "줄 수 세기",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) {
        count++;
    }
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "텍스트 파일과 이진 파일",
        body: [
          "지금까지 다룬 파일은 사람이 읽을 수 있는 텍스트 파일이에요. 숫자를 fprintf로 쓰면 문자 '9', '5'처럼 글자로 저장돼요. 반면 이진(binary) 모드는 메모리 값을 그대로 저장해서 용량이 작고 빠르지만 사람이 직접 읽기 어려워요. fwrite와 fread로 구조체를 통째로 저장할 때 이진 모드를 써요.",
          "학습 단계에서는 텍스트 파일이 좋아요. 저장 결과를 눈으로 확인할 수 있고, 형식이 단순하거든요. 설정 파일, 로그, CSV 데이터가 모두 텍스트 형식인 이유이기도 해요.",
        ],
      },
      {
        heading: "버퍼링: 왜 fclose가 중요한가",
        body: [
          "파일 쓰기는 매번 디스크에 바로 기록되지 않아요. 버퍼라는 임시 공간에 모아 두었다가 가득 차거나 fclose할 때 한꺼번에 기록해요. 이 덕분에 속도가 빠르지만, fclose 없이 프로그램이 죽으면 버퍼 속 내용이 사라질 수 있어요.",
          "fflush(fp)를 호출하면 버퍼를 강제로 비울 수 있어요. 로그를 실시간으로 남겨야 하는 프로그램에서 쓰죠. 화면 출력 stdout도 버퍼링되어서, 줄바꿈 없이 printf한 내용이 바로 안 보일 수 있어요.",
        ],
        code: {
          title: "이어 쓰기 모드",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("log.txt", "w");
    fprintf(fp, "프로그램 시작\\n");
    fclose(fp);

    fp = fopen("log.txt", "a");
    fprintf(fp, "작업 완료\\n");
    fclose(fp);

    fp = fopen("log.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`,
        },
      },
      {
        heading: "파일 경로와 작업 폴더",
        body: [
          "fopen(\"memo.txt\", ...)처럼 파일 이름만 쓰면 프로그램이 실행되는 작업 폴더를 기준으로 찾아요. \"data/memo.txt\"처럼 상대 경로를 쓰거나 절대 경로를 쓸 수도 있어요. 파일이 안 열릴 때는 경로가 맞는지, 폴더가 존재하는지부터 확인하세요.",
          "이 강좌의 실행 환경은 실행할 때마다 새 공간에서 돌기 때문에 파일이 다음 실행까지 남지 않아요. 그래서 쓰고 바로 읽는 패턴으로 연습해요. 내 컴퓨터에서 같은 코드를 실행하면 파일이 실제로 남는 것을 확인할 수 있어요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "NULL 검사 생략",
        desc: "열기에 실패한 NULL 포인터로 fprintf를 하면 프로그램이 죽어요.",
        fix: "fopen 직후 NULL인지 검사하세요",
      },
      {
        title: "\"w\" 모드로 기존 파일 날리기",
        desc: "\"w\"는 파일을 비우고 새로 써요. 이어 쓰려면 \"a\"가 필요해요.",
        fix: "목적에 맞는 모드를 고르세요",
      },
      {
        title: "fclose 누락",
        desc: "닫지 않으면 버퍼 내용이 기록되지 않을 수 있어요.",
        fix: "열었으면 반드시 fclose로 닫으세요",
      },
    ],
    extraCici: [
      "파일 입출력은 구조체 챕터와 만나면 진짜 프로그램이 돼요. 학생 명단을 구조체 배열로 관리하고 파일에 저장하면, 프로그램을 껐다 켜도 데이터가 남는 주소록이 완성되죠.",
      "읽기 반복문에서는 반환값 검사가 핵심이에요. while (fscanf(...) == 항목수) 패턴을 익혀 두면 파일 끝 처리가 깔끔해져요.",
    ],
    extraSummary: [
      "모드 선택: r 읽기, w 새로 쓰기, a 이어 쓰기",
      "파일 끝은 읽기 함수의 반환값으로 판단한다",
      "버퍼 때문에 fclose가 기록 완료를 보장한다",
    ],
    legacyLevel: "기본",
    legacyIndex: 1,
    legacySolution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("note.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "C언어 공부 중");
    fclose(fp);

    fp = fopen("note.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    fgets(line, sizeof(line), fp);
    fclose(fp);
    printf("메모: %s\\n", line);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "숫자 저장하고 불러오기",
        task: "숫자 42를 num.txt 파일에 쓰고, 다시 읽어서 출력하세요.\n\n읽은 숫자: 42",
        starter: `#include <stdio.h>

int main(void) {
    // 1) "w" 모드로 열어 42를 쓰고 닫으세요

    // 2) "r" 모드로 열어 fscanf로 읽고 출력하세요

    return 0;
}`,
        stdin: "",
        expected: "읽은 숫자: 42",
        hint: "fprintf(fp, \"%d\", 42); 로 쓰고 fscanf(fp, \"%d\", &value); 로 읽으세요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("num.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%d", 42);
    fclose(fp);

    fp = fopen("num.txt", "r");
    if (fp == NULL) return 1;
    int value;
    fscanf(fp, "%d", &value);
    fclose(fp);
    printf("읽은 숫자: %d\\n", value);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "파일 줄 수 세기",
        task: "\"하나\", \"둘\", \"셋\" 세 줄을 lines.txt에 쓰고, 다시 읽으며 줄 수를 세어 출력하세요.\n\n총 3줄",
        starter: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    // "r" 모드로 열어 fgets 반복문으로 줄 수를 세세요

    return 0;
}`,
        stdin: "",
        expected: "총 3줄",
        hint: "while (fgets(line, sizeof(line), fp) != NULL) count++; 패턴을 쓰세요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    fprintf(fp, "하나\\n둘\\n셋\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) {
        count++;
    }
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "응용",
        title: "점수 파일 평균",
        task: "점수 70, 80, 90을 scores.txt에 공백으로 구분해 쓰고, 다시 읽어 평균을 소수점 첫째 자리까지 출력하세요.\n\n평균: 80.0",
        starter: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "70 80 90\\n");
    fclose(fp);

    // fscanf로 세 점수를 읽어 평균을 구하세요

    return 0;
}`,
        stdin: "",
        expected: "평균: 80.0",
        hint: "반복문으로 fscanf(fp, \"%d\", &value); 를 세 번 읽어 합산하세요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    fprintf(fp, "70 80 90\\n");
    fclose(fp);

    fp = fopen("scores.txt", "r");
    int sum = 0, value;
    for (int i = 0; i < 3; i++) {
        fscanf(fp, "%d", &value);
        sum += value;
    }
    fclose(fp);
    printf("평균: %.1f\\n", (double)sum / 3);
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "이어 쓰기 모드 활용",
        task: "\"w\" 모드로 \"첫째 줄\"을 쓰고, \"a\" 모드로 \"둘째 줄\"을 이어 쓴 뒤, 파일 전체를 읽어 출력하세요.\n\n첫째 줄\n둘째 줄",
        starter: `#include <stdio.h>

int main(void) {
    // 1) "w" 모드로 첫째 줄 쓰기

    // 2) "a" 모드로 둘째 줄 이어 쓰기

    // 3) "r" 모드로 읽어 출력하기

    return 0;
}`,
        stdin: "",
        expected: "첫째 줄\n둘째 줄",
        hint: "각 줄 끝에 \\n을 넣어 쓰고, 읽을 때는 fgets로 한 줄씩 printf(\"%s\", line); 하세요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("diary.txt", "w");
    fprintf(fp, "첫째 줄\\n");
    fclose(fp);

    fp = fopen("diary.txt", "a");
    fprintf(fp, "둘째 줄\\n");
    fclose(fp);

    fp = fopen("diary.txt", "r");
    char line[100];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`,
      },
    ],
  },

  ch12: {
    extraGoals: [
      "calloc과 realloc의 용도를 malloc과 구분한다",
      "메모리 누수·이중 해제 등 동적 메모리 실수를 예방한다",
    ],
    extraSlides: [
      {
        title: "calloc과 realloc",
        bullets: [
          "calloc(n, 크기): 0으로 채워진 메모리를 빌려요",
          "realloc(p, 새크기): 빌린 공간을 늘리거나 줄여요",
          "realloc 결과는 임시 변수로 받는 게 안전해요",
          "모두 stdlib.h에 들어 있어요",
        ],
        code: {
          title: "calloc으로 초기화",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = calloc(4, sizeof(int));
    if (arr == NULL) return 1;
    for (int i = 0; i < 4; i++) printf("%d ", arr[i]);
    printf("\\n");
    free(arr);
    return 0;
}`,
        },
      },
      {
        title: "동적 메모리 실수 총정리",
        bullets: [
          "누수: free를 잊어 메모리가 계속 쌓여요",
          "이중 해제: free한 메모리를 또 free하면 오류",
          "해제 후 사용: free 뒤 포인터를 읽으면 위험해요",
          "free 후에는 p = NULL; 로 표시해 두세요",
        ],
        diagram: "heap",
        cici: "빌린 책은 반납하고, 반납한 책은 다시 읽지 않기. 도서관 규칙과 똑같아!",
      },
      {
        title: "다음 단계 로드맵",
        bullets: [
          "자료구조: 연결 리스트, 스택, 큐, 트리",
          "알고리즘: 정렬, 탐색, 재귀 심화",
          "프로젝트: 주소록, 가계부, 숫자 야구 게임",
          "도구: 디버거, Makefile, 버전 관리(Git)",
        ],
        image: "hero",
        cici: "12개 챕터를 완주했어! 이제 작은 프로젝트를 직접 만들어 보는 게 최고의 복습이야.",
      },
    ],
    lecture: [
      {
        heading: "스택과 힙, 두 개의 메모리 영역",
        body: [
          "지역 변수는 스택에 살다가 함수가 끝나면 자동으로 사라져요. 크기가 컴파일할 때 정해지고, 수명이 함수 호출과 묶여 있죠. 반면 malloc으로 빌린 힙 메모리는 free할 때까지 남아 있어요. 함수 밖으로 데이터를 건네거나, 실행 중에 크기가 정해지는 배열을 만들 때 힙이 필요해요.",
          "대신 책임도 따라와요. 스택은 자동 정리되지만 힙은 개발자가 직접 반납해야 해요. 'malloc 한 번에 free 한 번' 짝을 맞추고, 소유권이 누구에게 있는지 명확히 하는 것이 동적 메모리 프로그래밍의 핵심이에요.",
        ],
        diagram: "heap",
      },
      {
        heading: "전처리기와 헤더 파일",
        body: [
          "#include는 다른 파일의 내용을 그 자리에 붙여 넣는 명령이에요. stdio.h에는 printf와 scanf의 원형이, stdlib.h에는 malloc과 free의 원형이 들어 있어요. 원형을 알아야 컴파일러가 호출이 올바른지 검사할 수 있죠.",
          "#define 매크로는 이름 치환이에요. #define MAX 100이라고 쓰면 코드 속 MAX가 컴파일 전에 100으로 바뀌어요. 함수형 매크로 SQUARE(x)는 인자를 괄호로 감싸는 것이 중요해요. SQUARE(1 + 2)가 (1 + 2) * (1 + 2)가 되도록 말이죠. 상수는 const 변수가 타입 검사를 해 줘서 더 안전한 경우가 많아요.",
        ],
        code: {
          title: "매크로 괄호의 중요성",
          code: `#include <stdio.h>
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("SQUARE(3) = %d\\n", SQUARE(3));
    printf("SQUARE(1 + 2) = %d\\n", SQUARE(1 + 2));
    return 0;
}`,
        },
      },
      {
        heading: "종합 프로젝트로 엮기",
        body: [
          "지금까지 배운 조각들을 엮으면 실제 프로그램이 돼요. 구조체로 데이터를 모델링하고, 배열이나 동적 메모리로 모으고, 함수로 기능을 나누고, 파일로 저장하는 거예요. 주소록 프로그램이 대표적인 예예요. 연락처 구조체, 추가·검색·삭제 함수, 파일 저장까지 들어가죠.",
          "프로젝트를 시작할 때는 작게 시작하세요. 먼저 구조체와 출력만, 다음에 입력 추가, 그다음 파일 저장처럼 단계별로 기능을 붙이고 매 단계 실행해 확인하는 거예요. 이 강좌의 실습들이 그 연습 과정이었어요.",
        ],
      },
    ],
    pitfalls: [
      {
        title: "malloc 결과 검사 생략",
        desc: "메모리가 부족하면 malloc은 NULL을 반환해요. 검사 없이 쓰면 프로그램이 죽어요.",
        fix: "malloc 직후 NULL인지 검사하세요",
      },
      {
        title: "free 누락과 이중 해제",
        desc: "반납을 잊으면 누수, 두 번 반납하면 오류예요.",
        fix: "malloc과 free의 짝을 맞추고 free 후 NULL로 표시하세요",
      },
      {
        title: "크기 계산 실수",
        desc: "malloc(n)이 아니라 malloc(sizeof(int) * n)처럼 자료형 크기를 곱해야 해요.",
        fix: "sizeof(자료형) × 개수로 계산하세요",
      },
    ],
    extraCici: [
      "동적 배열 평균 도전 실습은 입력 개수를 먼저 받고 그만큼 메모리를 빌리는 패턴이에요. 실제 프로그램에서 데이터를 읽는 방식과 똑같아요. free까지 잊지 마세요.",
      "졸업 축하해요! C의 뼈대를 한 바퀴 돌았으니, 이제 모르는 코드를 만나도 구조를 읽어낼 수 있을 거예요. 씨씨와의 여행은 여기까지지만, 코딩 여행은 이제 시작이에요.",
    ],
    extraSummary: [
      "calloc은 0 초기화, realloc은 크기 조절",
      "누수·이중 해제·해제 후 사용을 피한다",
      "다음 단계는 자료구조와 작은 프로젝트 만들기",
    ],
    legacyLevel: "응용",
    legacyIndex: 3,
    legacySolution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    arr[0] = 1;
    for (int i = 1; i < n; i++) {
        arr[i] = arr[i - 1] * 2;
    }
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`,
    exercises: [
      {
        id: "e1",
        level: "기초",
        title: "동적 배열에 제곱 채우기",
        task: "입력으로 주어지는 n(입력 칸: 5)만큼 int 배열을 malloc으로 만들고, 각 칸에 인덱스의 제곱(0, 1, 4, 9, 16)을 채워 출력하세요. free도 잊지 마세요.\n\n0 1 4 9 16",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // arr[i] = i * i 로 채우고 출력하세요

    free(arr);
    return 0;
}`,
        stdin: "5",
        expected: "0 1 4 9 16",
        hint: "채우는 반복문과 출력하는 반복문을 나누면 깔끔해요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    for (int i = 0; i < n; i++) {
        arr[i] = i * i;
    }
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], i < n - 1 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`,
      },
      {
        id: "e2",
        level: "기본",
        title: "calloc으로 0 채우기",
        task: "calloc으로 int 4칸을 빌려 초기값이 모두 0인지 출력해 확인하세요.\n\n0 0 0 0",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // calloc(4, sizeof(int))로 메모리를 빌리세요

    // 네 칸을 출력하고 free하세요
    return 0;
}`,
        stdin: "",
        expected: "0 0 0 0",
        hint: "malloc과 달리 calloc은 메모리를 0으로 채워 줘요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = calloc(4, sizeof(int));
    if (arr == NULL) return 1;
    for (int i = 0; i < 4; i++) {
        printf("%d%s", arr[i], i < 3 ? " " : "\\n");
    }
    free(arr);
    return 0;
}`,
      },
      {
        id: "e3",
        level: "기본",
        title: "매크로로 제곱 구하기",
        task: "#define으로 SQUARE(x) 매크로를 정의하고 9의 제곱을 출력하세요. 인자는 괄호로 감싸야 해요.\n\n9의 제곱: 81",
        starter: `#include <stdio.h>
// SQUARE(x) 매크로를 정의하세요

int main(void) {
    printf("9의 제곱: %d\\n", SQUARE(9));
    return 0;
}`,
        stdin: "",
        expected: "9의 제곱: 81",
        hint: "#define SQUARE(x) ((x) * (x)) 처럼 전체와 인자를 괄호로 감싸세요.",
        solution: `#include <stdio.h>
#define SQUARE(x) ((x) * (x))

int main(void) {
    printf("9의 제곱: %d\\n", SQUARE(9));
    return 0;
}`,
      },
      {
        id: "e4",
        level: "도전",
        title: "동적 배열 평균 구하기",
        task: "입력으로 개수 n과 n개의 정수(입력 칸: 4 10 20 30 40)가 주어집니다. n만큼 동적 배열을 만들어 값을 저장하고 평균을 소수점 첫째 자리까지 출력하세요.\n\n평균: 25.0",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    // n개의 정수를 읽어 arr에 저장하고 합을 구하세요

    // 평균을 출력하고 free하세요
    return 0;
}`,
        stdin: "4 10 20 30 40",
        expected: "평균: 25.0",
        hint: "scanf(\"%d\", &arr[i]); 로 배열 칸에 바로 입력받을 수 있어요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *arr = malloc(sizeof(int) * n);
    if (arr == NULL) return 1;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
        sum += arr[i];
    }
    printf("평균: %.1f\\n", (double)sum / n);
    free(arr);
    return 0;
}`,
      },
    ],
  },
};
