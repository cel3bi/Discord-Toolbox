// Keeps the sign-in token and other secrets out of errors, logs and reports.

const TOKEN_SHAPES = [
  /\b(?:mfa\.)?[\w-]{24,28}\.[\w-]{6}\.[\w-]{27,40}\b/g,
  /\b[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]{20,}\b/g,
];

export function redact(value, secrets = []) {
  let text = typeof value === 'string' ? value : String(value ?? '');
  for (const secret of secrets) {
    if (typeof secret === 'string' && secret.length >= 8) text = text.split(secret).join('[redacted]');
  }
  for (const shape of TOKEN_SHAPES) text = text.replace(shape, '[redacted]');
  return text;
}

// A plain, safe description of an error for the UI or the History log.
export function safeErrorText(error, secrets = []) {
  const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error ?? 'Unknown error');
  return redact(raw, secrets).slice(0, 300);
}
