// One sentence that makes a stranger smile.
// make.fun bounty: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// Writes a single warm, witty sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The sentence: warm first, with a witty twist — a stranger is told they
// radiate the quiet comfort of a sunny windowsill, a concrete image that
// makes them feel seen rather than merely complimented.
const SENTENCE =
  "You have the exact energy of a sunny windowsill, and every stranger who passes you today is quietly warming themselves on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");

console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
