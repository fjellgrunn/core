# Source map · @fjell/core 5.0.3

Resolve `@fjell/core` in the consuming workspace. Check the exact export map, declarations and ESM entry point before generating an import.

## Start here

- [`isPriKeyEqual`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/src/key/KUtils.ts#L155) · declaration
- [`isPriKeyEqualNormalized`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/src/key/KUtils.ts#L63) · declaration
- [`isComKeyEqual`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/src/key/KUtils.ts#L173) · declaration
- [`extractKeyTypeArray`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/src/key/KUtils.ts#L279) · declaration

Use exact equality for stored identities. Compare the typed and normalized primary-key results explicitly when the transport supplies a string. On composite keys, inspect every parent with the kind path intact.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`KUtils`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L34)
- [`isItemKeyEqual`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L35)
- [`should return true for equal primary keys`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L36)
- [`should return false for different primary keys`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L42)
- [`should return true for equal composite keys`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L48)
- [`should return false for different composite keys`](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts#L62)

The [reference file](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts) comes from `67edb37604714f4361a25a2c462486b11b4b060d`. Its SHA-256 is `81e4ee28079c7350265232e8b07bd272707d07891258ec56f7962300687aebc1`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Substitute an otherwise identical record with a different parent. Stop before exposing it. A local-ID-only comparison would incorrectly accept it.

[Run the source checks](verify.md) · [Plan an integration](use.md)
