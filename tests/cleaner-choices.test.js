import test from 'node:test';
import assert from 'node:assert/strict';
import { afterSummary, deleteChoice, SHOW, showCount, showFor } from '../src/ui/cleaner-choices.js';
import { stableOrder } from '../src/ui/stable-list.js';

const chats = [
  { id: '1', kind: 'dm', status: 'friend' },
  { id: '2', kind: 'dm', status: 'none' },
  { id: '3', kind: 'dm', status: 'blocked' },
  { id: '4', kind: 'group', status: 'group' },
  { id: '5', kind: 'dm', status: 'deleted' },
];

test('the Show chips match the filter and count each kind', () => {
  assert.equal(showFor([]), 'all');
  assert.equal(showFor(['friend']), 'friends');
  assert.equal(showFor(['group']), 'groups');
  assert.equal(showFor(['outgoing', 'incoming', 'deleted', 'blocked', 'none']), 'not-friends', 'order does not matter');
  assert.equal(showFor(['friend', 'group']), null, 'a mix matches no chip');
  const count = (id) => showCount(SHOW.find((entry) => entry.id === id), chats);
  assert.equal(count('all'), 5);
  assert.equal(count('friends'), 1);
  assert.equal(count('not-friends'), 3, 'everyone with a DM who is not a friend, blocked included');
  assert.equal(count('groups'), 1);
});

test('the Delete choice reads the scope and falls back to custom', () => {
  assert.equal(deleteChoice({ range: { mode: 'all' }, kinds: {} }), 'all');
  assert.equal(deleteChoice({ range: { mode: 'older-than', olderThanDays: 365 }, kinds: {} }), 'older-365');
  assert.equal(deleteChoice({ range: { mode: 'older-than', olderThanDays: 30 }, kinds: {} }), 'older-30');
  assert.equal(deleteChoice({ range: { mode: 'keep-last', keepLast: 50 }, kinds: {} }), 'keep-50');
  assert.equal(deleteChoice({ range: { mode: 'older-than', olderThanDays: 90 }, kinds: {} }), 'custom');
  assert.equal(deleteChoice({ range: { mode: 'all' }, kinds: { images: true } }), 'custom');
  assert.equal(deleteChoice({ range: { mode: 'all' }, kinds: {}, deleteMessages: false }), 'custom');
});

test('the after line says what happens per kind, groups included', () => {
  const after = { default: 'block-close', overrides: {} };
  assert.equal(afterSummary([chats[1], chats[3]], after), '1 chat blocked and closed, 1 group left');
  assert.equal(afterSummary([chats[0], chats[1]], { default: 'unfriend-close', overrides: {} }), '1 chat unfriended and closed, 1 chat closed');
  assert.equal(afterSummary([chats[3]], { default: 'leave-silent', overrides: {} }), '1 group left quietly');
  assert.equal(afterSummary([chats[0], chats[1]], { default: 'keep', overrides: {} }), '2 chats stay as they are');
  assert.equal(afterSummary([chats[1]], { default: 'keep', overrides: { 2: 'close' } }), '1 chat closed', 'a per-chat override wins');
});

test('the list order holds still while background work adds rows', () => {
  assert.deepEqual(stableOrder([], ['b', 'a']), ['b', 'a']);
  assert.deepEqual(stableOrder(['a', 'b', 'c'], ['c', 'x', 'b', 'a']), ['a', 'b', 'c', 'x'], 'new rows join at the end');
  assert.deepEqual(stableOrder(['a', 'b', 'c'], ['c', 'a']), ['a', 'c'], 'rows that stop matching leave');
  assert.deepEqual(stableOrder(['a', 'b'], ['b', 'a'], { reset: true }), ['b', 'a'], 'a new filter re-sorts');
});
