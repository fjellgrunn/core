import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const guard = fileURLToPath(new URL('./check-stable-release.mjs', import.meta.url));
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const stable = '5.0.0';
const leaf = '@fjell/logging';
const prod = `node_modules/${leaf}`;

function check(mutate, message) {
  const pkg = structuredClone(manifest);
  const copy = structuredClone(lock);
  // Keep the tests usable on both release channels.
  pkg.version = copy.version = copy.packages[''].version = stable;
  for (const name of Object.keys(pkg.dependencies)) {
    pkg.dependencies[name] = copy.packages[''].dependencies[name] = stable;
    const meta = copy.packages[`node_modules/${name}`];
    meta.version = stable;
    meta.resolved = `https://registry.npmjs.org/${name}/-/${name.split('/')[1]}-${stable}.tgz`;
  }
  mutate(pkg, copy);
  const cwd = mkdtempSync(join(tmpdir(), 'validation-stable-guard-'));
  try {
    writeFileSync(join(cwd, 'package.json'), JSON.stringify(pkg));
    writeFileSync(join(cwd, 'package-lock.json'), JSON.stringify(copy));
    const result = spawnSync(process.execPath, [guard], { cwd, encoding: 'utf8' });
    assert.ifError(result.error);
    if (message) {
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, message);
    } else {
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /production lock verified/);
    }
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

test('accepts stable registry production resolutions', () => check(() => {}));
test('rejects a prerelease manifest', () => check((pkg) => { pkg.version += '-rc.0'; }, /stable manifest version/));
test('rejects a mismatched lock version', () => check((_, copy) => { copy.version += '-rc.0'; }, /top-level lock version/));
test('rejects a mismatched root lock version', () => check((_, copy) => { copy.packages[''].version += '-rc.0'; }, /root lock version/));
test('rejects manifest and lock spec mismatch', () => check((pkg) => { pkg.dependencies[leaf] = '4.0.0'; }, /root lock dependencies/));
test('rejects an RC Fjell spec even when manifest and lock agree', () => check((pkg, copy) => {
  pkg.dependencies[leaf] = copy.packages[''].dependencies[leaf] = '5.0.0-rc.0';
}, /exact stable Fjell version/));
test('rejects a prerelease resolution', () => check((_, copy) => { copy.packages[prod].version += '-rc.0'; }, /resolve to a stable version/));
test('rejects a local production resolution', () => check((_, copy) => { copy.packages[prod].resolved = 'file:../logging'; }, /official registry/));
test('rejects an unpinned production resolution', () => check((_, copy) => { delete copy.packages[prod].integrity; }, /integrity pin/));
