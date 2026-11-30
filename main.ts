// The One-Liner Room: Funniest Programmer Joke
// Writes one original one-line programmer joke to /output/entry.txt.
// Node 22, standard library only. Deterministic: no network, no randomness,
// no clock, no environment input. The same bytes are written on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The joke — written for this entry. It turns on its last few words:
// the "two hours" estimate is answered by "three days ago".
const JOKE =
  "I asked the senior dev how long the fix would take; he said two hours, and that was three days ago.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`one-liner-room: ${message}`);
}

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only whitespace.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`joke is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`);
}
if (JOKE.trim().length === 0) {
  fail("joke is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, `${JOKE}\n`, "utf8");

// Read back what was written: the file on disk must be exactly the joke
// plus one trailing newline, so a partial write can never pass silently.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== `${JOKE}\n`) {
  fail("written entry.txt does not match the joke");
}
