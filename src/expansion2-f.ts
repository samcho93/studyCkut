// 2배 확장 콘텐츠 F: 11~12챕터 (하위 개념 슬라이드 9장, 강의 3절, 실습 5개씩 추가)
import type { ChapterExpansion2 } from "./course";

export const EXPANSION2_F: Record<string, ChapterExpansion2> = {
  ch11: {
    extraGoals: [
      "fprintf와 fscanf로 형식 맞춰 저장·복원할 수 있다",
      "fgets로 파일의 줄을 안전하게 읽을 수 있다",
      "feof를 루프 조건으로 쓰면 안 되는 이유를 안다",
      "fwrite와 fread로 구조체를 이진 저장할 수 있다",
    ],
    extraSlides: [
      {
        title: "파일 모드 심화",
        bullets: [
          "\"r\" 읽기, \"w\" 새로 쓰기, \"a\" 이어 쓰기",
          "\"r+\"는 읽고 쓰기, 파일이 있어야 해요",
          "\"rb\", \"wb\"는 이진 모드예요",
          "모드 선택이 기존 데이터 운명을 정해요",
        ],
        diagram: "file",
      },
      {
        title: "fprintf와 fscanf",
        bullets: [
          "printf와 같은 서식으로 파일에 써요",
          "fscanf로 같은 형식으로 읽어 와요",
          "저장 형식과 읽기 형식을 짝 맞춰야 해요",
          "점수·기록 저장의 기본 패턴이에요",
        ],
        code: {
          title: "fprintf.c",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("score.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%s %d\\n", "씨씨", 100);
    fclose(fp);

    fp = fopen("score.txt", "r");
    char name[20];
    int score;
    fscanf(fp, "%s %d", name, &score);
    fclose(fp);
    printf("%s %d점\\n", name, score);
    return 0;
}`,
        },
      },
      {
        title: "fgets로 파일 줄 읽기",
        bullets: [
          "한 줄씩 읽어 처리하는 패턴이에요",
          "반환값이 NULL이면 파일 끝이에요",
          "줄 수 세기, 검색에 바로 응용돼요",
          "버퍼보다 긴 줄은 나눠 읽혀요",
        ],
        code: {
          title: "read_lines.c",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("memo.txt", "w");
    fprintf(fp, "첫째 줄\\n둘째 줄\\n셋째 줄\\n");
    fclose(fp);

    fp = fopen("memo.txt", "r");
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) count++;
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`,
        },
      },
      {
        title: "fgetc와 fputc: 한 글자씩",
        bullets: [
          "파일을 문자 단위로 복사·변환해요",
          "반환형은 int, EOF와 비교해요",
          "대문자 변환 같은 처리에 어울려요",
          "버퍼링 덕분에 생각보다 빨라요",
        ],
        code: {
          title: "copy_upper.c",
          code: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    FILE *fp = fopen("abc.txt", "w");
    fputs("hello", fp);
    fclose(fp);

    fp = fopen("abc.txt", "r");
    int ch;
    while ((ch = fgetc(fp)) != EOF) putchar(toupper(ch));
    fclose(fp);
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "feof의 함정",
        bullets: [
          "feof는 '끝을 읽으려다 실패한 뒤' 참이 돼요",
          "while (!feof(fp)) 패턴은 한 번 더 돌아요",
          "읽기 함수의 반환값으로 종료를 판단하세요",
          "파일 입출력 단골 버그 1위예요",
        ],
        cici: "feof는 '이미 끝을 만났는가'를 알려줄 뿐, '다음이 끝인가'는 몰라. 읽기 반환값을 검사하는 게 정석이야!",
      },
      {
        title: "파일 위치: fseek와 ftell",
        bullets: [
          "fseek로 읽기 위치를 옮길 수 있어요",
          "ftell은 현재 위치를 알려 줘요",
          "파일 크기는 끝으로 이동해 잴 수 있어요",
          "이진 파일에서 레코드 접근에 써요",
        ],
        code: {
          title: "file_size.c",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("data.txt", "w");
    fputs("1234567890", fp);
    fclose(fp);

    fp = fopen("data.txt", "r");
    fseek(fp, 0, SEEK_END);
    long size = ftell(fp);
    fclose(fp);
    printf("파일 크기: %ld바이트\\n", size);
    return 0;
}`,
        },
      },
      {
        title: "이진 저장: fwrite와 fread",
        bullets: [
          "구조체를 통째로 저장하고 불러와요",
          "텍스트보다 빠르고 정확해요",
          "사람이 읽을 수 없는 형식이에요",
          "패딩 때문에 환경이 바뀌면 주의가 필요해요",
        ],
        code: {
          title: "binary.c",
          code: `#include <stdio.h>

struct Student { char name[20]; int score; };

int main(void) {
    struct Student s = {"씨씨", 100};
    FILE *fp = fopen("student.bin", "wb");
    fwrite(&s, sizeof(s), 1, fp);
    fclose(fp);

    struct Student loaded;
    fp = fopen("student.bin", "rb");
    fread(&loaded, sizeof(loaded), 1, fp);
    fclose(fp);
    printf("%s %d점\\n", loaded.name, loaded.score);
    return 0;
}`,
        },
      },
      {
        title: "파일 삭제와 이름 바꾸기",
        bullets: [
          "remove로 파일을 지워요",
          "rename으로 이름을 바꿔요",
          "성공하면 0, 실패하면 0이 아닌 값을 반환해요",
          "임시 파일 정리에 쓰여요",
        ],
        code: {
          title: "remove_file.c",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("temp.txt", "w");
    fputs("임시", fp);
    fclose(fp);
    if (remove("temp.txt") == 0) printf("삭제 완료\\n");
    return 0;
}`,
        },
      },
      {
        title: "오류 처리: perror",
        bullets: [
          "perror는 실패 이유를 메시지로 보여 줘요",
          "fopen 실패 직후 호출해야 정확해요",
          "사용자가 원인을 알 수 있게 해 줘요",
          "return 1과 짝을 이루는 패턴이에요",
        ],
        code: {
          title: "perror.c",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("없는파일.txt", "r");
    if (fp == NULL) {
        perror("파일 열기 실패");
        return 1;
    }
    fclose(fp);
    return 0;
}`,
        },
      },
    ],
    lecture: [
      {
        heading: "스트림: 파일과 화면의 공통점",
        body: [
          "C의 입출력은 스트림이라는 추상화로 통일돼 있어요. 키보드(stdin), 화면(stdout), 파일이 모두 같은 방식으로 읽고 써지죠. 그래서 fprintf의 첫 인자만 바꾸면 화면 출력이 파일 출력으로 바뀌고, fgets의 스트림만 바꾸면 키보드 입력이 파일 읽기로 바뀌어요.",
          "스트림에는 버퍼가 있어서 데이터가 모였다가 한 번에 이동해요. fclose가 중요한 이유도 버퍼에 남은 데이터를 파일에 확실히 써 넣기 때문이에요. 프로그램을 강제 종료하면 버퍼 내용이 사라질 수 있어요.",
        ],
        diagram: "file",
      },
      {
        heading: "텍스트 저장 vs 이진 저장",
        body: [
          "텍스트 저장은 사람이 읽고 고칠 수 있지만, 숫자를 글자로 바꾸는 변환 비용이 들고 정밀도가 떨어질 수 있어요. 이진 저장은 메모리 모습을 그대로 저장해 빠르고 정확하지만, 사람이 읽을 수 없고 구조체 패딩 같은 환경 차이에 민감해요.",
          "설정 파일이나 로그는 텍스트, 대량의 숫자 데이터나 게임 세이브는 이진이 어울려요. 어느 쪽이든 저장 형식과 읽기 형식을 정확히 짝 맞추는 것이 핵심이고, 형식이 바뀌면 옛 파일을 읽지 못하는 문제도 설계에 포함해야 해요.",
        ],
        code: {
          title: "배열 이진 저장",
          code: `#include <stdio.h>

int main(void) {
    int data[] = {10, 20, 30, 40, 50};
    FILE *fp = fopen("nums.bin", "wb");
    fwrite(data, sizeof(int), 5, fp);
    fclose(fp);

    int loaded[5];
    fp = fopen("nums.bin", "rb");
    fread(loaded, sizeof(int), 5, fp);
    fclose(fp);
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += loaded[i];
    printf("합: %d\\n", sum);
    return 0;
}`,
        },
      },
      {
        heading: "파일 오류 처리 설계",
        body: [
          "파일 작업은 실패할 수 있는 일의 대표예요. 파일이 없거나, 권한이 없거나, 디스크가 가득 찰 수 있죠. 그래서 fopen 반환값 검사는 선택이 아니라 필수이고, 실패 시 perror로 이유를 알리고 정리 후 종료하는 흐름을 몸에 익혀야 해요.",
          "읽기 루프는 읽기 함수의 반환값으로 종료를 판단하세요. fgets가 NULL을, fscanf가 EOF를, fread가 기대보다 적은 개수를 반환하는 순간이 파일 끝이에요. feof는 원인을 구분할 때만 보조로 쓰는 것이 올바른 사용법이에요.",
        ],
        code: {
          title: "안전한 읽기 루프",
          code: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("nums.txt", "w");
    fprintf(fp, "10 20 30 40\\n");
    fclose(fp);

    fp = fopen("nums.txt", "r");
    if (fp == NULL) { perror("열기 실패"); return 1; }
    int n, sum = 0;
    while (fscanf(fp, "%d", &n) == 1) sum += n;
    fclose(fp);
    printf("합: %d\\n", sum);
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "feof로 루프 조건",
        desc: "while (!feof(fp))는 마지막 데이터를 두 번 처리하기 쉬워요.",
        fix: "읽기 함수의 반환값으로 종료를 판단하세요",
      },
      {
        title: "텍스트·이진 모드 혼동",
        desc: "이진 데이터를 텍스트 모드로 열면 일부 환경에서 변환이 일어나요.",
        fix: "이진 데이터는 \"rb\"/\"wb\"로 여세요",
      },
      {
        title: "상대 경로 착각",
        desc: "파일은 실행 위치(작업 폴더) 기준으로 열려요. 소스 위치가 아니에요.",
        fix: "작업 폴더를 확인하고 경로를 맞추세요",
      },
    ],
    extraCici: [
      "스트림 개념을 잡으면 화면·키보드·파일이 한 가족으로 보여. printf와 fprintf, scanf와 fscanf가 짝인 이유가 그거야.",
      "feof 함정은 정말 많은 초보자가 빠져. '읽기 반환값 검사'라는 정석 패턴만 몸에 익히면 파일 읽기가 안정돼.",
      "이진 저장은 빠르지만 패딩 문제로 다른 환경에서 깨질 수 있어. 오래 보관할 데이터는 텍스트 형식이 안전할 때가 많아.",
      "perror로 실패 이유를 보여 주는 건 사용자를 위한 배려야. '파일 없음'과 '권한 없음'은 대처법이 완전히 다르거든.",
      "파일을 열었으면 닫는 것까지가 한 세트야. fclose를 빠뜨리면 버퍼 데이터가 사라질 수 있어. 열고-검사하고-쓰고-닫는 네 박자를 외워 두자.",
    ],
    extraSummary: [
      "스트림 추상화로 화면·키보드·파일을 같은 방식으로 다룬다",
      "fprintf/fscanf는 저장·읽기 형식을 짝 맞춘다",
      "읽기 종료는 반환값으로 판단하고 feof에 의존하지 않는다",
      "fwrite/fread로 구조체를 이진 저장할 수 있다",
      "fopen 실패는 perror로 알리고 정리 후 종료한다",
    ],
    exercises: [
      {
        id: "ex2-filewrite",
        level: "기초",
        title: "파일에 쓰고 다시 읽기",
        task: "\"hello.txt\" 파일에 \"안녕 파일!\"을 쓰고, 다시 열어 읽은 내용을 출력하세요.\n\n안녕 파일!",
        starter: `#include <stdio.h>

int main(void) {
    // "w"로 열어 쓰고 닫은 뒤, "r"로 열어 fgets로 읽으세요

    return 0;
}`,
        stdin: "",
        expected: "안녕 파일!",
        hint: "쓰기 후 fclose, 읽기 모드로 다시 열어 fgets로 읽어 출력해요. 개행까지 저장했다면 출력에 그대로 포함돼요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("hello.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "안녕 파일!\\n");
    fclose(fp);

    fp = fopen("hello.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    fgets(line, sizeof(line), fp);
    fclose(fp);
    printf("%s", line);
    return 0;
}`,
      },
      {
        id: "ex2-filescore",
        level: "기본",
        title: "점수 저장하고 복원",
        task: "\"score2.txt\"에 이름과 점수를 \"씨씨 100\" 형식으로 저장하고, fscanf로 읽어 아래처럼 출력하세요.\n\n씨씨의 점수: 100점",
        starter: `#include <stdio.h>

int main(void) {
    // fprintf로 저장하고 fscanf로 읽으세요

    return 0;
}`,
        stdin: "",
        expected: "씨씨의 점수: 100점",
        hint: "저장 형식 \"%s %d\"와 읽기 형식을 똑같이 맞춰요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("score2.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%s %d\\n", "씨씨", 100);
    fclose(fp);

    fp = fopen("score2.txt", "r");
    if (fp == NULL) return 1;
    char name[20];
    int score;
    fscanf(fp, "%s %d", name, &score);
    fclose(fp);
    printf("%s의 점수: %d점\\n", name, score);
    return 0;
}`,
      },
      {
        id: "ex2-filelines",
        level: "기본",
        title: "파일 줄 수 세기 심화",
        task: "\"lines.txt\"에 네 줄을 쓰고, fgets 루프로 줄 수를 세어 출력하세요.\n\n총 4줄",
        starter: `#include <stdio.h>

int main(void) {
    // 네 줄을 쓴 뒤 while (fgets(...) != NULL) 로 세세요

    return 0;
}`,
        stdin: "",
        expected: "총 4줄",
        hint: "fgets 반환값이 NULL이 아닐 때까지 세는 것이 정석 패턴이에요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("lines.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "하나\\n둘\\n셋\\n넷\\n");
    fclose(fp);

    fp = fopen("lines.txt", "r");
    if (fp == NULL) return 1;
    char line[100];
    int count = 0;
    while (fgets(line, sizeof(line), fp) != NULL) count++;
    fclose(fp);
    printf("총 %d줄\\n", count);
    return 0;
}`,
      },
      {
        id: "ex2-filewords",
        level: "응용",
        title: "파일 속 숫자 합계",
        task: "\"nums2.txt\"에 5 10 15 20 25를 저장하고, fscanf 루프로 모두 읽어 합을 출력하세요.\n\n합: 75",
        starter: `#include <stdio.h>

int main(void) {
    // while (fscanf(fp, "%d", &n) == 1) 패턴을 쓰세요

    return 0;
}`,
        stdin: "",
        expected: "합: 75",
        hint: "fscanf가 1을 반환하는 동안 읽힌 숫자를 누적해요.",
        solution: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("nums2.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "5 10 15 20 25\\n");
    fclose(fp);

    fp = fopen("nums2.txt", "r");
    if (fp == NULL) return 1;
    int n, sum = 0;
    while (fscanf(fp, "%d", &n) == 1) sum += n;
    fclose(fp);
    printf("합: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "ex2-filebinary",
        level: "도전",
        title: "구조체 이진 저장",
        task: "struct Book { char title[30]; int price; } 변수에 {\"C언어 입문\", 25000}을 담아 \"book.bin\"에 fwrite로 저장하고, fread로 불러와 출력하세요.\n\nC언어 입문: 25000원",
        starter: `#include <stdio.h>

struct Book { char title[30]; int price; };

int main(void) {
    // "wb"로 fwrite, "rb"로 fread 하세요

    return 0;
}`,
        stdin: "",
        expected: "C언어 입문: 25000원",
        hint: "fwrite(&book, sizeof(book), 1, fp); 와 fread(&loaded, sizeof(loaded), 1, fp); 가 짝이에요.",
        solution: `#include <stdio.h>

struct Book { char title[30]; int price; };

int main(void) {
    struct Book book = {"C언어 입문", 25000};
    FILE *fp = fopen("book.bin", "wb");
    if (fp == NULL) return 1;
    fwrite(&book, sizeof(book), 1, fp);
    fclose(fp);

    struct Book loaded;
    fp = fopen("book.bin", "rb");
    if (fp == NULL) return 1;
    fread(&loaded, sizeof(loaded), 1, fp);
    fclose(fp);
    printf("%s: %d원\\n", loaded.title, loaded.price);
    return 0;
}`,
      },
    ],
  },
  ch12: {
    extraGoals: [
      "동적 문자열을 만들고 해제할 수 있다",
      "realloc으로 배열을 안전하게 키울 수 있다",
      "연결 리스트를 동적 메모리로 완성할 수 있다",
      "메모리 소유권 개념을 설명할 수 있다",
    ],
    extraSlides: [
      {
        title: "malloc 실패 검사 심화",
        bullets: [
          "메모리가 부족하면 malloc은 NULL을 반환해요",
          "검사 없이 쓰면 그 자리에서 죽어요",
          "할당 직후 검사가 습관이어야 해요",
          "실패 시 정리하고 종료하는 흐름을 만들어요",
        ],
        code: {
          title: "malloc_check.c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 5);
    if (a == NULL) {
        printf("메모리 부족\\n");
        return 1;
    }
    for (int i = 0; i < 5; i++) a[i] = (i + 1) * 10;
    printf("합: %d\\n", a[0] + a[1] + a[2] + a[3] + a[4]);
    free(a);
    return 0;
}`,
        },
      },
      {
        title: "동적 문자열 만들기",
        bullets: [
          "길이에 딱 맞는 메모리를 할당해요",
          "널 문자 자리 +1을 잊지 마세요",
          "strcpy로 내용을 복사해요",
          "다 쓰면 free로 해제해요",
        ],
        code: {
          title: "dyn_string.c",
          code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "씨씨";
    char *copy = malloc(strlen(src) + 1);
    if (copy == NULL) return 1;
    strcpy(copy, src);
    printf("복사본: %s\\n", copy);
    free(copy);
    return 0;
}`,
        },
      },
      {
        title: "realloc으로 키우기",
        bullets: [
          "기존 내용을 유지하며 크기를 바꿔요",
          "새 포인터로 받아 실패에 대비해요",
          "실패하면 원래 메모리는 그대로예요",
          "동적 배열 성장의 핵심 도구예요",
        ],
        code: {
          title: "realloc.c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 3);
    if (a == NULL) return 1;
    a[0] = 1; a[1] = 2; a[2] = 3;
    int *b = realloc(a, sizeof(int) * 5);
    if (b == NULL) { free(a); return 1; }
    a = b;
    a[3] = 4; a[4] = 5;
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += a[i];
    printf("합: %d\\n", sum);
    free(a);
    return 0;
}`,
        },
      },
      {
        title: "2차원 동적 배열",
        bullets: [
          "행 포인터 배열을 먼저 할당해요",
          "각 행을 따로 할당해요",
          "해제는 행부터 거꾸로 해요",
          "행마다 길이가 달라도 돼요",
        ],
        code: {
          title: "dyn_2d.c",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows = 2, cols = 3;
    int **m = malloc(sizeof(int *) * rows);
    if (m == NULL) return 1;
    for (int i = 0; i < rows; i++) {
        m[i] = malloc(sizeof(int) * cols);
        for (int j = 0; j < cols; j++) m[i][j] = i * cols + j + 1;
    }
    printf("m[1][2] = %d\\n", m[1][2]);
    for (int i = 0; i < rows; i++) free(m[i]);
    free(m);
    return 0;
}`,
        },
      },
      {
        title: "연결 리스트 완성",
        bullets: [
          "노드를 malloc으로 만들어 연결해요",
          "머리 포인터가 리스트의 시작이에요",
          "순회하며 값을 읽고, 끝나면 전부 해제해요",
          "자료구조 공부의 본격적인 시작이에요",
        ],
        code: {
          title: "linked_list.c",
          code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    for (int i = 3; i >= 1; i--) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = i * 10;
        node->next = head;
        head = node;
    }
    struct Node *p = head;
    while (p != NULL) {
        printf("%d ", p->value);
        struct Node *tmp = p;
        p = p->next;
        free(tmp);
    }
    printf("\\n");
    return 0;
}`,
        },
      },
      {
        title: "메모리 누수 탐지 습관",
        bullets: [
          "malloc과 free의 짝을 코드에서 세어 보세요",
          "함수가 반환하기 전에 해제를 확인해요",
          "포인터를 잃어버리기 전에 해제하세요",
          "Valgrind 같은 도구로 검사할 수 있어요",
        ],
        diagram: "heap",
      },
      {
        title: "매크로 함수 주의점",
        bullets: [
          "#define SQUARE(x) ((x) * (x)) 처럼 괄호를 쳐요",
          "인자가 두 번 평가될 수 있어요",
          "SQUARE(i++)는 예상과 다르게 동작해요",
          "가능하면 진짜 함수를 쓰세요",
        ],
        code: {
          title: "macro_fn.c",
          code: `#include <stdio.h>
#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main(void) {
    printf("큰 값: %d\\n", MAX(10, 25));
    return 0;
}`,
        },
      },
      {
        title: "헤더 가드",
        bullets: [
          "헤더가 두 번 포함되는 것을 막아요",
          "#ifndef, #define, #endif 조합이에요",
          "자기 헤더 파일을 만들 때 필수예요",
          "#pragma once도 널리 쓰여요",
        ],
        code: {
          title: "guard_demo.c",
          code: `#include <stdio.h>
