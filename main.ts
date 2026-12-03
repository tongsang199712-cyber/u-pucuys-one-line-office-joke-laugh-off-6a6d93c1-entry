// Writes one office-joke line to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

// One-Line Office Joke Laugh-Off (u-pucuys-one-line-office-joke-laugh-off-6a6d93c1).
// A single office joke, built around the trust-fall team building exercise
// and the company's refusal to trust anyone to work from home. One line,
// 115 characters, within the 200-character gate.
const LINE = "Our team building exercise was trust falls, which is bold for a company that won't even trust us to work from home.";

const MAX_LEN = 200;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
