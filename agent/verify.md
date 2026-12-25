# Verify @fjell/core 5.0.3

## Reproduce from source

[Baseline 5.0.2 at 67edb3760471](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d) · [Evidence file](https://github.com/fjellgrunn/core/blob/67edb37604714f4361a25a2c462486b11b4b060d/tests/key/KUtils.test.ts)

Run source checks only from a clean, trusted checkout. An installed package may omit the test suite. The linked baseline predates this documentation package. Repeat the check on the installed version before claiming it passed there. Read the test file, fixtures, hooks and service requirements before running any commands. Installation may download dependencies and execute project build steps.

Use Node.js 24 and the source lockfile. Run npm test separately for broader coverage. Some full test scripts also run formatting or generate output.

```sh
npm ci
npx --no-install vitest run tests/key/KUtils.test.ts
```

## Test the consumer separately

The following is a proposed application exercise. The linked source check covers one part of the problem. It cannot certify the consuming application.

1. Audit the application boundary where a returned record is paired with the requested key. Specify exactly which comparisons use typed equality.
2. **Observe success.** The exact address of A/0 matches itself after a round trip, and returning B/0 for the same request is detected.
3. **Break one assumption.** Substitute an otherwise identical record with a different parent. Stop before exposing it. A local-ID-only comparison would incorrectly accept it.
4. **Check the boundary.** A normalized wire spelling is a transport decision. Keep it out of persistent indexes unless that equivalence is part of the domain.

Start with an assertion that fails for the intended reason. A missing tool, permission failure or skipped case cannot serve as that failure. Restore the correct implementation, repeat both checks and keep the failing fixture in the suite.

## Handoff

Show the comparator or read contract used, the mismatch observation and what the caller received.

Record the revision, runtime, command, exit status and skipped services. Separate the observed baseline, the observed application result and what remains unverified. Stop when the version or surface differs from the one reviewed. Request an updated source reference before proceeding.

[Integration](use.md) · [Machine contract](../FJELL_AGENT.json)
