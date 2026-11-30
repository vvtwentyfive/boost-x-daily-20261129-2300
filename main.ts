import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = resolve(process.env.MAKEFUN_BOT_DIR || process.cwd());
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const sourcePath = join(botDir, "POSTS.json");

let contents;
try {
  contents = readFileSync(sourcePath);
} catch (error) {
  process.stderr.write(`main.ts: cannot read ${sourcePath}: ${error.message}\n`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), contents);
