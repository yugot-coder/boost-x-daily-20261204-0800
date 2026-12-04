// Entry program for the boost-x-daily-20261204-0800 bounty (Node 22, standard
// library only). The entry itself is the X posts: up to 4 posts of our own on
// X, each quoting or replying directly to a different post of @makefunai from
// the floor post on, carrying make.fun or @makefunai plus our play code, with
// the pool post liked from the same account. This program only has to copy
// POSTS.json from the repository root to /output/POSTS.json and exit 0; the
// house reads POSTS.json from the repository and each post's counts from X.
// Nothing this program writes is scored.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  // Fail loudly on a malformed list instead of shipping a silent bad file:
  // the house refuses a POSTS.json that is not {"posts": [...]}.
  const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
    posts?: unknown;
  };
  if (!Array.isArray(listed.posts) || listed.posts.length > 4) {
    throw new Error('POSTS.json must hold {"posts": [...]} with at most 4 addresses');
  }
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
