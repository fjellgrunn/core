# Using @fjell/core 5.0.3 with an agent

Several implementations need the same answer to the question of which Item was requested. Agree on identity before moving values.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `isPriKeyEqual`, `isPriKeyEqualNormalized`, `isComKeyEqual`, `extractKeyTypeArray`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Use exact equality for stored identities. Compare the typed and normalized primary-key results explicitly when the transport supplies a string. On composite keys, inspect every parent with the kind path intact.

**Skip it when appropriate.** A single store with no conversion step already has a tested primary-key comparison.

**First test.** Substitute an otherwise identical record with a different parent. Stop before exposing it. A local-ID-only comparison would incorrectly accept it.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

# Working on @fjell/core

[@fjell/core@5.0.2](https://www.npmjs.com/package/@fjell/core/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d) · [field guide](https://getfjell.com/core.html?language=typescript)

Share the vocabulary for reading an Item and classifying a failure when two backends sit behind one service.

**When to skip it.** Use ordinary equality for a single scalar in a program that has no conversion boundary.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Does the number 0 mean the same thing as the text 0? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

A common operation name cannot make two stores share a transaction or return an equally fresh result.

## Evidence for the change

Read a missing key and then disconnect a test reader. A service outage must remain distinguishable from an absent row.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/core.json), label the result as a proposal.
