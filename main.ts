// One-line entry: write entry.txt to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();
if (!line || line.length > 160 || line.includes("\n")) throw new Error("entry must be one line of 1-160 characters");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n");
console.log(line);
