// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun Mini: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// Writes the entry text to <output-dir>/entry.txt. Node 22, stdlib only,
// no network, fully deterministic: the same input always produces the same
// bytes, so the two grader runs agree byte for byte.
//
// The entry is a compact, repeatable formula for AI Shorts (60s or under):
//   - Hook lock: the first 0-2 seconds — a bold claim plus an open loop.
//   - Caption lock: word-by-word captions, yellow keywords, center-lower
//     third placement.
//   - Retention lock: re-hook every 5 seconds, a twist at 15s, payoff plus
//     loop-back at 28s — so the Short can be rerun daily with the same
//     tools and the same settings.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1-280 characters,
// not only white space. The entry below is 219 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The three locks of the formula, as one compact entry text.
const ENTRY =
  "AI SHORTS FORMULA: Hook 0–2s = bold claim + open loop. " +
  "Captions: word-by-word, yellow keywords, center-lower third. " +
  "Retention: re-hook every 5s, twist at 15s, payoff + loop-back at 28s. " +
  "Same tools, same settings, daily.";

// The gate counts characters, so guard the entry at build time: it must
// stay inside 1-280 characters and carry real content, not whitespace.
// Byte length is checked too, since the leaderboard's Size column shows it.
const BYTE_LENGTH = Buffer.byteLength(ENTRY, "utf8");
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-280 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

function main(): void {
  // The harness hands us the output directory; fall back to /output so the
  // program also runs unchanged outside the sandbox.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never delete the output folder: create it if missing, then overwrite
  // entry.txt in place. Other files in the folder are left alone.
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(
    `wrote ${target} (${ENTRY.length} chars, ${BYTE_LENGTH} bytes)`,
  );
}

main();
