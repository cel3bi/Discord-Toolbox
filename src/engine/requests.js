import { AbortedError, abortableSleep } from './pacer.js';

export async function paced(pacer, kind, call, {
  signal,
  maxRateRetries = 6,
  maxIndexRetries = 5,
  maxNetworkRetries = 2,
  sleep,
  onWait,
} = {}) {
  let rateRetries = 0;
  let indexRetries = 0;
  let networkRetries = 0;
  const pause = sleep ?? pacer.sleep ?? abortableSleep;
  for (;;) {
    if (signal?.aborted) throw new AbortedError();
    await pacer.wait(kind, signal);
    const outcome = await call();
    const verdict = pacer.record(kind, outcome);
    if (outcome.kind === 'rate-limited') {
      if (rateRetries >= maxRateRetries) return outcome;
      rateRetries += 1;
      onWait?.({ reason: outcome.global ? 'rate-limited-global' : 'rate-limited', ms: verdict.waitMs });
      continue;
    }
    if (outcome.kind === 'indexing') {
      if (indexRetries >= maxIndexRetries) return outcome;
      indexRetries += 1;
      onWait?.({ reason: 'indexing', ms: outcome.retryAfterMs });
      await pause(outcome.retryAfterMs, signal);
      continue;
    }
    if (outcome.kind === 'network' || outcome.kind === 'server') {
      if (networkRetries >= maxNetworkRetries) return outcome;
      networkRetries += 1;
      onWait?.({ reason: outcome.kind, ms: 3000 * networkRetries });
      await pause(3000 * networkRetries, signal);
      continue;
    }
    return outcome;
  }
}
