import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My phone reminded me, I snoozed it like a pro, then genuinely believed past-me had already texted you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
