# @fjell/core playbook

[@fjell/core@5.0.2](https://www.npmjs.com/package/@fjell/core/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d) · [field guide](https://getfjell.com/core.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## 1. Decide before adding a dependency

Share the vocabulary for reading an Item and classifying a failure when two backends sit behind one service. Use ordinary equality for a single scalar in a program that has no conversion boundary.

Read the [decision record](https://getfjell.com/agents/core.json) or run `node src/cli.mjs explain core typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json core` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

A normalized match can combine identifiers. The comparison does not change the types in storage.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `67edb37604714f4361a25a2c462486b11b4b060d`.

~~~sh
git clone --depth 1 --branch v5.0.2 https://github.com/fjellgrunn/core.git inspect-core
cd inspect-core
test "$(git rev-parse HEAD)" = "67edb37604714f4361a25a2c462486b11b4b060d" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/Diagnostics.test.ts tests/errors/DuplicateError.test.ts tests/key/KUtils.ordering.test.ts
~~~

This focused run passed **20 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/Diagnostics.test.ts](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/Diagnostics.test.ts)
- [tests/errors/DuplicateError.test.ts](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/errors/DuplicateError.test.ts)
- [tests/key/KUtils.ordering.test.ts](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.ordering.test.ts)

## 4. Extend the exercise

Test 0, the string 0 and a padded string such as 00 against the actual transport and store. If distinct values map to one address, reject one spelling before writing.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
