import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence — make.fun bounty (v2)
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// One sentence: a product review of being an adult.
// Gate: UTF-8 text, 1-160 chars, max 25 words, single line.
// v1 scored 34.5% (rank 1631/1722) with a three-item list
// ("guarantees surprise midnight emails, rent due dates, and
// panic attacks"); v2 drops the list and lands ONE specific,
// precisely-timed adult experience in pure store-review voice.
const ENTRY =
  "The small talk alone deserves a refund: thirty minutes about the weather, zero about the raise.";

// Defensive check: the sealed gate wants UTF-8 text of 1-160 chars,
// at most 25 words, a single line, and not only whitespace. Fail
// loudly instead of writing an entry the gate would refuse.
const words = ENTRY.trim().split(/\s+/).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  words > 25 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error("ENTRY violates the 1-160 char, 25-word, single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
