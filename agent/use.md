# Core operations in TypeScript · @fjell/core 5.0.3

Several implementations need the same answer to the question of which Item was requested. Agree on identity before moving values.

## Check the fit

A single store with no conversion step already has a tested primary-key comparison.

A normalized wire spelling is a transport decision. Keep it out of persistent indexes unless that equivalence is part of the domain.

## Locate the implementation

Look in the exact installed package directory selected by the consumer's lockfile. Multiple copies can coexist. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d). Use the matching guide as an external reference.

Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

## Start with the public surface

`isPriKeyEqual`, `isPriKeyEqualNormalized`, `isComKeyEqual`, `extractKeyTypeArray`

Use exact equality for stored identities. Compare the typed and normalized primary-key results explicitly when the transport supplies a string. On composite keys, inspect every parent with the kind path intact.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Audit the application boundary where a returned record is paired with the requested key. Specify exactly which comparisons use typed equality.

Keep application policy separate from what a library demonstrates. The exact address of A/0 matches itself after a round trip, and returning B/0 for the same request is detected. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed @fjell/core manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Audit the application boundary where a returned record is paired with the requested key. Specify exactly which comparisons use typed equality. First propose a failing check. Substitute an otherwise identical record with a different parent. Stop before exposing it. A local-ID-only comparison would incorrectly accept it. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Show the comparator or read contract used, the mismatch observation and what the caller received.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)
