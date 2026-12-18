// Reads the channel index from a Discord data package, locally. Only
// messages/index.json and each chat's channel.json are read; message files
// are never opened, and nothing is uploaded anywhere.

import { isSnowflake } from './snowflake.js';

const EOCD = 0x06054b50;
const ZIP64_LOCATOR = 0x07064b50;
const ZIP64_EOCD = 0x06064b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;
const MAX_JSON_BYTES = 32 * 1024 * 1024;

export const INDEX_PATH = /(^|\/)messages\/index\.json$/i;
export const CHANNEL_PATH = /(^|\/)messages\/c?(\d{15,20})\/channel\.json$/i;

async function bytes(blob, start, end) {
  return new DataView(await blob.slice(start, end).arrayBuffer());
}

function u64(view, offset) {
  const low = view.getUint32(offset, true);
  const high = view.getUint32(offset + 4, true);
  return high * 2 ** 32 + low;
}

async function findDirectory(blob) {
  const tail = Math.min(blob.size, 65_557);
  const view = await bytes(blob, blob.size - tail, blob.size);
  for (let offset = view.byteLength - 22; offset >= 0; offset -= 1) {
    if (view.getUint32(offset, true) !== EOCD) continue;
    let entries = view.getUint16(offset + 10, true);
    let size = view.getUint32(offset + 12, true);
    let start = view.getUint32(offset + 16, true);
    if (entries === 0xffff || size === 0xffffffff || start === 0xffffffff) {
      const locatorAt = offset - 20;
      if (locatorAt < 0 || view.getUint32(locatorAt, true) !== ZIP64_LOCATOR) throw new Error('package-unreadable');
      const zip64At = u64(view, locatorAt + 8);
      const zip64 = await bytes(blob, zip64At, zip64At + 56);
      if (zip64.getUint32(0, true) !== ZIP64_EOCD) throw new Error('package-unreadable');
      entries = u64(zip64, 32);
      size = u64(zip64, 40);
      start = u64(zip64, 48);
    }
    return { entries, size, start };
  }
  throw new Error('package-not-zip');
}

export async function listZipEntries(blob) {
  const directory = await findDirectory(blob);
  const view = await bytes(blob, directory.start, directory.start + directory.size);
  const decoder = new TextDecoder();
  const entries = [];
  let offset = 0;
  for (let index = 0; index < directory.entries && offset + 46 <= view.byteLength; index += 1) {
    if (view.getUint32(offset, true) !== CENTRAL) throw new Error('package-unreadable');
    const method = view.getUint16(offset + 10, true);
    let compressedSize = view.getUint32(offset + 20, true);
    let size = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    let localOffset = view.getUint32(offset + 42, true);
    const name = decoder.decode(new Uint8Array(view.buffer, view.byteOffset + offset + 46, nameLength));
    let extra = offset + 46 + nameLength;
    const extraEnd = extra + extraLength;
    while (extra + 4 <= extraEnd) {
      const tag = view.getUint16(extra, true);
      const length = view.getUint16(extra + 2, true);
      if (tag === 0x0001) {
        let field = extra + 4;
        if (size === 0xffffffff) { size = u64(view, field); field += 8; }
        if (compressedSize === 0xffffffff) { compressedSize = u64(view, field); field += 8; }
        if (localOffset === 0xffffffff) { localOffset = u64(view, field); }
      }
      extra += 4 + length;
    }
    entries.push({ name, method, compressedSize, size, localOffset });
    offset = extraEnd + commentLength;
  }
  return entries;
}

export async function readZipEntry(blob, entry) {
  if (entry.size > MAX_JSON_BYTES) throw new Error('package-entry-too-large');
  const header = await bytes(blob, entry.localOffset, entry.localOffset + 30);
  if (header.getUint32(0, true) !== LOCAL) throw new Error('package-unreadable');
  const start = entry.localOffset + 30 + header.getUint16(26, true) + header.getUint16(28, true);
  const data = blob.slice(start, start + entry.compressedSize);
  if (entry.method === 0) return new TextDecoder().decode(await data.arrayBuffer());
  if (entry.method !== 8) throw new Error('package-compression-unsupported');
  const stream = data.stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Response(stream).text();
}

function channelKind(type) {
  if (type === 1 || type === 'DM') return 'dm';
  if (type === 3 || type === 'GROUP_DM') return 'group';
  return null;
}

// index: { "<channelId>": "<name>" | null }, channels: [{ id, type, recipients }]
export function parsePackageChannels(index, channels) {
  const names = index && typeof index === 'object' ? index : {};
  const out = [];
  const seen = new Set();
  for (const channel of channels) {
    const id = String(channel?.id ?? '');
    const kind = channelKind(channel?.type);
    if (!isSnowflake(id) || !kind || seen.has(id)) continue;
    seen.add(id);
    const recipientIds = (Array.isArray(channel.recipients) ? channel.recipients : [])
      .map((value) => String(typeof value === 'object' ? value?.id ?? '' : value))
      .filter(isSnowflake);
    const rawName = typeof names[id] === 'string' ? names[id] : '';
    const name = rawName.replace(/^Direct Message with\s+/i, '').replace(/#0$/, '').slice(0, 120);
    out.push({ channelId: id, kind, recipientIds, name });
  }
  return out;
}

// Reads a package File/Blob and returns its DM and group DM channels.
export async function readPackageChannels(blob, { onProgress } = {}) {
  const entries = await listZipEntries(blob);
  const indexEntry = entries.find((entry) => INDEX_PATH.test(entry.name));
  const channelEntries = entries.filter((entry) => CHANNEL_PATH.test(entry.name));
  if (!indexEntry && channelEntries.length === 0) throw new Error('package-no-messages');
  let index = {};
  if (indexEntry) {
    try {
      index = JSON.parse(await readZipEntry(blob, indexEntry));
    } catch {
      index = {};
    }
  }
  const channels = [];
  let done = 0;
  for (const entry of channelEntries) {
    try {
      channels.push(JSON.parse(await readZipEntry(blob, entry)));
    } catch {
      // A damaged channel file is skipped.
    }
    done += 1;
    if (done % 50 === 0) onProgress?.({ done, total: channelEntries.length });
  }
  onProgress?.({ done, total: channelEntries.length });
  return parsePackageChannels(index, channels);
}
