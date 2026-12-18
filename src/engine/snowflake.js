// Discord IDs are snowflakes: a millisecond timestamp in the top bits.
export const DISCORD_EPOCH = 1420070400000n;

const SNOWFLAKE = /^\d{1,20}$/;

export function isSnowflake(value) {
  return typeof value === 'string' && SNOWFLAKE.test(value) && value !== '0';
}

export function snowflakeTime(id) {
  if (!isSnowflake(id)) return null;
  return Number((BigInt(id) >> 22n) + DISCORD_EPOCH);
}

export function snowflakeFromTime(ms) {
  if (!Number.isFinite(ms)) throw new TypeError('A time in milliseconds is required.');
  const offset = BigInt(Math.max(0, Math.floor(ms))) - DISCORD_EPOCH;
  return offset <= 0n ? '0' : (offset << 22n).toString();
}

export function compareSnowflakes(a, b) {
  const left = BigInt(a);
  const right = BigInt(b);
  return left < right ? -1 : left > right ? 1 : 0;
}

export function minSnowflake(ids) {
  let best = null;
  for (const id of ids) if (best === null || compareSnowflakes(id, best) < 0) best = id;
  return best;
}

export function maxSnowflake(ids) {
  let best = null;
  for (const id of ids) if (best === null || compareSnowflakes(id, best) > 0) best = id;
  return best;
}
