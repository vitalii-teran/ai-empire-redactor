import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const key = /(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const card = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;
export function redact(text: string): string {
  if (text.includes('_')) text = text.replace(key, '[KEY]');
  if (text.includes('@')) text = text.replace(email, '[EMAIL]');
  return text.replace(card, '[CARD]');
}
function run(input: string | number, output: string | number) {
  writeFileSync(output, redact(readFileSync(input, 'utf8')));
}
if (process.argv.length >= 4) {
  run(process.argv[2], process.argv[3]);
} else if (existsSync('/input')) {
  mkdirSync('/output', { recursive: true });
  for (const file of readdirSync('/input')) {
    if (file.endsWith('.in')) run(join('/input', file), join('/output', file.slice(0, -3) + '.out'));
  }
} else {
  run(0, 1);
}
