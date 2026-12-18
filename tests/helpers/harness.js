import { createDiscordClient } from '../../src/engine/discord-client.js';
import { AbortedError, createPacer } from '../../src/engine/pacer.js';
import { buildStandardFixture, FIXTURE_NOW } from '../../src/fake/fixtures.js';

// A clock where sleeping just moves time forward.
export function createClock(start = FIXTURE_NOW) {
  let time = start;
  let slept = 0;
  return {
    now: () => time,
    advance(ms) { time += ms; },
    get slept() { return slept; },
    async sleep(ms, signal) {
      if (signal?.aborted) throw new AbortedError();
      const step = Math.max(0, ms);
      time += step;
      slept += step;
      // Yield a macrotask so tests can pause, skip or stop between requests.
      await new Promise((resolve) => setImmediate(resolve));
      if (signal?.aborted) throw new AbortedError();
    },
  };
}

export function setup({ profile = 'careful', bigMessages = 300, seed } = {}) {
  const clock = createClock();
  const fixture = buildStandardFixture({ now: clock.now, bigMessages, seed });
  const { fake } = fixture;
  const getToken = async () => fake.token;
  const client = createDiscordClient({ fetch: fake.fetch, getToken });
  const readClient = createDiscordClient({ fetch: fake.fetch, getToken, readOnly: true });
  const pacer = createPacer({ profile, now: clock.now, sleep: clock.sleep });
  return { ...fixture, clock, client, readClient, pacer, getToken };
}

export const tick = () => new Promise((resolve) => setImmediate(resolve));

export function memoryStorage(initial = null) {
  let value = initial === null ? null : structuredClone(initial);
  let writes = 0;
  return {
    async read() { return value === null ? null : structuredClone(value); },
    async write(next) { writes += 1; value = structuredClone(next); },
    get value() { return value; },
    get writes() { return writes; },
  };
}
