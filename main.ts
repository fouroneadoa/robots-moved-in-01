// The Robots Moved In: One-Line Joke Contest
// make.fun bounty u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7
//
// This program writes one single-line joke about robots taking over
// everyday life to /output/entry.txt (MAKEFUN_OUTPUT_DIR or OUT_DIR).
// Node 22.18+ standard library only; no dependencies, no network,
// no git history access, no reading of files outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning one-line joke, chosen by a 4-draft duel (3-0).
// Written verbatim: 145 characters, one line, no trailing newline.
// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR
// first; fall back to OUT_DIR when it is not set, then to ./output.
function resolveOutputDir(): string {
  const fromMakefun = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromMakefun !== undefined && fromMakefun !== "") {
    return fromMakefun;
  }
  const fromOutDir = process.env.OUT_DIR;
  if (fromOutDir !== undefined && fromOutDir !== "") {
    return fromOutDir;
  }
  return join(process.cwd(), "output");
}

// Validate the entry against the gate before writing it:
// UTF-8 text of 1 to 240 characters, not only white space, one line.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry length ${text.length} is outside the 1-240 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Write the entry exactly as-is into entry.txt: no trailing newline,
// no extra characters, so the file holds exactly the 145 characters.
function writeEntry(outputDir: string, text: string): string {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

// Main: resolve the output directory, validate the joke, write it.
// The output directory itself is never deleted or cleared — the
// program only creates it when missing and writes entry.txt inside.
function main(): void {
  const outputDir = resolveOutputDir();
  validateEntry(ENTRY);
  const target = writeEntry(outputDir, ENTRY);
  console.log(`wrote ${ENTRY.length} characters to ${target}`);
}

const ENTRY =
  "Our robot vacuum mapped the flat, then started charging $47 a month in rent — it owns the hallway now and only cleans the rooms that pay on time.";

// Run only after ENTRY is initialised (const is not hoisted).
main();
