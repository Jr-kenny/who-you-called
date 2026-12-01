// Save the fortune where the contest runner expects it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You will not remember the endless scroll; you will remember who you called.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
