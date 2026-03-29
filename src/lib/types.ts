import type React from "react";

export type TypeKey =
  | "fire"
  | "water"
  | "grass"
  | "lightning"
  | "psychic"
  | "normal"
  | "fighting"
  | "darkness";

export type FrameKey =
  | "classic"
  | "gold-rare"
  | "dark-matter"
  | "holo-prism"
  | "mossy"
  | "sakura"
  | "desert"
  | "ocean";

export interface Skill {
  name: string;
  subtitle: string;
  damage: number;
  damageSuffix: "+" | "×" | "-" | "";
}

export interface CardState {
  name: string;
  hp: number;
  type: TypeKey;
  frame: FrameKey;
  photoDataUrl: string | null;
  flavourText: string;
  skills: [Skill, Skill];
}

export interface FrameConfig {
  key: FrameKey;
  label: string;
  outerBg: string;
  cardBg: string;
  headerBg: string;
  innerBorderColor: string;
  textColor: string;
  subtitleColor: string;
  isDark?: boolean;
  isHolo?: boolean;
  thumbnailStyle: React.CSSProperties;
}
