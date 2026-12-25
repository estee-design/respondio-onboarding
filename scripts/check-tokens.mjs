// Fails if a component, screen or story uses a raw colour, size or font instead of a token.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = ['components', 'screens', 'stories'].flatMap((dir) =>
  readdirSync(dir, { recursive: true })
    .filter((name) => /\.(css|tsx)$/.test(name))
    .map((name) => join(dir, name)),
);
const raw = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\b\d*\.?\d+(px|rem|em)\b|style=\{/i;

const problems = files.flatMap((file) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .map((line, index) => ({ file, line: line.trim(), number: index + 1 }))
    // Breakpoints cannot read CSS variables.
    .filter(({ line }) => !line.startsWith('@media') && !line.includes('matchMedia') && raw.test(line)),
);

for (const { file, line, number } of problems) console.error(`${file}:${number}  ${line}`);
if (problems.length) {
  console.error(`\n${problems.length} raw value(s) found. Use a name from tokens/tokens.css.`);
  process.exit(1);
}
console.log(`Checked ${files.length} files: only tokens are used.`);
