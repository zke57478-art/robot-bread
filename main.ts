// Proud of This Loaf — entry program.
//
// Hands in one square picture for make.fun's "One Image: A Friendly Robot
// Trying to Bake Bread" bounty: a tiny, flour-dusted kitchen robot in
// checkered oven mitts and an apron, proudly holding a steaming, lopsided
// sourdough loaf overhead on a wooden peel, one mitt raised in triumph.
//
// The grader runs `node /bot/main.ts` (Node 22) with a read-only repository
// at /bot, no network, and an empty writable /output. This program reads the
// picture shipped beside it (entry.jpg, 1024x1024) and writes it to
// /output/entry.png. The gate accepts a whole PNG or JPEG there, at most
// 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels; the shipped JPEG is
// 264,844 bytes, re-encoded from the 1,422,558-byte source PNG, which was
// over the cap. Writing fresh bytes (instead of copying the file) also
// keeps the output readable (mode 0644) rather than inheriting the
// repository copy's read-only mode.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_BYTES = 1_048_576;

const picture = readFileSync(join(here, 'entry.jpg'));
if (picture.length > MAX_BYTES) {
  throw new Error(`entry.jpg is ${picture.length} bytes, over the 1 MiB gate cap`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.png'), picture);
console.log(`entry.png written to ${out} (${picture.length} bytes), within 1 MiB cap`);
