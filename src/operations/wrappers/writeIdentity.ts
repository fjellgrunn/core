type Location = { readonly kt: string; readonly lk: number | string };
type Identity = {
  readonly kt: string;
  readonly pk: number | string;
  readonly loc?: readonly Location[];
};

// Validate agreement, not just each key's shape. A correct primary ID under a
// different ancestor still identifies a different item. Do not log either key.
export function assertWriteIdentity(
  body?: Identity, target?: Identity, locations?: readonly Location[]
): void {
  if (body && target && (body.kt !== target.kt || body.pk !== target.pk)) {
    throw new Error('Conflicting item and target identities');
  }
  const path = target?.loc ?? locations ?? body?.loc;
  if (!path) return;
  for (const candidate of [body?.loc, target?.loc, locations]) {
    if (candidate && (candidate.length !== path.length ||
      candidate.some((loc, i) => loc.kt !== path[i].kt || loc.lk !== path[i].lk))) {
      throw new Error('Conflicting parent locations for write');
    }
  }
}
