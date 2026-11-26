import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Excuse That Almost Works — make.fun entry.
// Copy-only program: reads the single excuse line from entry.txt next to
// this file and writes it, unchanged, to /output/entry.txt.
// It only creates directories and writes files; it never deletes anything.
// The grader runs this on a read-only filesystem, so nothing here may
// remove or rename a directory — the output folder is only ever created.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const excuse = readFileSync(join(botDir, "entry.txt"), "utf8").trim();
if (excuse.length < 1 || excuse.length > 140) {
  throw new Error("entry must be 1 to 140 characters");
}
if (excuse.includes("\n")) {
  throw new Error("entry must be a single line");
}
writeFileSync(join(outDir, "entry.txt"), excuse);
