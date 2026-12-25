// 챕터 확장 콘텐츠 모음 (1~12챕터)
import type { ChapterExpansion } from "./course";
import { EXPANSION_A } from "./expansion-a";
import { EXPANSION_B } from "./expansion-b";
import { EXPANSION_C } from "./expansion-c";
import { EXPANSION_D } from "./expansion-d";
import { EXPANSION_E } from "./expansion-e";
import { EXPANSION_F } from "./expansion-f";

export const EXPANSION: Record<string, ChapterExpansion> = {
  ...EXPANSION_A,
  ...EXPANSION_B,
  ...EXPANSION_C,
  ...EXPANSION_D,
  ...EXPANSION_E,
  ...EXPANSION_F,
};
