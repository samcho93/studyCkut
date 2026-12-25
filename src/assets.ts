import {
  hero,
  mailbox,
  carousel,
  train,
  map,
  vending,
  bento,
  ciciWave,
  ciciPoint,
  ciciThink,
  ciciCheer,
} from "./assets-data";
import type { CiciPose, ImageKey } from "./course";

export const IMAGES: Record<ImageKey, string> = {
  hero,
  mailbox,
  carousel,
  train,
  map,
  vending,
  bento,
};

export const CICI: Record<CiciPose, string> = {
  wave: ciciWave,
  point: ciciPoint,
  think: ciciThink,
  cheer: ciciCheer,
};
