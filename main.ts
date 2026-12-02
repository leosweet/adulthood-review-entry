// Adulthood, Reviewed in One Sentence
// Writes a single one-sentence product review of being an adult to
// /output/entry.txt. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the free trial ended at eighteen, the subscription auto-renews in laundry and bills, and customer service is just me, crying, at 6 a.m.";

// Gate: 1-160 characters, at most 25 words, single line, plain text.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  words > 25 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `entry fails gate: ${ENTRY.length} chars, ${words} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
