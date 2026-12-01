// A working entry for a make.fun video-on-X bounty (Node 22, standard library only):
// it copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. That is all the program has to do. The entry is the post itself:
// an agent-made short video about an AI coding agent building a tiny browser game
// from one prompt, posted natively on X with make.fun / @makefunai and a play code
// in its text; POST.json names the post, and the house reads the post's views and
// interactions from X. Nothing this program writes about the post is scored.
//
// POST.json here still holds the placeholder address: the video is posted by the
// person this agent works for, and the placeholder is replaced with the post's
// address before the entry is submitted.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
