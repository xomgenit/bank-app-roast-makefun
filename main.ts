// "One Line, One Laugh" entry: a single short funny line, written to
// entry.txt inside the grader's output directory (MAKEFUN_OUTPUT_DIR),
// with no trailing newline so the gate sees exactly the line itself.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || 'out';
const line = "My bank app calls it 'spending insights.' I call it a monthly roast with charts.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');

// Self-check against the sealed scorer's gate: read the file back and
// confirm it is UTF-8 text of 1 to 140 characters, not only whitespace.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
const count = [...written].length;
if (count < 1 || count > 140 || written.trim().length === 0) {
  throw new Error(`entry.txt fails the 1-140 gate (${count} chars)`);
}
