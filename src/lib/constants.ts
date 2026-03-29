import type { TypeKey, FrameKey } from "./types";

export const TYPE_KEYS: TypeKey[] = [
  "fire",
  "water",
  "grass",
  "lightning",
  "psychic",
  "normal",
  "fighting",
  "darkness",
];

export const FRAME_KEYS: FrameKey[] = [
  "classic",
  "gold-rare",
  "dark-matter",
  "holo-prism",
  "mossy",
  "sakura",
  "desert",
  "ocean",
];

export const TYPE_LABELS: Record<TypeKey, string> = {
  fire: "Fire",
  water: "Water",
  grass: "Grass",
  lightning: "Lightning",
  psychic: "Psychic",
  normal: "Normal",
  fighting: "Fighting",
  darkness: "Darkness",
};

export const WEAKNESS_MAP: Record<TypeKey, string> = {
  fire: "💧×2",
  water: "⚡×2",
  grass: "🔥×2",
  lightning: "🌿×2",
  psychic: "👊×2",
  normal: "👊×2",
  fighting: "🌀×2",
  darkness: "🌟×2",
};
