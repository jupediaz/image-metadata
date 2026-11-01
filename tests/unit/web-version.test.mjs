import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.tsx$/.test(p)) out.push(p);
  }
  return out;
}

test('WebVersion se usa en exactamente un sitio (pie del menu; no hay login)', () => {
  const uses = walk('src').filter(
    (f) => !f.endsWith('WebVersion.tsx') && /<WebVersion\b|data-web-version/.test(readFileSync(f, 'utf8')),
  );
  assert.deepEqual(uses, [join('src', 'components', 'layout', 'LeftToolbar.tsx')]);
});

test('el health devuelve la version', () => {
  const src = readFileSync('src/app/api/health/route.ts', 'utf8');
  assert.match(src, /webVersionHealth\(process\.env\.NEXT_PUBLIC_WEB_VERSION/);
});
