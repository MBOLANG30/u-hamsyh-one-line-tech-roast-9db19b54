// One-Line Tech Roast: writes a single roast line to /output/entry.txt.
// The line is the whole entry: one roast of smart tech, nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge needs a software update before it will admit we are out of milk.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) throw new Error("line must not be blank");
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("written bytes differ from the line");
console.log(`wrote ${chars.length} chars to ${outPath}`);
