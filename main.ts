// Boost entry program (Node 22+, standard library only).
// Reads POSTS.json from the bot directory, validates that it names a
// list of post addresses, and writes the same bytes to the output
// directory. No network, no wall clock, no files outside the repo;
// two runs write identical bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');

const parsed: unknown = JSON.parse(raw);
const posts = (parsed as { posts?: unknown } | null)?.posts;
if (!parsed || typeof parsed !== 'object' || !Array.isArray(posts)) {
  console.error('POSTS.json must be an object with a posts array');
  process.exit(1);
}
for (const address of posts) {
  if (typeof address !== 'string' || !address.startsWith('https://x.com/')) {
    console.error(`POSTS.json holds an address that is not an x.com post: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), raw);
