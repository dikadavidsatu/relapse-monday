// One Word Monday — make.fun entry
// u-aldy998-one-word-monday-5ee29a92
//
// The program writes exactly one word to /output/entry.txt: the word that
// sums up Monday. The word is a fixed constant — fully deterministic, no
// randomness, no clock, no network, no input besides the output directory.
// It self-checks the competition gate (UTF-8 text, 1 to 16 characters, a
// single word with no spaces) and fails loudly instead of shipping an
// invalid artifact.
//
// The word: Relapse. The weekend ends, the grind returns — a Monday that
// lands as a feeling at once, fresh rather than the obvious groan, with a
// wry warmth to it, and it works entirely on its own with no explanation.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Relapse";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const chars = [...WORD].length;
if (chars < 1 || chars > 16) {
  throw new Error(`entry is ${chars} characters, must be 1-16`);
}
if (WORD.trim() === "" || /\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the word and nothing else: no trailing newline, so the
// file's character count is the word's character count (7, gate is 1-16).
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
// Read back and confirm the file on disk is byte-for-byte the word.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== WORD) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
