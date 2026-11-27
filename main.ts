// main.ts — one invented word, written to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// "byewalk" names a walk nobody has a word for: you say goodbye to
// someone, then find you are both heading the same way, and walk on
// together in the silence you just ended. The word is built from two
// plain English parts, so it reads, spells and sticks the first time,
// and the definition needs no example to land.
// The file is written with no trailing newline, so its byte count is
// exactly the entry's length and the gate sees one clean line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "byewalk (n.): the awkward walk in the same direction as someone you have just said goodbye to.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
