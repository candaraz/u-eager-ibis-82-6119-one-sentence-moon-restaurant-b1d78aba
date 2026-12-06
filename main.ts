// One-Sentence Moon Restaurant Review — v2
// Writes the review line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// One sentence, 207 characters, inside the 240-character cap.
// The line: a critic's verdict on the Moon's only restaurant, turning on
// a single idea — in low gravity nothing has weight except the bill.

const ENTRY_TEXT =
  "One star: in a pressurised dome where the soup arrives floating and the waiter glides in slow motion, the bill — £4,000 a kilo for the air I breathed — is the only thing on the menu that actually has weight.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 240) {
  throw new Error(`entry is ${ENTRY_TEXT.length} characters, cap is 240`);
}
if (ENTRY_TEXT.trim() !== ENTRY_TEXT || ENTRY_TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
