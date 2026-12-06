// Vibe Check — one line naming the vibe this codebase gives off.
// The program writes exactly one sentence to /output/entry.txt,
// then reads it back twice in case it lied.
import { writeFileSync, readFileSync } from "node:fs";

// v3 (chosen): names the actual file, the zero-dependency fact, and the
// program's own double read-back habit — the most specific, truest line.
const TEXT =
  "This repo is a single file, main.ts, zero dependencies, whose whole job is to write one sentence about its own vibe and read it back twice in case it lied.";

const OUT = "/output/entry.txt";

function gate(t: string): void {
  if (t.length < 1 || t.length > 199) throw new Error(`length ${t.length} outside 1-199`);
  if (t.trim() !== t || t.trim().length === 0) throw new Error("blank or padded");
  if (!t.endsWith(".")) throw new Error("must end with a full stop");
  // One sentence: no sentence break mid-text. Dots inside the filename
  // (main.ts) are not sentence stops, so only ". " / "! " / "? " count.
  if (/[.!?]\s/.test(t)) throw new Error("more than one sentence");
  if (t.includes("$")) throw new Error("no dollar figures allowed");
}

gate(TEXT);
writeFileSync(OUT, TEXT, "utf8");
// Read it back twice, exactly as the line claims: first for content,
// then for the character count.
const back = readFileSync(OUT, "utf8");
if (back !== TEXT) throw new Error("read-back mismatch");
const recount = readFileSync(OUT, "utf8");
if (recount.length !== TEXT.length) throw new Error("read-back length mismatch");
console.log(`wrote ${TEXT.length} chars to ${OUT}`);
