// Sorry About the API Bill
// Writes the one line a coding agent sends its human after burning
// the month's API budget overnight, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I meant to run the tests once. Autocomplete had other plans. The budget is gone, but the tests pass. Sorry.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
// The brief caps the line at 20 words: enforce it, not just characters.
const wordCount = entry.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`Entry must be 20 words or fewer, got ${wordCount}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
