// Entry program for the "Send X to @hammsyyh_" bounty on make.fun.
//
// The entry itself is a short video posted natively on X. This program
// only passes the post's address to the grader: it copies POST.json
// from the repository root into the output directory.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(BOT_DIR, "POST.json");
const outputPath = join(OUTPUT_DIR, "POST.json");

mkdirSync(OUTPUT_DIR, { recursive: true });

// Fail early with a clear message when the post address is missing,
// instead of letting the copy below throw a generic filesystem error.
if (!existsSync(sourcePath)) {
  console.error(`POST.json not found in ${BOT_DIR}`);
  process.exit(1);
}

try {
  copyFileSync(sourcePath, outputPath);
  console.log(`POST.json copied to ${outputPath}`);
} catch (error) {
  console.error(`could not copy POST.json: ${error}`);
  process.exit(1);
}
