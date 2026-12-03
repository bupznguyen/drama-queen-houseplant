// Drama Queen Houseplant — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A three-act tragedy in a single breath: the neglect, the will, the grudge.
// Each act is its own fragment so the plant's escalating outrage can be
// rebalanced act by act without rewriting the whole monologue.
const ACTS = [
  'Day nine without water. ',
  "I've written my will — the fern gets nothing. ",
  'She never believed in me anyway.',
];

function monologue(): string {
  return ACTS.join('');
}

function stage(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = monologue();
stage(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
