import type { CardState } from "./types";

export const INITIAL_STATE: CardState = {
  name: "Colickmon",
  hp: 120,
  type: "fire",
  frame: "classic",
  photoDataUrl: null,
  flavourText: "",
  skills: [
    {
      name: "Ember Surge",
      subtitle: "Discard 1 Fire Energy from this Pokémon.",
      damage: 30,
      damageSuffix: "",
    },
    {
      name: "Inferno Blast",
      subtitle: "Flip a coin. If heads, the Defending Pokémon is now Burned.",
      damage: 90,
      damageSuffix: "+",
    },
  ],
};
