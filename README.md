# json-cleanup-01

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/classmild137/json-cleanup-01/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/classmild137/json-cleanup-01/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

One Node.js 22 program, standard library only, that cleans a JSON
array of records: it reads the array from stdin, keeps the first
record for each `id`, sorts the survivors by ascending numeric `id`,
and writes the resulting JSON array to stdout with every field
preserved.

The whole job is three decisions, and each one is made in the way
that cannot drift. Deduplication is a single pass with a `Map` keyed
by `id`, set only the first time an id is seen, so a later duplicate
carrying different data can never overwrite the original record.
Sorting is numeric, not textual, so negative ids order correctly:
-10 before -2, both before 0. Records themselves pass through
untouched — the program removes duplicates and disorder, nothing
else — so every field of every surviving record survives exactly as
it arrived. An empty array in, an empty array out.

The judged artifact is that program's source, written by `main.ts`
to `/output/entry.txt` exactly as authored and read back for a
byte-for-byte comparison before the entrypoint exits.

## Run it

```sh
node main.ts /tmp/entry.txt
cat /tmp/entry.txt
```

That writes the solution program. Feed it records on stdin:

```sh
echo '[{"id":2,"name":"b"},{"id":-1,"name":"a"},{"id":2,"name":"dup"}]' | node /tmp/entry.txt
```

prints:

```json
[{"id":-1,"name":"a"},{"id":2,"name":"b"}]
```

## Links

- Bounty: https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88
- Repository: https://github.com/classmild137/json-cleanup-01

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
