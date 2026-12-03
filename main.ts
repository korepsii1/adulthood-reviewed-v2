import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence — make.fun bounty (v2)
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// One sentence that reviews being an adult the way a buyer
// reviews a product: one star, one complaint, one scene.
// Gate: UTF-8 text, 1-160 chars, max 25 words, single line.
// v1 lost (34.5%, rank 1631/1722) because it listed three
// generic gripes — emails, rent, panic — and a list is not
// an observation. v2 bets everything on ONE moment instead:
// thirty minutes of office small talk about the weather,
// zero minutes about the raise. "Deserves a refund" is the
// store-review voice doing the work — the buyer wants their
// money back for a product (adulthood) that wasted their time.
// The punchline is the contrast itself: the weather gets half
// an hour of your life; the raise gets nothing at all.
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

// Output: the entry goes to /output/entry.txt as UTF-8 with no
// trailing newline (the gate wants exactly one line), and it is also
// printed to stdout so a run shows the scored text immediately.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
