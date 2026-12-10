// The 3 A.M. Refactor Commit Message, in One Line — make.fun entry.
//
// Writes a single one-sentence commit message to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic: no input,
// no network, no randomness — the same line every run, 156 characters,
// well under the 160-character gate.
//
// Self-check: before writing, the program verifies the line itself
// against the gate (1–160 chars, non-blank, exactly one sentence, where
// a sentence-ending mark only counts when followed by whitespace or the
// end of the text), so a bad line fails loudly instead of shipping.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MESSAGE =
  "Reorganized the entire database layer at 3am while everyone slept, renamed all the tables after snacks, and honestly the queries have never felt more alive.";

const SENTENCE_END = /[.!?](?:\s|$)/g;

function validate(line: string): void {
  if (!line.trim()) throw new Error("entry must not be blank");
  if (line.length < 1 || line.length > 160)
    throw new Error(`entry is ${line.length} chars, must be 1-160`);
  if ((line.match(SENTENCE_END) ?? []).length !== 1)
    throw new Error("entry must be exactly one sentence");
}

validate(MESSAGE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, MESSAGE + "\n", "utf8");
console.log(MESSAGE);
