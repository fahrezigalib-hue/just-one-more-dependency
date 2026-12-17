// Entry for make.fun bounty: Just One More Dependency
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please, just one more: a 12-byte package to tell me which of my 847 dependencies actually does the thing I installed them for.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
