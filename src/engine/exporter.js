// "Save a copy first": exports a whole conversation, both sides, as the user
// can see it, to a JSON file and a readable HTML file. Only the user downloads
// it; nothing is stored or sent anywhere else.

import { paced } from './requests.js';

export async function collectConversation({ client, pacer, channelId, signal, onProgress, onWait, cap = 200_000 }) {
  const messages = [];
  let before;
  for (;;) {
    const page = await paced(pacer, 'read', () => client.history(channelId, { before, limit: 100 }), { signal, onWait });
    if (page.kind !== 'ok') throw new Error(`export-${page.kind}`);
    const batch = Array.isArray(page.data) ? page.data : [];
    if (batch.length === 0) break;
    messages.push(...batch);
    onProgress?.({ collected: messages.length });
    if (batch.length < 100 || messages.length >= cap) break;
    before = batch[batch.length - 1].id;
  }
  return messages.reverse();
}

function slimMessage(message) {
  return {
    id: message.id,
    type: message.type,
    timestamp: message.timestamp,
    editedTimestamp: message.edited_timestamp ?? null,
    author: {
      id: message.author?.id ?? null,
      username: message.author?.username ?? null,
      globalName: message.author?.global_name ?? null,
    },
    content: message.content ?? '',
    attachments: (message.attachments ?? []).map((file) => ({ filename: file.filename, url: file.url, size: file.size })),
    embeds: (message.embeds ?? []).length,
    pinned: message.pinned === true,
    reactions: (message.reactions ?? []).map((reaction) => ({ emoji: reaction.emoji?.name ?? '', count: reaction.count ?? 0 })),
    replyTo: message.message_reference?.message_id ?? null,
  };
}

export function toBackupJson(meta, messages, now = Date.now()) {
  return JSON.stringify({
    format: 'discord-toolbox-backup',
    version: 1,
    exportedAt: new Date(now).toISOString(),
    conversation: { id: meta.channelId, kind: meta.kind, name: meta.name },
    messageCount: messages.length,
    messages: messages.map(slimMessage),
  }, null, 2);
}

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export function toBackupHtml(meta, messages, now = Date.now()) {
  const rows = messages.map((message) => {
    const slim = slimMessage(message);
    const who = escapeHtml(slim.author.globalName || slim.author.username || 'Unknown');
    const when = escapeHtml(new Date(slim.timestamp).toLocaleString('en-GB'));
    const files = slim.attachments.map((file) => `<li>${escapeHtml(file.filename)}</li>`).join('');
    return `<article><header><strong>${who}</strong> <time datetime="${escapeHtml(slim.timestamp)}">${when}</time></header>`
      + `<p>${escapeHtml(slim.content).replace(/\n/g, '<br>')}</p>${files ? `<ul>${files}</ul>` : ''}</article>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(meta.name)}: Discord Toolbox backup</title>
<style>
body{font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;max-width:760px;margin:0 auto;padding:24px 16px;color:#1d1f23;background:#fbfaf7}
@media (prefers-color-scheme:dark){body{color:#e9e7e2;background:#16171a}article{border-color:#33353a!important}}
h1{font-size:20px;margin:0 0 4px}.meta{color:#6b6f76;margin:0 0 24px}
article{border-top:1px solid #e3e0d8;padding:10px 0}header{font-size:13px}time{color:#6b6f76;margin-left:6px}p{margin:4px 0;white-space:normal;overflow-wrap:anywhere}
ul{margin:4px 0;padding-left:20px;font-size:13px}
</style></head><body>
<h1>${escapeHtml(meta.name)}</h1>
<p class="meta">${messages.length.toLocaleString('en-US')} messages, saved ${escapeHtml(new Date(now).toLocaleString('en-GB'))} by Discord Toolbox.</p>
${rows}
</body></html>
`;
}

export function backupFileName(meta, extension, now = Date.now()) {
  const safe = String(meta.name ?? 'chat').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'chat';
  return `discord-toolbox-backup-${safe}-${new Date(now).toISOString().slice(0, 10)}.${extension}`;
}
