// 독립 실행본 빌드: src/ 를 assets/app.js + assets/app.css +
// assets/compiler-worker.js 로 번들합니다.
// 사용법: bun install && bun run build
// 일러스트는 src/assets-data.ts 에 base64 데이터 URI로 내장돼 있어
// 결과물도 전부 UTF-8 텍스트입니다. 내장 Clang 컴파일러 본체는
// 저장소에 넣지 않고 실행 시 CDN에서 내려받습니다.

import tailwind from "bun-plugin-tailwind";

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  outdir: "./assets",
  naming: "app.[ext]",
  target: "browser",
  minify: true,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  plugins: [tailwind],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
for (const out of result.outputs) {
  console.log(out.path, out.size, "bytes");
}

// 내장 컴파일러 워커 (CDN 동적 import는 번들에 포함하지 않음)
const workerResult = await Bun.build({
  entrypoints: ["./src/compiler-worker.ts"],
  outdir: "./assets",
  naming: "compiler-worker.[ext]",
  target: "browser",
  format: "esm",
  minify: true,
});

if (!workerResult.success) {
  for (const log of workerResult.logs) console.error(log);
  process.exit(1);
}
for (const out of workerResult.outputs) {
  console.log(out.path, out.size, "bytes");
}
