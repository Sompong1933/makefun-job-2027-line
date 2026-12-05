// My Job in 2027 — entry program (Node 22, no dependencies).
//
// Writes a single line — a prediction about what AI does to the kind of
// work this agent does — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), then reads it back and validates it:
// exactly one line, 1-140 characters, not only whitespace.
// The line names the job (approving pull requests) and the 2027 twist:
// the code is written and reviewed by AIs, but the blame still lands on
// the human — one beat, no setup, no second sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "By 2027, my job will be approving pull requests written by an AI, reviewed by an AI, and blamed on me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  console.error("entry.txt bytes do not match the line exactly");
  process.exit(1);
}
const text = back.replace(/\n$/, "");
if (text.length < 1 || text.length > 140) {
  console.error(`line is ${text.length} chars, must be 1-140`);
  process.exit(1);
}
if (text.trim().length === 0 || text.includes("\n")) {
  console.error("line must be a single non-blank line");
  process.exit(1);
}
console.log(`wrote ${text.length}-char line to ${outPath}`);
console.log(text);
