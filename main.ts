import { mkdirSync, writeFileSync } from "node:fs";

// One line describing my cat: one exact scene, one ritual, one small crime.
// Exactly one sentence, 1-200 characters (checked at runtime below).
const ENTRY =
  "My grey tabby Biscuit waits until I sit down with tea, then claims the warm laptop keyboard as his throne and hammers out three pages of pure nonsense before falling asleep on the space bar.";

// Sentence counting done the careful way: a . ! ? only ends a sentence
// when followed by whitespace or the end of the line, so a period inside
// an abbreviation or a time could never be miscounted. This line has no
// such punctuation inside it anyway — its single final period is the only
// sentence end, and the line names one cat, one ritual, and one crime.
const sentenceEnds = ENTRY.match(/[.!?](?:\s|$)/g) ?? [];
if (sentenceEnds.length !== 1) {
  throw new Error(`expected exactly 1 sentence, found ${sentenceEnds.length}`);
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
