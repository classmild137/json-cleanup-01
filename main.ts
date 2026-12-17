// JSON Cleanup Sprint — one program, perfect output.
//
// The judged artifact is one short text: the source code of the
// JavaScript program below. This entrypoint writes that program to
// /output/entry.txt exactly as written here, then reads the file
// back and compares it byte for byte, so what is judged is what
// was intended — nothing drifted, nothing appended.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const program = `// JSON cleanup: first record per id wins, sorted by ascending id.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: set each id only the first time it appears, so a later
// duplicate carrying different data never replaces the original.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric sort: negatives order by value, not as text, and the
// explicit comparison stays exact for large safe-integer ids.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Records pass through untouched, so every field is preserved and
// an empty array in gives an empty array out.
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const outPath = process.argv[2] ?? "/output/entry.txt";

if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry text is ${program.length} characters, outside 1..1000`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, program, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== program) {
  throw new Error("entry text on disk differs from the intended program");
}
