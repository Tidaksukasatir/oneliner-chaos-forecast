import { mkdirSync, writeFileSync } from "node:fs";

// 2027 Chaos Forecast — one line, max 140 characters.
// Winner after pairwise judging of 5 drafts: the ATM queue is the most
// photographable scene, the $40 limit is the sharpest number, and the quote
// ("I had a job on Monday") is the most quotable — a job lost in days.
const ENTRY =
  "By March 2027 the ATM line wraps the block, $40 daily limit, and the man in front turns and says: 'I had a job on Monday.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
