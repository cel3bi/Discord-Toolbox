import test from 'node:test';
import assert from 'node:assert/strict';
import { createPacer, formatDuration, PROFILES } from '../src/engine/pacer.js';
import { createClock } from './helpers/harness.js';

test('requests of one kind are spaced by the profile interval', async () => {
  const clock = createClock(0);
  const pacer = createPacer({ profile: 'careful', now: clock.now, sleep: clock.sleep });
  await pacer.wait('write');
  const first = clock.now();
  await pacer.wait('write');
  assert.equal(clock.now() - first, PROFILES.careful.write);
});

test('there is no setting faster than Normal', () => {
  assert.deepEqual(Object.keys(PROFILES), ['careful', 'normal']);
  for (const kind of Object.keys(PROFILES.careful)) assert.ok(PROFILES.normal[kind] < PROFILES.careful[kind]);
  assert.throws(() => createPacer({ profile: 'fast' }), RangeError);
});

test('a 429 waits retry_after plus a margin and slows the pace', async () => {
  const clock = createClock(0);
  const pacer = createPacer({ profile: 'normal', now: clock.now, sleep: clock.sleep });
  await pacer.wait('write');
  const verdict = pacer.record('write', { kind: 'rate-limited', retryAfterMs: 2000, global: false });
  assert.equal(verdict.retry, true);
  assert.ok(verdict.waitMs >= 2000);
  const before = clock.now();
  await pacer.wait('write');
  assert.ok(clock.now() - before >= 2000);
  assert.equal(pacer.multiplier, 1.5);
  assert.equal(pacer.interval('write'), Math.round(PROFILES.normal.write * 1.5));
});

test('a global 429 holds every kind of request', async () => {
  const clock = createClock(0);
  const pacer = createPacer({ profile: 'normal', now: clock.now, sleep: clock.sleep });
  pacer.record('write', { kind: 'rate-limited', retryAfterMs: 5000, global: true });
  const before = clock.now();
  await pacer.wait('read');
  assert.ok(clock.now() - before >= 5000);
});

test('the pace recovers slowly after many successes', () => {
  const clock = createClock(0);
  const pacer = createPacer({ profile: 'normal', now: clock.now, sleep: clock.sleep });
  pacer.record('write', { kind: 'rate-limited', retryAfterMs: 100 });
  const slowed = pacer.multiplier;
  for (let index = 0; index < 20; index += 1) pacer.record('write', { kind: 'ok' });
  assert.ok(pacer.multiplier < slowed);
  assert.ok(pacer.multiplier >= 1);
});

test('estimates and durations read plainly', () => {
  const pacer = createPacer({ profile: 'careful' });
  assert.equal(pacer.estimateMs({ write: 10 }), 10 * PROFILES.careful.write);
  assert.equal(formatDuration(45_000), '45 s');
  assert.equal(formatDuration(5 * 60_000 + 7000), '5 min 7 s');
  assert.equal(formatDuration(2 * 3_600_000 + 5 * 60_000), '2 h 5 min');
});

test('waiting can be aborted', async () => {
  const pacer = createPacer({ profile: 'careful' });
  await pacer.wait('search');
  const controller = new AbortController();
  const waiting = pacer.wait('search', controller.signal);
  controller.abort();
  await assert.rejects(waiting, { name: 'AbortedError' });
});
