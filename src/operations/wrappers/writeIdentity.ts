import { ValidationError } from '../../errors/ValidationError.js';

type Location = { readonly kt: string; readonly lk: number | string };
type Identity = {
  readonly kt: string;
  readonly pk: number | string;
  readonly loc?: readonly Location[];
};

// URL segments arrive as strings. Only match the exact decimal spelling of
// a safe integer. Do not parse, trim or change the authoritative key.
function sameId(left: unknown, right: unknown): boolean {
  return left === right ||
    (Number.isSafeInteger(left) && String(left) === right) ||
    (Number.isSafeInteger(right) && String(right) === left);
}

// Validate agreement, not just each key's shape. A correct primary ID under a
// different ancestor still identifies a different item. Do not log either key.
export function assertWriteIdentity(
  operation: 'create' | 'update' | 'upsert', body?: Identity, target?: Identity, locations?: readonly Location[]
): void {
  function conflict(message: string): never {
    const error = new ValidationError(message);
    error.errorInfo.operation.type = operation;
    if (error.errorInfo.details) error.errorInfo.details.retryable = false;
    throw error;
  }
  if (body && target && (body.kt !== target.kt || !sameId(body.pk, target.pk))) {
    conflict('Conflicting item and target identities');
  }
  const path = target?.loc ?? locations ?? body?.loc;
  if (!path) return;
  for (const candidate of [body?.loc, target?.loc, locations]) {
    if (candidate && (candidate.length !== path.length ||
      candidate.some((loc, i) => loc.kt !== path[i].kt || !sameId(loc.lk, path[i].lk)))) {
      conflict('Conflicting parent locations for write');
    }
  }
}
