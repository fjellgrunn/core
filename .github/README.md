# @fjell/core

Provides key comparisons, key type extraction and shared operation errors for Fjell. Use it to compare two record identities without loading either record from storage.

[npm 5.0.3](https://www.npmjs.com/package/@fjell/core/v/5.0.3) · [Release source](https://github.com/fjellgrunn/core/tree/8f0977065c86349a5595a464b846dea3912c0a0c) · [Manifest](https://github.com/fjellgrunn/core/blob/8f0977065c86349a5595a464b846dea3912c0a0c/package.json)

## Compare the ID type as well as its value

Strict equality distinguishes a number from a string. Use normalized equality only when the application explicitly treats these IDs as equivalent.

Save [core.mjs](https://github.com/fjellgrunn/core/blob/working/docs/core.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/core@5.0.3
node core.mjs
```

```js
import { isPriKeyEqual, isPriKeyEqualNormalized } from "@fjell/core";

const numeric = { kt: "account", pk: 0 };
const text = { kt: "account", pk: "0" };
console.log(
  isPriKeyEqual(numeric, text),
  isPriKeyEqualNormalized(numeric, text)
);
```

Expected output

```text
false true
```

## Compare keys and handle operation errors

Compare keys using the complete parent path. The TypeScript package distinguishes exact and normalized comparisons. The Python and Rust store interfaces distinguish a missing record from a failed read.

| API | Use |
| --- | --- |
| `isPriKeyEqual` | Compare two primary keys, including the ID type. |
| `isPriKeyEqualNormalized` | Compare IDs with the normalization rule. Use only where the application accepts this equivalence. |
| `isComKeyEqual` | Compare contained record keys, including their parents. |
| `extractKeyTypeArray` | Read the ordered key types without resolving the record. |

The comparison functions inspect values in memory. Uniqueness and conditional updates require corresponding checks in the store.

## Application checks

Read A/0, then substitute a result for B/0. Verify that the application rejects it. Test an absent record and an unavailable store as separate outcomes.

## Documentation

[API reference](https://getfjell.com/core.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-core) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-core) · [Tests](https://getfjell.com/core.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/core/blob/working/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-core) · [Agent guide](https://getfjell.com/agents.html#guide-core)
