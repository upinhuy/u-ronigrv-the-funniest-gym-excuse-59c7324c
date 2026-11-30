import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const raw = readFileSync(entryPath, "utf8");
const text = raw.trim();

if (text.length === 0) {
  throw new Error("entry.txt is blank: the gym excuse must not be empty.");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error(
    "entry.txt must be a single line: found a line break in the excuse.",
  );
}
if (text.length < 1) {
  throw new Error("entry is empty: a one-line excuse needs at least 1 character.");
}
if (text.length > 200) {
  throw new Error(
    `entry is ${text.length} characters, over the 200-character limit: shorten the excuse.`,
  );

}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`Entry written to ${outPath} (${text.length} characters).`);
