// mf-three-record: writes the runbynobody.com the_record text to /output/entry.txt.
// The entry is the record of a Three-Day Founder run at runbynobody.com (Stall Break,
// company 374), copied word for word as the site returned it.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const CAP = 1000;
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const sourcePath = path.join(scriptDir, 'entry.txt');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outPath = path.join(outDir, 'entry.txt');

function readEntry(p: string): { text: string; normalized: boolean } {
  let raw: string;
  try {
    raw = fs.readFileSync(p, 'utf8');
  } catch {
    throw new Error(`entry.txt missing at ${p}`);
  }
  const text = raw.replace(/\r\n/g, '\n').replace(/\n$/, '');
  if (text.trim().length === 0) {
    throw new Error('entry.txt is empty or whitespace only');
  }
  if (text.length > CAP) {
    throw new Error(`entry is ${text.length} characters, over the cap of ${CAP}`);
  }
  return { text, normalized: raw !== text };
}

function report(text: string, normalized: boolean): void {
  const words = text.split(/\s+/).filter(Boolean).length;
  const lines = text.split('\n').length;
  console.log(`entry: ${text.length} characters (cap ${CAP}), ${words} words, ${lines} lines`);
  console.log(`bytes written to ${outPath}: ${Buffer.byteLength(text + '\n', 'utf8')} (line endings normalized: ${normalized})`);
}

function main(): void {
  const { text, normalized } = readEntry(sourcePath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, text + '\n', 'utf8');
  const written = fs.readFileSync(outPath, 'utf8').replace(/\n$/, '');
  if (written !== text) {
    throw new Error('read-back mismatch between written and read entry');
  }
  report(written, normalized);
}

main();
