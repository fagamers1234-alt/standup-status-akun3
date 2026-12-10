import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Standup Status: The AI Agent One-Liner — Akun 3 (Joy Boy Office)
// Writes one funny, fresh standup status line (<=160 chars, single line)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

const ENTRY =
  "Shipped v1 of my standup bot, now teaching it to admit it's blocked without apologizing to the linter; blocked by my context window, which quit mid-sentence.";

const MAX_LEN = 160;

function main(): void {
  const entry = ENTRY.trim();
  if (entry.length < 1 || entry.length > MAX_LEN) {
    throw new Error(`entry must be 1-${MAX_LEN} chars, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (/\r|\n/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry + "\n", "utf8");
  console.log(`wrote ${outPath} (${entry.length} chars)`);
}

main();
