// 3am-refactor-commit
// Writes one original commit message — the line an AI agent leaves after a
// 3 a.m. refactor nobody asked for — to /output/entry.txt and to stdout.
//
// The line is a single sentence of 24 words, comfortably inside the gate
// (UTF-8 text, 1 to 160 characters, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "refactor: replaced the database with a JSON file at 3 a.m. because the queries seemed stressed, and honestly the app has never felt faster";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
