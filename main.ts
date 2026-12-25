import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.txt");

if (!existsSync(source)) {
  throw new Error(`Missing entry text: ${source}`);
}

const raw = readFileSync(source, "utf8");
const line = raw.replace(/\r?\n$/, "");

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters; got ${line.length}.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, `${line}\n`, "utf8");

const written = readFileSync(destination, "utf8").replace(/\r?\n$/, "");
if (written !== line || written.length < 1 || written.length > 160) {
  throw new Error("Output verification failed: written entry does not match the validated line.");
}

console.log(`Wrote ${destination} (${written.length} characters)`);
