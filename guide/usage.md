# Does the number 0 mean the same thing as the text 0?

[@fjell/core@5.0.2](https://www.npmjs.com/package/@fjell/core/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d) · [field guide](https://getfjell.com/core.html?language=typescript)

The same public API offers exact and normalized key comparisons. Choose deliberately at a wire boundary. The two clubs in this exercise have different registration keys.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe core
npm ci
npm test
node scripts/run.mjs --json core
~~~

Look for this observation in the JSON result.

> Explicit normalization matches 0 with its URL spelling. The clubs remain distinct.

A normalized match can combine identifiers. The comparison does not change the types in storage.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-core",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/core": "5.0.2",
    "@fjell/types": "5.0.0"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [core.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/core.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import {
  isPriKeyEqual,
  isPriKeyEqualNormalized,
  isComKeyEqual,
  extractKeyTypeArray,
} from "@fjell/core";
import type { ComKey, PriKey } from "@fjell/types";

const numeric: PriKey<"player"> = { kt: "player", pk: 0 };
const text: PriKey<"player"> = { kt: "player", pk: "0" };
assert.equal(isPriKeyEqual(numeric, text), false);
assert.equal(isPriKeyEqualNormalized(numeric, text), true);

function registration(team: string): ComKey<"registration", "season", "team"> {
  return {
    kt: "registration",
    pk: 0,
    loc: [
      { kt: "season", lk: 2026 },
      { kt: "team", lk: team },
    ],
  };
}
assert.deepEqual(extractKeyTypeArray(registration("harbor")), [
  "registration",
  "season",
  "team",
]);
assert.equal(isComKeyEqual(registration("harbor"), registration("summit")), false);
console.log(
  "Explicit normalization matches 0 with its URL spelling. The clubs remain distinct.",
);
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc core.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc core.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/core.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
