import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ComKey } from '@fjell/types';
import { createCoordinate } from '../src/Coordinate';
import { toKeyTypeArray } from '../src/key/KUtils';
import { createGetWrapper } from '../src/operations/wrappers/createGetWrapper';

const output = vi.hoisted(() => ({
  debug: vi.fn(), error: vi.fn(), trace: vi.fn(), warning: vi.fn()
}));
vi.mock('../src/logger.js', () => ({ default: { get: () => output } }));

function checkDiagnostics() {
  for (const log of Object.values(output)) {
    for (const args of log.mock.calls) {
      expect(args).toHaveLength(1);
      expect(args[0]).toBeTypeOf('string');
      expect(args[0]).not.toContain('sentinel');
    }
  }
}

describe('operation diagnostics', () => {
  const key: ComKey<'registration', 'team'> = {
    kt: 'registration', pk: 0, loc: [{ kt: 'team', lk: 'owner-sentinel' }]
  };

  beforeEach(() => { vi.clearAllMocks(); });

  test('returns the coordinate and key shape without logging scopes or identifiers', () => {
    const address = createCoordinate(['registration', 'team'], ['league-sentinel']);
    expect(address.toString()).toBe('registration, team - league-sentinel');
    expect(toKeyTypeArray(key)).toEqual(address.kta);
    expect(output.debug).toHaveBeenCalledWith('createCoordinate');
    expect(output.trace).toHaveBeenCalledWith('toKeyTypeArray');
    checkDiagnostics();
  });

  test('keeps a failed read as the cause even when the key cannot be stringified', async () => {
    const address = createCoordinate<'registration', 'team'>(['registration', 'team']);
    const failure = new Error('driver-sentinel');
    const read = vi.fn().mockRejectedValue(failure);
    const get = createGetWrapper(address, read, { debug: true, operationName: 'method-sentinel' });
    const toJSON = vi.fn(() => { throw new Error('cannot serialize'); });
    const requested = { ...key, toJSON };
    await expect(get(requested)).rejects.toHaveProperty('cause', failure);
    expect(read).toHaveBeenCalledExactlyOnceWith(requested);
    expect(toJSON).not.toHaveBeenCalled();
    expect(output.error).toHaveBeenCalledExactlyOnceWith('get failed');
    checkDiagnostics();
  });
});
