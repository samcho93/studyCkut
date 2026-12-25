# C언어 강좌 (studyCkut)

씨씨와 함께하는 인터랙티브 C언어 강좌의 GitHub Pages 배포용 독립 실행본입니다.
Muse 공간 버전과 화면 구성·디자인·내용이 동일하고, 컴파일 경로와 저장 방식만
정적 호스팅에 맞게 바꿨습니다.

- 12개 챕터 (시작하기 ~ 동적 메모리), 챕터마다 강의 본문 6절
- PPT 슬라이드 총 219장 (챕터당 18~19장), 상단 판서 도구(펜·형광펜·지우개·색상·굵기·실행 취소), 최대 화면, 슬라이드 내 예제 실행
- 안내 고양이 씨씨의 상세 설명 챕터당 10문단, 흔한 실수 6개, 핵심 정리 11개, 학습 목표 9개
- 실습 과제 챕터당 10개, 총 120개 (기초→기본→응용→도전), 하단 에디터 + 우측 출력 + 채점
- 모든 코드는 실제 GCC로 컴파일되어 실행됩니다 (아래 참조)

## 배포 (GitHub Pages)

1. 이 저장소의 **Settings → Pages** 로 이동합니다.
2. **Build and deployment → Source** 를 **Deploy from a branch** 로 설정합니다.
3. Branch 는 **main**, 폴더는 **/(root)** 를 선택하고 저장합니다.
4. 잠시 후 `https://samcho93.github.io/studyCkut/` 에서 열립니다.

모든 경로는 상대 경로(`./assets/...`)라 하위 경로(`/studyCkut/`)에서도 그대로 동작합니다.
GitHub Actions 워크플로는 사용하지 않습니다.

## 컴파일·실행 방식과 한계

- 정적 호스팅에는 서버가 없으므로, 실행 버튼을 누르면 브라우저가 외부 컴파일
  서비스 **[Wandbox](https://wandbox.org/)** API(`https://wandbox.org/api/compile.json`)를
  직접 호출합니다. **작성한 코드와 입력값이 Wandbox로 전송**되어
  **GCC 13.2.0 (C17, `-Wall -Wextra`)** 로 컴파일·실행되고, 표준 출력·표준 오류·
  컴파일러 진단 메시지·종료 코드가 화면에 표시됩니다.
- 선택 근거 (2026-12-25, `Origin: https://samcho93.github.io` 로 실측):
  - Wandbox: HTTP 200, `Access-Control-Allow-Origin: *`, stdin 입력·종료 코드·
    컴파일 오류 진단 메시지 반환 확인.
  - Compiler Explorer(godbolt.org): CORS는 열려 있으나 실행 요청이 HTTP 500
    (`Failed to setup result subscription ... not acknowledged`)으로 실패.
  - Judge0(ce.judge0.com): HTTP 502 Bad Gateway.
  - Piston(emkc.org): 공개 API가 whitelist 전용(HTTP 401)으로 전환됨.
- 한계:
  - Wandbox가 장애이거나 네트워크가 끊기면 실행이 되지 않습니다. 화면에 오류
    안내가 뜨고 다시 실행할 수 있습니다.
  - 무한 반복문 등은 서비스 측에서 강제 종료되며, 클라이언트도 45초에서
    중단하고 안내합니다.
  - 파일 입출력 챕터의 예제는 실행 환경의 임시 작업 폴더 안에서만 파일을
    쓰고 읽습니다. 실행이 끝나면 파일은 남지 않습니다.
  - 민감한 코드는 입력하지 마세요. 코드는 외부 서비스로 전송됩니다.

## 학습 기록 저장

실습 통과 기록, 채점 횟수, 작성 중인 코드는 서버가 아니라 **이 브라우저의
localStorage**(`studyCkut-progress-v1`)에 저장됩니다. 다른 기기·브라우저와는
공유되지 않고, 브라우저 데이터를 지우면 함께 사라집니다.

## 소스 구조와 다시 빌드하기

배포 파일은 `index.html` + `assets/app.js` + `assets/app.css` 입니다.
소스는 `src/` 에 있으며, 일러스트(WebP)는 저장소의 모든 파일을 UTF-8
텍스트로 유지하기 위해 `src/assets-data.ts` 에 base64 데이터 URI로
내장했습니다.

```sh
bun install
bun run build   # src/ -> assets/app.js, assets/app.css
```

내용을 수정한 뒤에는 다시 빌드해서 `assets/` 결과물까지 함께 커밋하세요.
