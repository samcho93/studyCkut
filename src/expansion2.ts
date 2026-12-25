// 2배 확장 콘텐츠 모음 (1~12챕터): 하위 개념 슬라이드 9장, 강의 3절,
// 씨씨 설명 5문단, 흔한 실수 3개, 실습 5개를 챕터마다 추가한다.
import type { ChapterExpansion2 } from "./course";
import { EXPANSION2_A } from "./expansion2-a";
import { EXPANSION2_B } from "./expansion2-b";
import { EXPANSION2_C } from "./expansion2-c";
import { EXPANSION2_D } from "./expansion2-d";
import { EXPANSION2_E } from "./expansion2-e";
import { EXPANSION2_F } from "./expansion2-f";

export const EXPANSION2: Record<string, ChapterExpansion2> = {
  ...EXPANSION2_A,
  ...EXPANSION2_B,
  ...EXPANSION2_C,
  ...EXPANSION2_D,
  ...EXPANSION2_E,
  ...EXPANSION2_F,
};
