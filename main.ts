// One-Sentence Moon Restaurant Review — v2
// Writes the review sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "One star for the food, which is dust; one star for the service, which is a recorded message; three stars for the room, which is the Moon — and I would crawl back across the vacuum for a second sitting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
