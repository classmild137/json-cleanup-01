// JSON Cleanup Sprint — one program, perfect output.
//
// Reads a JSON array of records from stdin, keeps the first record for
// each id, sorts the survivors by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.

import { readFileSync } from "node:fs";

type EntryRecord = { id: number } & { [field: string]: unknown };

const input: EntryRecord[] = JSON.parse(readFileSync(0, "utf8"));

// First record per id wins. One pass through the input; a later
// duplicate — even one carrying different data — never replaces the
// original, because the id is only set the first time it is seen.
const firstById = new Map<number, EntryRecord>();
for (const record of input) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Ascending numeric order, negatives handled numerically rather than
// as text, so -10 sorts before -2 and both before 0. The comparison is
// spelled out instead of subtracting: ids are safe integers, and an
// explicit less/greater test stays exact at the extremes of that
// range, where a difference would need its sign argued for.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Records pass through untouched, so every field survives exactly as
// it arrived; only duplicates and disorder are removed.
process.stdout.write(JSON.stringify(cleaned) + "\n");
