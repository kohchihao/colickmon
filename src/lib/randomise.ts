import type { CardState, Skill } from "./types";
import { TYPE_KEYS, FRAME_KEYS } from "./constants";

const POKEMON_NAMES = [
  "Blaze", "Chill", "Zap", "Psych", "Fang", "Shadow", "Verdant", "Tidal",
  "Ironclad", "Nimbus", "Gloom", "Flare", "Ripple", "Dusk", "Ember", "Venom",
];
const NAME_SUFFIXES = [
  "eon", "zard", "saur", "puff", "chu", "dile", "tor", "mew", "ix", "ox",
];
const FLAVOURS = [
  "It lurks in fluorescent-lit offices, feeding on unread email notifications.",
  "Known to hoard sticky notes. Scientists remain baffled.",
  "Evolves when exposed to a third cup of coffee.",
  "Its battle cry sounds suspiciously like a printer jam.",
  "Feared throughout the open-plan office for its area-of-effect sigh.",
  "Communicates exclusively through passive-aggressive calendar invites.",
  "Gains 10 HP whenever a meeting could have been an email.",
];
const SKILL_NAMES = [
  "Synergy Blast", "Pivot Punch", "Blue-Sky Beam", "Deliverable Drop",
  "Bandwidth Bite", "KPI Strike", "Circle Back", "Deep Dive", "Leverage Laser",
  "Async Assault", "Standup Slam", "Retro Ray",
];
const SKILL_SUBS = [
  "Flip a coin. If heads, your stand-up runs over.",
  "The opponent discards their to-do list.",
  "Deals extra damage if it's a Monday.",
  "This attack does nothing if it's after 5pm.",
  "If this Pokémon has a deadline, this attack does 30 more damage.",
  "The Defending Pokémon is now Confused if they haven't had coffee.",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomSkill(): Skill {
  const damage = Math.floor(Math.random() * 12) * 10;
  return {
    name: pick(SKILL_NAMES),
    subtitle: Math.random() > 0.35 ? pick(SKILL_SUBS) : "",
    damage,
    damageSuffix: pick(["", "+", "×", "-"] as Skill["damageSuffix"][]),
  };
}

export function randomiseCard(): Omit<CardState, "photoDataUrl"> {
  const firstName = pick(POKEMON_NAMES);
  const suffix = pick(NAME_SUFFIXES);
  return {
    name: `${firstName}${suffix}`.slice(0, 20),
    hp: (Math.floor(Math.random() * 18) + 1) * 10 + 10,
    type: pick(TYPE_KEYS),
    frame: pick(FRAME_KEYS),
    flavourText: Math.random() > 0.3 ? pick(FLAVOURS) : "",
    skills: [randomSkill(), randomSkill()],
  };
}