#define PI 3.14159265

int main(void) {
    double r = 2.0;
    printf("원 넓이: %.2f\\n", PI * r * r);
    return 0;
}`,
        },
      },
      {
        title: "종합 프로젝트 확장 설계",
        bullets: [
          "성적 관리를 동적 배열로 키울 수 있어요",
          "파일 저장으로 데이터를 영속화해요",
          "구조체·함수·포인터가 모두 동원돼요",
          "작게 시작해 기능을 하나씩 붙이세요",
        ],
        diagram: "heap",
      },
    ],
    lecture: [
      {
        heading: "힙 관리와 소유권",
        body: [
          "동적 메모리의 핵심 질문은 '누가 해제할 책임이 있는가'예요. malloc한 쪽이 free까지 책임지는 것이 기본이고, 함수에서 할당한 메모리를 반환하면 호출한 쪽으로 책임이 넘어가요. 이 약속을 문서화하지 않으면 누수와 이중 해제가 생겨요.",
          "해제한 뒤에는 포인터에 NULL을 넣어 두는 습관이 좋아요. 실수로 다시 free해도 free(NULL)은 안전하고, 역참조하면 즉시 알아챌 수 있거든요. 소유권을 의식하는 설계는 C를 넘어 모든 시스템 프로그래밍의 기본기예요.",
        ],
        diagram: "heap",
      },
      {
        heading: "연결 리스트 완성하기",
        body: [
          "연결 리스트는 노드 삽입이 머리에서 O(1)로 끝나는 대신, 원하는 위치를 찾으려면 처음부터 따라가야 해요. 배열과 정반대의 장단점이죠. 어떤 자료구조를 고를지는 '어떤 연산이 잦은가'로 결정돼요.",
          "리스트를 해제할 때는 다음 노드 주소를 먼저 저장하고 현재 노드를 해제해야 해요. 순서를 바꾸면 다음 노드를 잃어버려 누수가 생겨요. 이 패턴은 트리·그래프 같은 구조에서도 반복 등장해요.",
        ],
        code: {
          title: "리스트에 값 찾기",
          code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    int values[] = {30, 20, 10};
    for (int i = 0; i < 3; i++) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = values[i];
        node->next = head;
        head = node;
    }
    int target = 20, found = 0;
    for (struct Node *p = head; p != NULL; p = p->next)
        if (p->value == target) found = 1;
    printf("%d %s\\n", target, found ? "찾았어요" : "없어요");
    while (head != NULL) {
        struct Node *tmp = head;
        head = head->next;
        free(tmp);
    }
    return 0;
}`,
        },
      },
      {
        heading: "다음 단계 심화 로드맵",
        body: [
          "여기까지 왔다면 C의 핵심 문법은 모두 만난 거예요. 다음은 자료구조(스택, 큐, 해시 테이블, 트리), 알고리즘(정렬, 탐색, 재귀 심화), 시스템 프로그래밍(파일·프로세스·네트워크) 순서로 넓혀 가면 좋아요. 각 주제가 이 강좌의 챕터들과 연결돼 있어요.",
          "작은 프로젝트를 완성하는 경험이 가장 큰 스승이에요. 성적 관리에 파일 저장을 붙이고, 동적 배열로 키우고, 정렬과 검색을 추가해 보세요. 막힐 때마다 이 강좌의 해당 챕터로 돌아와 복습하면 지식이 단단해져요. 씨씨와의 여행은 여기서 졸업이지만, 프로그래밍 여행은 이제 시작이에요.",
        ],
        code: {
          title: "졸업 인사",
          code: `#include <stdio.h>

int main(void) {
    const char *topics[] = {"자료구조", "알고리즘", "시스템", "프로젝트"};
    for (int i = 0; i < 4; i++)
        printf("%d. %s\\n", i + 1, topics[i]);
    printf("씨씨와 함께한 C언어 여행, 졸업 축하해요!\\n");
    return 0;
}`,
        },
      },
    ],
    pitfalls: [
      {
        title: "realloc 결과 덮어쓰기",
        desc: "a = realloc(a, ...)가 실패하면 원래 주소를 잃어 누수가 생겨요.",
        fix: "임시 포인터로 받아 검사한 뒤 대입하세요",
      },
      {
        title: "매크로 인자 중복 평가",
        desc: "MAX(i++, j)처럼 부작용 있는 인자는 두 번 실행될 수 있어요.",
        fix: "매크로에는 부작용 없는 식만 넘기세요",
      },
      {
        title: "해제 후 포인터 재사용",
        desc: "free한 포인터를 다시 쓰면 정의되지 않은 동작이에요.",
        fix: "해제 후 NULL을 넣어 두세요",
      },
    ],
    extraCici: [
      "소유권 개념은 C의 심장이야. '이 메모리는 누가 해제하지?'라는 질문에 항상 답할 수 있으면 동적 메모리 버그의 대부분을 피할 수 있어.",
      "연결 리스트를 완성한 지금, 자료구조의 문이 열렸어. 스택과 큐는 연결 리스트의 변형이고, 트리는 노드에 자식이 두 개 달린 형태야. 전부 오늘 배운 패턴의 확장이지.",
      "realloc은 편리하지만 실패 처리를 빼먹기 쉬워. 임시 포인터 패턴을 몸에 익히면 안전하게 배열을 키울 수 있어.",
      "매크로 함수는 타입 검사가 없고 인자가 중복 평가돼. 공부용으로는 좋지만, 실전에서는 static inline 함수 같은 안전한 대안을 쓰게 될 거야.",
      "졸업 프로젝트로 성적 관리 프로그램을 파일 저장까지 완성해 봐. 12챕터의 모든 개념이 한 프로그램에 모이는 경험을 하면 자신감이 확 붙을 거야.",
    ],
    extraSummary: [
      "malloc 결과는 반드시 NULL 검사한다",
      "동적 문자열은 길이 + 1만큼 할당한다",
      "realloc은 임시 포인터로 받아 실패에 대비한다",
      "연결 리스트는 노드 할당·연결·해제의 반복이다",
      "메모리 소유권, 즉 해제 책임을 항상 정해 둔다",
    ],
    exercises: [
      {
        id: "ex2-dynsum",
        level: "기초",
        title: "동적 배열 합 구하기",
        task: "malloc으로 int 4개 공간을 할당해 10, 20, 30, 40을 채우고 합을 출력한 뒤 free하세요.\n\n합: 100",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // malloc, NULL 검사, 채우기, 합, free 순서로 작성하세요

    return 0;
}`,
        stdin: "",
        expected: "합: 100",
        hint: "int *a = malloc(sizeof(int) * 4); 후 검사하고 값을 채워요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 4);
    if (a == NULL) return 1;
    for (int i = 0; i < 4; i++) a[i] = (i + 1) * 10;
    int sum = 0;
    for (int i = 0; i < 4; i++) sum += a[i];
    printf("합: %d\\n", sum);
    free(a);
    return 0;
}`,
      },
      {
        id: "ex2-dynstr",
        level: "기본",
        title: "동적 문자열 복사",
        task: "\"hello\"를 동적 메모리에 복사해 출력하고 free하세요. 할당 크기는 strlen + 1 입니다.\n\n복사본: hello",
        starter: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "hello";
    // malloc(strlen(src) + 1) 후 strcpy 하세요

    return 0;
}`,
        stdin: "",
        expected: "복사본: hello",
        hint: "널 문자 자리까지 포함해 strlen(src) + 1만큼 할당해요.",
        solution: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    const char *src = "hello";
    char *copy = malloc(strlen(src) + 1);
    if (copy == NULL) return 1;
    strcpy(copy, src);
    printf("복사본: %s\\n", copy);
    free(copy);
    return 0;
}`,
      },
      {
        id: "ex2-realloc",
        level: "기본",
        title: "realloc으로 배열 키우기",
        task: "int 2개 공간에 1, 2를 넣은 뒤 realloc으로 4개로 키워 3, 4를 채우고 모두 출력하세요.\n\n1 2 3 4",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // 임시 포인터로 realloc 결과를 받으세요

    return 0;
}`,
        stdin: "",
        expected: "1 2 3 4",
        hint: "int *b = realloc(a, sizeof(int) * 4); 검사 후 a = b; 해요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(sizeof(int) * 2);
    if (a == NULL) return 1;
    a[0] = 1;
    a[1] = 2;
    int *b = realloc(a, sizeof(int) * 4);
    if (b == NULL) { free(a); return 1; }
    a = b;
    a[2] = 3;
    a[3] = 4;
    for (int i = 0; i < 4; i++) {
        printf("%d", a[i]);
        if (i < 3) printf(" ");
    }
    printf("\\n");
    free(a);
    return 0;
}`,
      },
      {
        id: "ex2-list",
        level: "응용",
        title: "연결 리스트 합 구하기",
        task: "노드 10, 20, 30을 연결 리스트로 만들고 순회하며 합을 출력한 뒤 전부 free하세요.\n\n합: 60",
        starter: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    // 머리부터 노드를 붙이고 순회·해제하세요

    return 0;
}`,
        stdin: "",
        expected: "합: 60",
        hint: "값을 거꾸로(30, 20, 10) 머리 삽입하면 10, 20, 30 순서가 돼요. 해제할 때는 다음 주소를 먼저 저장해요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

int main(void) {
    struct Node *head = NULL;
    int values[] = {30, 20, 10};
    for (int i = 0; i < 3; i++) {
        struct Node *node = malloc(sizeof(struct Node));
        if (node == NULL) return 1;
        node->value = values[i];
        node->next = head;
        head = node;
    }
    int sum = 0;
    struct Node *p = head;
    while (p != NULL) {
        sum += p->value;
        struct Node *tmp = p;
        p = p->next;
        free(tmp);
    }
    printf("합: %d\\n", sum);
    return 0;
}`,
      },
      {
        id: "ex2-dynmax",
        level: "도전",
        title: "입력 개수만큼 동적 배열",
        task: "먼저 개수 n을 입력받고, n개 정수를 동적 배열에 읽어 최댓값을 출력하세요. 입력은 5 3 9 1 7 4 입니다. (첫 수가 개수, 뒤에 5개의 수)\n\n최댓값: 9",
        starter: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    // n개 공간을 할당해 읽고 최댓값을 찾으세요

    return 0;
}`,
        stdin: "5 3 9 1 7 4",
        expected: "최댓값: 9",
        hint: "malloc(sizeof(int) * n)으로 할당하고 scanf로 채운 뒤 순회해 최댓값을 찾아요. free도 잊지 마세요.",
        solution: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(sizeof(int) * n);
    if (a == NULL) return 1;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int max = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > max) max = a[i];
    printf("최댓값: %d\\n", max);
    free(a);
    return 0;
}`,
      },
    ],
  },
};
