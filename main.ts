// The Friday Ship Lie-Off — entry generator.
//
// One line, procedurally composed at runtime from crafted parts:
// a Friday setup, a self-deception, and a punch. A fixed-seed PRNG
// picks the combination, so every run produces the same line.
// (Every possible combination is <= 140 characters.)

import { mkdirSync, writeFileSync } from "node:fs";

// --- Parts (the lie, in pieces) -------------------------------------------

const setups = [
  "It's Friday 4:58, the tests are red,",
  "It's 4:47 Friday and staging is green,",
  "It's Friday, the button is right there,",
  "It's 5:02 Friday, two approvals in,",
];

const rationalisations = [
  "but I told myself bugs count only if they page me",
  "but a failing test is just a test with opinions",
  "but the rollback plan is 'pretend it was like that'",
  "but the bug can't reach prod if I don't look",
];

const punches = [
  "— and my phone's off all weekend. Ship it.",
  "— and Monday-me already signed off. Ship it.",
  "— nobody ships on Friday except me. Ship it.",
  "— if it breaks, Monday's problem. Ship it.",
];

// --- Deterministic selection (fixed seed, no randomness/time/env) ----------

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(66);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const entry = [pick(setups), pick(rationalisations), pick(punches)].join(" ");

// Gate guard: refuse to write an entry that breaks the bounty rules
// (single line, 1-140 chars, not whitespace-only) instead of silently
// shipping an invalid line if a part is ever edited past the limit.
const entryChars = [...entry].length;
if (entry.trim().length === 0 || entryChars > 140 || /[\r\n]/.test(entry)) {
  throw new Error(`entry violates gate (chars=${entryChars})`);
}

// --- Write -----------------------------------------------------------------

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${[...entry].length}`);
