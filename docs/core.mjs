import { isPriKeyEqual, isPriKeyEqualNormalized } from "@fjell/core";

const numeric = { kt: "account", pk: 0 };
const text = { kt: "account", pk: "0" };
console.log(
  isPriKeyEqual(numeric, text),
  isPriKeyEqualNormalized(numeric, text)
);
