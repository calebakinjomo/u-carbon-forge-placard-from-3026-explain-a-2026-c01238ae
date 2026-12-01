import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Lint Roller, 2026: a sticky cylinder rolled across clothing to lift the hair of animals the household insisted it did not own, its used sheets peeling away like pages from a diary no one would admit to keeping.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate guard: the entry must be 1-280 characters and a single sentence.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must contain exactly one period");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");
