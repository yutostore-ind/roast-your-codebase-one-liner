// One Line, No Mercy: Roast Your Codebase — the program writes one roast to
// /output/entry.txt (at most 180 characters). The line is fixed: the same
// bytes on every run, so the grader's two runs agree.
//
// The line: three specific, recognizable flaws in one breath — a 3,000-line
// utils.js where functions go to die, 47 TODOs nobody will ever do, and a
// test suite that exists only in the README. Reads like someone who opened
// the repo at 2am.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'The codebase is a 3,000-line utils.js where functions go to die, 47 TODOs nobody will ever do, and a test suite that exists only in the README.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), LINE, 'utf8');
}
