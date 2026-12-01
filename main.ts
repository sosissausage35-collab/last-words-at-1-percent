// Last Words at 1 Percent
// Writes one line — the last words a phone speaks as its battery hits 1% —
// to /output/entry.txt. Deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 1%, and I'm spending my final breath autocorrecting \"I love you\" to \"duck you\" — tell my owner I died exactly as I lived: unhelpful.";

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace,
// exactly one line. Fail loudly instead of writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry line fails the gate: must be 1-200 chars, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
