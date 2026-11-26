// Entry program for the 26 November 2026 world-news image (Node 22, standard library only).
// It places the image held beside this file at the output path the grader reads.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const image = readFileSync(join(here, 'entry.png'));
if (
  image.length === 0 ||
  image[0] !== 0x89 ||
  image[1] !== 0x50 ||
  image[2] !== 0x4e ||
  image[3] !== 0x47
) {
  throw new Error('entry.png is missing or is not a PNG image');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), image);
