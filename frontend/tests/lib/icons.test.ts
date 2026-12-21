import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as hugeicons from '@hugeicons/core-free-icons';

const SRC = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'src');
const ICONS = readFileSync(join(SRC, 'components', 'icons.tsx'), 'utf8');
const EXPORTED = new Set([...ICONS.matchAll(/export const (\w+) = icon\(/g)].map(match => match[1]));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(jsx?|tsx?)$/.test(name) && !name.endsWith('.test.ts') ? [path] : [];
  });
}

// a renamed or removed icon renders as an empty box at runtime, so every source must exist in the free set
test('every icon in the icon module comes from the Hugeicons free set', () => {
  const sources = [...ICONS.matchAll(/= icon\((\w+)\)/g)].map(match => match[1]);
  assert.ok(sources.length > 0);
  assert.deepEqual(sources.filter(name => !(name in hugeicons)), []);
});

test('every icon imported in src is exported by the icon module', () => {
  const missing: string[] = [];
  for (const file of sourceFiles(SRC)) {
    const text = readFileSync(file, 'utf8');
    for (const match of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]@\/components\/icons['"]/g)) {
      for (const raw of match[1].split(',')) {
        const name = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
        if (name && name !== 'AppIcon' && name !== 'IconProps' && !EXPORTED.has(name)) missing.push(`${name} in ${file.slice(SRC.length + 1)}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('no file in src imports another icon set', () => {
  const offenders = sourceFiles(SRC).filter(file => /from\s*['"]lucide-react['"]/.test(readFileSync(file, 'utf8')));
  assert.deepEqual(offenders, []);
});
