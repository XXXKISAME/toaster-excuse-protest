// Toaster excuse entry: copy the bundled one-liner to the output folder.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(fileURLToPath(new URL(".", import.meta.url)));
const excuse = readFileSync(join(rootDir, "entry.txt"), "utf8").trim();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

if (excuse.length === 0) {
  throw new Error("entry.txt holds no excuse");
}
if (excuse.length > 160) {
  throw new Error(`excuse is ${excuse.length} characters, over 160`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must stay on a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, excuse + "\n", "utf8");
const roundTrip = readFileSync(outPath, "utf8").trim();
if (roundTrip !== excuse) {
  throw new Error("toaster: output does not match entry.txt");
}
console.log(`toaster: wrote ${excuse.length} characters to ${outPath}`);
