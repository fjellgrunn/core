#!/usr/bin/env bash
set -euo pipefail
root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)"
[[ $# -ge 1 && $# -le 2 && -f "$1" ]]
archive="$(realpath -- "$1")"
if [[ $# == 2 ]]; then
  consumer="$2"
  mkdir "$consumer"
else
  consumer="$(mktemp -d)"
  trap 'rm -rf -- "$consumer"' EXIT
fi
cd "$consumer"
export npm_config_registry=https://registry.npmjs.org
printf '%s\n' '{"name":"fjell-core-packed-consumer","version":"0.0.0","private":true,"type":"module"}' > package.json
npm install --ignore-scripts --no-audit --no-fund --save-exact "$archive"
node --input-type=module - "$root" "$archive" <<'JS'
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const [root, archive] = process.argv.slice(2);
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const expected = read(`${root}/package.json`);
const sourceLock = read(`${root}/package-lock.json`).packages;
const packages = read('package-lock.json').packages;
const core = packages['node_modules/@fjell/core'];
assert.equal(core.version, expected.version);
assert.deepEqual(core.dependencies, expected.dependencies);
assert.equal(core.integrity, 'sha512-' + createHash('sha512').update(readFileSync(archive)).digest('base64'));
const names = ['core', 'logging', 'types', 'validation'];
assert.deepEqual(Object.keys(packages).filter((path) => path.includes('/@fjell/')).sort(),
  names.map((name) => `node_modules/@fjell/${name}`).sort());
for (const name of names.slice(1)) {
  const path = `node_modules/@fjell/${name}`;
  const version = expected.dependencies[`@fjell/${name}`];
  assert.equal(packages[path].version, version);
  assert.equal(packages[path].resolved, `https://registry.npmjs.org/@fjell/${name}/-/${name}-${version}.tgz`);
  assert.match(packages[path].integrity, /^sha512-/);
  assert.equal(packages[path].integrity, sourceLock[path].integrity);
}
JS
runtime=$(node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { createCoordinate } from '@fjell/core';
import { createCoordinate as browserCoordinate } from '@fjell/core/browser';
import { validateKey } from '@fjell/validation';
import { getLogger } from '@fjell/logging';
const coordinate = createCoordinate('person');
assert.deepEqual(coordinate.kta, ['person']);
const browser = browserCoordinate('person');
assert.deepEqual(browser.kta, coordinate.kta);
assert.deepEqual(browser.scopes, coordinate.scopes);
assert.equal(browser.toString(), coordinate.toString());
assert.doesNotThrow(() => validateKey({ kt: 'person', pk: 'alex' }, coordinate, 'get'));
assert.throws(() => validateKey({ kt: 'other', pk: 'alex' }, coordinate, 'get'));
assert.equal(typeof getLogger('core-packed-consumer').debug, 'function');
console.log('Packed Core runtime passed');
JS
)
[[ "$runtime" == 'Packed Core runtime passed' ]]
printf '%s\n' "$runtime"
cat > contract.ts <<'TS'
import { createCoordinate } from '@fjell/core';
import { createCoordinate as browserCoordinate } from '@fjell/core/browser';
import { validateKey } from '@fjell/validation';
import type { Coordinate, PriKey } from '@fjell/types';
const key: PriKey<'person'> = { kt: 'person', pk: 'alex' };
const coordinate: Coordinate<'person'> = createCoordinate('person');
validateKey(key, coordinate, 'get');
validateKey(key, browserCoordinate('person'), 'get');
// @ts-expect-error: a string is not a Fjell coordinate's key type.
const wrong: PriKey<'person'> = 'alex';
void wrong;
TS
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module NodeNext --strict --skipLibCheck false --noEmit contract.ts
printf '%s\n' 'Strict NodeNext passed'
node "$root/node_modules/typescript/bin/tsc" --target ES2022 --module ESNext --moduleResolution Bundler --strict --skipLibCheck false --noEmit contract.ts
printf '%s\n' 'Strict Bundler passed'
npm audit --omit=dev --audit-level=info --json > audit.json
node -e 'require("node:assert/strict").equal(require("./audit.json").metadata.vulnerabilities.total, 0)'
printf '%s\n' 'Zero production audit findings'

# Read both streams after exit so this covers the packaged logger and its queue.
diagnostics=$(LOG_LEVEL=TRACE node --input-type=module 2>&1 <<'JS'
import assert from 'node:assert/strict';
import { createCoordinate, createGetWrapper, toKeyTypeArray } from '@fjell/core';
const address = createCoordinate(['registration', 'team'], ['scope-sentinel']);
const key = { kt: 'registration', pk: 0, loc: [{ kt: 'team', lk: 'owner-sentinel' }] };
assert.deepEqual(toKeyTypeArray(key), address.kta);
const cause = new Error('driver-sentinel');
const get = createGetWrapper(address, async requested => {
  assert.equal(requested, key);
  throw cause;
}, { debug: true, operationName: 'method-sentinel' });
await assert.rejects(get(key), error => error.cause === cause);
JS
)
[[ "$diagnostics" == *'createCoordinate'* && "$diagnostics" == *'toKeyTypeArray'* ]]
[[ "$diagnostics" == *'Key validation passed'* && "$diagnostics" == *'get failed'* ]]
[[ "$diagnostics" != *'sentinel'* ]]
printf '%s\n' 'Packed Core diagnostics passed'
