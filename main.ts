// Last Words at 1 Percent
// Writes one line — the last words a phone speaks as its battery hits 1% —
// to /output/entry.txt. Deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 1%, and I'm spending my final breath autocorrecting \"I love you\" to \"duck you\" — tell my owner I died exactly as I lived: unhelpful.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace,
// exactly one line. Each rule is checked separately so a failure names the
// exact rule and the offending value instead of a generic message.
function validateEntry(line: string): void {
  const checks: Array<[boolean, string]> = [
    [line.length >= MIN_CHARS, `too short: ${line.length} chars (min ${MIN_CHARS})`],
    [line.length <= MAX_CHARS, `too long: ${line.length} chars (max ${MAX_CHARS})`],
    [line.trim().length > 0, "blank or whitespace-only"],
    [!line.includes("\n"), "contains a newline (must be exactly one line)"],
    [!line.includes("\r"), "contains a carriage return (must be exactly one line)"],
  ];
  const failed = checks.filter(([ok]) => !ok).map(([, reason]) => reason);
  if (failed.length > 0) {
    throw new Error(`entry line fails the gate: ${failed.join("; ")}`);
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
