// Fails if a component, screen or story uses a raw colour, size, time or layer instead of a token,
// or if a screen draws its own control instead of using one from components/.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = ['components', 'screens', 'stories'].flatMap((dir) =>
  readdirSync(dir, { recursive: true })
    .filter((name) => /\.(css|tsx)$/.test(name))
    .map((name) => join(dir, name)),
);
const raw = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\b\d*\.?\d+(px|rem|em)\b|style=\{|\b[1-9]\d*ms\b|z-index: \d|opacity: 0?\.\d/i;
const control = /<(button|input|select|textarea|dialog|progress)\b/;

const lines = files.flatMap((file) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .map((line, index) => ({ file, line: line.trim(), number: index + 1 })),
);
const report = (found, advice) => {
  if (!found.length) return;
  for (const { file, line, number } of found) console.error(`${file}:${number}  ${line}`);
  console.error(`\n${found.length} found. ${advice}\n`);
  process.exitCode = 1;
};

report(
  // Breakpoints cannot read CSS variables.
  lines.filter(({ line }) => !line.startsWith('@media') && !line.includes('matchMedia') && raw.test(line)),
  'Raw values: use a name from tokens/tokens.css.',
);
report(
  lines.filter(({ file, line }) => /^(screens|stories)/.test(file) && control.test(line)),
  'Hand-made controls: use one from components/.',
);
if (!process.exitCode) console.log(`Checked ${files.length} files: only tokens are used, and every control comes from components/.`);
