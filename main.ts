import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "★★☆☆☆ Third packet this week, boiled at 2:07 in the chipped mug and eaten over the sink while the essay due at nine blinked. He thanked me like staff. Sir, I am not a coping strategy.";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const configured = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = configured
  ? resolve(repoRoot, configured)
  : join(repoRoot, "out");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
