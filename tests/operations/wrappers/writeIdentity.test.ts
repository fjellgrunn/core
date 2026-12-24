import type { ComKey, Item } from '@fjell/types';
import { describe, expect, it, vi } from 'vitest';
import {
  createCoordinate, createCreateWrapper, createUpdateWrapper, createUpsertWrapper, DuplicateError
} from '../../../src/index.js';

type Player = Item<'player', 'team', 'league'>;
const key = (league = 0, pk = 0): ComKey<'player', 'team', 'league'> =>
  ({ kt: 'player', pk, loc: [{ kt: 'team', lk: 0 }, { kt: 'league', lk: league }] });
const player: Player = {
  key: key(),
  events: { created: { at: new Date(0) }, updated: { at: new Date(0) }, deleted: { at: null } }
};
function fixture() {
  const coordinate = createCoordinate<'player', 'team', 'league'>(['player', 'team', 'league'], []);
  const write = vi.fn(async () => player);
  return {
    create: createCreateWrapper<Player, 'player', 'team', 'league'>(coordinate, write),
    update: createUpdateWrapper<Player, 'player', 'team', 'league'>(coordinate, write),
    upsert: createUpsertWrapper<Player, 'player', 'team', 'league'>(coordinate, write),
    write
  };
}

describe('write identity', () => {
  it('accepts numeric zero for the primary key and every location', async () => {
    const { create, update, upsert, write } = fixture();
    await expect(create(player, { locations: key().loc })).resolves.toEqual(player);
    await expect(create(player, { key: key() })).resolves.toEqual(player);
    await expect(update(key(), player)).resolves.toEqual(player);
    await expect(upsert(key(), player, key().loc)).resolves.toEqual(player);
    expect(write).toHaveBeenCalledTimes(4);
  });

  it.each([0, 7])('accepts canonical URL text for a numeric body ID and parents (%i)', async id => {
    const { create, update, upsert, write } = fixture();
    const fromURL: Player['key'] = {
      kt: 'player', pk: String(id),
      loc: [{ kt: 'team', lk: '0' }, { kt: 'league', lk: String(id) }]
    };
    const body = { ...player, key: key(id, id) };
    await create(body, { locations: fromURL.loc });
    await update(fromURL, body);
    await upsert(fromURL, body, fromURL.loc);
    expect(write).toHaveBeenCalledTimes(3);
    expect(body.key.pk).toBe(id);
    expect(fromURL.pk).toBe(String(id));
  });

  it.each(['00', ' 0', '+0', '0.0', '1', '0x0'])(
    'does not coerce an unrelated route ID or location (%s)', async id => {
      const { create, update, upsert, write } = fixture();
      const other = { ...key(), pk: id };
      const [team, league] = key().loc;
      const loc: ReturnType<typeof key>['loc'] = [team, { ...league, lk: id }];
      await expect(update(other, player)).rejects.toThrow(/conflict/i);
      await expect(create(player, { locations: loc })).rejects.toThrow(/conflict/i);
      await expect(upsert(key(), player, loc)).rejects.toThrow(/conflict/i);
      expect(write).not.toHaveBeenCalled();
    });

  it('rejects rounded integer text and reports a non-retryable typed conflict', async () => {
    const { update, write } = fixture();
    const unsafe = Number.MAX_SAFE_INTEGER + 1;
    await expect(update({ ...key(), pk: String(unsafe) }, { ...player, key: key(0, unsafe) })).rejects.toMatchObject({
      errorInfo: { code: 'VALIDATION_ERROR', operation: { type: 'update' }, details: { retryable: false } }
    });
    expect(write).not.toHaveBeenCalled();
  });

  it('rejects different ancestors before calling any implementation', async () => {
    const { create, update, upsert, write } = fixture();
    await expect(create(player, { locations: key(7).loc })).rejects.toThrow(/conflict/i);
    await expect(create(player, { key: key(7) })).rejects.toThrow(/conflict/i);
    await expect(update(key(7), player)).rejects.toThrow(/conflict/i);
    await expect(upsert(key(), {}, key(7).loc)).rejects.toThrow(/conflict/i);
    await expect(upsert(key(7), player)).rejects.toThrow(/conflict/i);
    expect(write).not.toHaveBeenCalled();
  });

  it('rejects a different primary identity on an otherwise identical path', async () => {
    const { create, update, upsert, write } = fixture();
    const other = key(0, 1);
    await expect(create(player, { key: other })).rejects.toThrow(/conflict/i);
    await expect(update(other, player)).rejects.toThrow(/conflict/i);
    await expect(upsert(other, player)).rejects.toThrow(/conflict/i);
    expect(write).not.toHaveBeenCalled();
  });

  it.each([0, { pk: 0 }, { id: 0 }, { primary: 0 }])('retains zero in duplicate details (%j)', id => {
    const info = new DuplicateError('already exists', id).toJSON();
    expect(info.context.key?.primary).toBe(0);
    expect(info.context.affectedItems?.[0].id).toBe(0);
  });
});
