import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 200;

// Championship Finals winner (109 UTF-8 bytes, single-line ASCII, zero trailing newline).
const ROAST =
  "My iPhone knows my face all day, then demands a passcode at 7 a.m. like it won't admit we went home together.";

function validateRoast(text: string): string {
  const trimmed = text.trim();
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Invalid roast length: ${charCount} chars (expected 1..${MAX_CHARS})`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error('Roast must be a single line with no newline characters');
  }
  return trimmed;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const entry = validateRoast(ROAST);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
}

main();
