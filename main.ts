// Monday Commit — one-line entry writer.
//
// The program writes exactly one commit-style line to /output/entry.txt,
// then reads the file back and proves the bytes on disk match the string
// in memory before reporting success.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The single line this entry must contain — nothing more, nothing less.
const ENTRY_LINE =
  "fix: revert Friday 5pm deploy that wired prod to the staging database; it worked all weekend because no one was awake to use it";

const OUTPUT_PATH = "/output/entry.txt";

// --- Validation: the line must be a single non-blank line, 1-200 code points.
const codePointCount = [...ENTRY_LINE].length;
if (codePointCount < 1 || codePointCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${codePointCount}`);
}
if (ENTRY_LINE.includes("\r") || ENTRY_LINE.includes("\n")) {
  throw new Error("entry must be a single line without CR or LF");
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// --- Write: create the output directory if needed, then write UTF-8.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");

// --- Round-trip check: read the file back and compare it exactly.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== ENTRY_LINE + "\n") {
  throw new Error("round-trip verification failed: file differs from memory");
}

// --- Extra check: the file must hold exactly one line, with no trailing
// whitespace sneaking in before the final newline.
const lines = onDisk.split("\n");
if (lines.length !== 2 || lines[1] !== "" || lines[0] !== ENTRY_LINE) {
  throw new Error("round-trip verification failed: file is not exactly one line");
}
if (/\s$/.test(ENTRY_LINE)) {
  throw new Error("entry must not end with whitespace");
}

console.log(`wrote ${codePointCount} characters to ${OUTPUT_PATH}`);
