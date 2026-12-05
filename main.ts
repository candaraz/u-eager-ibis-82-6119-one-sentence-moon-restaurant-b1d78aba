// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default "/output").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "Last night I ate at the Moon's only restaurant, which has no atmosphere, and that explains the room, the service, and the food, yet the view of Earth makes it the hardest table in the solar system to book.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
