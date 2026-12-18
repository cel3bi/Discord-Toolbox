import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeScope } from '../src/engine/filters.js';
import { createReview } from '../src/engine/review.js';
import { confirmCopy, nameList } from '../src/ui/confirm-sheet.js';

const ME = '100000000000000001';
const dm = (n, extra = {}) => ({
  channelId: `30000000000000000${n}`, userId: `20000000000000000${n}`, kind: 'dm', name: `P${n}`, status: 'friend',
  expected: { messages: 10 }, ...extra,
});
const cleaner = (items, extra = {}) => createReview({
  accountId: ME, accountName: 'Test Me', tool: 'dm-cleaner', scope: normalizeScope({}), items, ...extra,
}, { now: 0 });

test('names are listed short', () => {
  assert.equal(nameList([{ name: 'Ada' }]), 'Ada');
  assert.equal(nameList([{ name: 'Ada' }, { name: 'Ben' }]), 'Ada and Ben');
  assert.equal(nameList([{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }, { name: 'E' }]), 'A, B, C and 2 more');
});

test('Delete asks once and says what goes, where and what happens after', () => {
  const copy = confirmCopy(cleaner([dm(1), dm(2, { after: 'block-close' })]));
  assert.equal(copy.title, 'Delete your messages?');
  assert.equal(copy.confirm, 'Delete 20 messages');
  assert.equal(copy.risky, true);
  const facts = Object.fromEntries(copy.facts);
  assert.equal(facts['Chats (2)'], 'P1 and P2');
  assert.equal(facts['My messages'], 'about 20');
  assert.equal(facts.Then, '1 chat closed, 1 person blocked');
  assert.equal(facts.Account, 'Test Me');
  assert.match(copy.notes.join(' '), /can’t be recovered/);
  assert.match(copy.notes.join(' '), /Stop stays available/);
});

test('chats not counted yet are counted as the run goes', () => {
  const copy = confirmCopy(cleaner([dm(1), dm(2, { expected: { messages: 0, known: false } })]));
  assert.equal(Object.fromEntries(copy.facts)['My messages'], 'Counted as it goes');
  assert.equal(copy.confirm, 'Delete my messages');
});

test('People and Tidy up name the action in the title and the button', () => {
  const review = createReview({
    accountId: ME, accountName: 'Test Me', tool: 'people', scope: null,
    items: [1, 2, 3].map((n) => ({ userId: `20000000000000000${n}`, kind: 'dm', name: `P${n}`, expected: { messages: 0 }, action: 'unfriend' })),
  }, { now: 0 });
  const copy = confirmCopy(review);
  assert.equal(copy.title, 'Unfriend 3 people?');
  assert.equal(copy.confirm, 'Unfriend 3 people');
  assert.equal(copy.risky, true);
  assert.match(copy.notes.join(' '), /friend list is saved/);
  const read = confirmCopy(createReview({
    accountId: ME, tool: 'tidy', scope: null,
    items: [{ channelId: '300000000000000001', kind: 'dm', name: 'A', expected: { messages: 0 }, action: 'mark-read' }],
  }, { now: 0 }));
  assert.equal(read.title, 'Mark 1 chat read?');
  assert.equal(read.risky, false);
});
