// Monday Morning Commit Message — make.fun entry.
// The program emits exactly one commit-style sentence to /output/entry.txt.
// The line is a fixed, hand-written string: the competition judges the
// writing, so the program's job is only to deliver it byte-identically.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const commitMessage =
  "fix: revert Friday 5pm deploy that wired prod to the staging database; it worked all weekend because no one was awake to use it";

// The sealed scorer accepts UTF-8 text of 1-200 characters, a single line,
// and not only whitespace. Fail loudly here rather than shipping a bad file.
// Count code points, not UTF-16 units, so the check matches the scorer's
// character count even if the line ever gains a non-ASCII character.
const MAX_CHARS = 200;
const charCount = [...commitMessage].length;
if (charCount === 0 || charCount > MAX_CHARS) {
  throw new Error(
    `commit message must be 1-${MAX_CHARS} chars, got ${charCount}`,
  );
}
if (/\r|\n/.test(commitMessage) || commitMessage.trim().length === 0) {
  throw new Error("commit message must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", commitMessage, "utf8");

// Read the file back and compare it exactly: the scorer reads the file,
// not the in-memory string, so a silent partial or truncated write must
// fail here instead of shipping a bad entry upstream.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== commitMessage) {
  throw new Error(
    `round-trip mismatch: wrote ${commitMessage.length} chars, read back ${written.length}`,
  );
}
console.log(
  `wrote /output/entry.txt (${commitMessage.length} chars, verified round-trip)`,
);
