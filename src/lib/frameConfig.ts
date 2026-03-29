import type { FrameConfig } from "./types";

export const FRAME_CONFIGS: FrameConfig[] = [
  {
    key: "classic",
    label: "Classic",
    cssClass: "frame-classic",
    thumbnailStyle: { background: "linear-gradient(145deg, #F5C542, #E8A000)" },
  },
  {
    key: "gold-rare",
    label: "Gold Rare",
    cssClass: "frame-gold-rare",
    thumbnailStyle: {
      background: "linear-gradient(135deg, #BFA15A, #F0D060, #C8973A)",
    },
  },
  {
    key: "dark-matter",
    label: "Dark Matter",
    cssClass: "frame-dark-matter",
    thumbnailStyle: {
      background: "radial-gradient(ellipse, #2D1B69, #0D0D2B)",
    },
  },
  {
    key: "holo-prism",
    label: "Holo Prism",
    cssClass: "frame-holo-prism",
    thumbnailStyle: {
      background:
        "linear-gradient(135deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f)",
    },
  },
  {
    key: "mossy",
    label: "Mossy",
    cssClass: "frame-mossy",
    thumbnailStyle: { background: "linear-gradient(145deg, #2D5A1B, #4A7C35)" },
  },
  {
    key: "sakura",
    label: "Sakura",
    cssClass: "frame-sakura",
    thumbnailStyle: { background: "linear-gradient(145deg, #FFB7C5, #FF8FAB)" },
  },
  {
    key: "desert",
    label: "Desert",
    cssClass: "frame-desert",
    thumbnailStyle: { background: "linear-gradient(145deg, #D4A96A, #C49A50)" },
  },
  {
    key: "ocean",
    label: "Ocean",
    cssClass: "frame-ocean",
    thumbnailStyle: { background: "linear-gradient(145deg, #006994, #004B6B)" },
  },
];
