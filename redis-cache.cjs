'use strict';
const NAMESPACE = 'fh:cache:v1:';
let client = null;
let connecting = null;
const metrics = { hits: 0, misses: 0, writes: 0, invalidations: 0 };

function ensureClient() {
  if (!process.env.FH_REDIS_URL) return null;
  if (client) return client;
  try {
    const redis = require('redis');
    client = redis.createClient({
      url: process.env.FH_REDIS_URL,
      disableOfflineQueue: true,
      socket: {
        connectTimeout: 2000,
        reconnectStrategy: (retries) => Math.min(5000, 300 + retries * 400)
      }
    });
    client.on('error', () => {});
    connecting = client.connect().catch(() => {}).finally(() => { connecting = null; });
    return client;
  } catch {
    return null;
  }
}

async function readyClient(timeoutMs = 1200) {
  const c = ensureClient();
  if (!c) return null;
  if (c.isReady) return c;
  await new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      c.removeListener('ready', finish);
      resolve();
    };
    c.once('ready', finish);
    if (connecting) connecting.then(() => { if (c.isReady) finish(); });
    setTimeout(finish, timeoutMs);
  });
  return c.isReady ? c : null;
}

function fullKey(key) {
  return key.startsWith('fh:') ? key : NAMESPACE + key;
}

async function getRaw(key) {
  const c = await readyClient(120);
  if (!c) return null;
  try {
    const val = await Promise.race([
      c.get(fullKey(key)),
      new Promise((resolve) => setTimeout(resolve, 150, null))
    ]);
    if (val !== null) metrics.hits++;
    else metrics.misses++;
    return val;
  } catch {
    return null;
  }
}

async function getJson(key) {
  const raw = await getRaw(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function setRaw(key, rawValue, ttlSeconds = 3600) {
  const c = await readyClient(250);
  if (!c) return false;
  const ttl = Math.max(1, Math.floor(Number(ttlSeconds) || 3600));
  try {
    await c.set(fullKey(key), String(rawValue), { EX: ttl });
    metrics.writes++;
    return true;
  } catch {
    return false;
  }
}

async function setJson(key, value, ttlSeconds = 3600) {
  return setRaw(key, JSON.stringify(value), ttlSeconds);
}

async function remember(key, ttlSeconds, loader) {
  const hit = await getJson(key);
  if (hit !== null) return hit;
  const fresh = await loader();
  if (fresh !== undefined && fresh !== null) {
    await setJson(key, fresh, ttlSeconds);
  }
  return fresh;
}

async function del(...keys) {
  const c = await readyClient(250);
  if (!c || !keys.length) return 0;
  try {
    const names = keys.flat().filter(Boolean).map(fullKey);
    if (!names.length) return 0;
    const removed = await c.del(names);
    metrics.invalidations += removed;
    return removed;
  } catch {
    return 0;
  }
}

async function scanKeys(pattern = 'fh:*', maxKeys = 500) {
  const c = await readyClient(500);
  if (!c) return [];
  const found = [];
  try {
    for await (const batch of c.scanIterator({ MATCH: pattern, COUNT: 100 })) {
      const items = Array.isArray(batch) ? batch : [batch];
      for (const k of items) {
        if (k) found.push(String(k));
        if (found.length >= maxKeys) return found.sort();
      }
    }
  } catch {
    try {
      const all = await c.keys(pattern);
      return all.slice(0, maxKeys).sort();
    } catch {}
  }
  return found.sort();
}

async function delPrefix(...prefixes) {
  const c = await readyClient(400);
  if (!c) return 0;
  let removedTotal = 0;
  for (const p of prefixes) {
    const pat = fullKey(p) + '*';
    const keys = await scanKeys(pat, 1000);
    if (keys.length) {
      try {
        const n = await c.del(keys);
        removedTotal += n;
        metrics.invalidations += n;
      } catch {}
    }
  }
  return removedTotal;
}

function parseInfo(text) {
  const out = {};
  for (const line of String(text || '').split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx > 0) out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return out;
}

async function inspect(pattern = '*') {
  const c = await readyClient(1800);
  if (!c) {
    return {
      connected: false,
      urlConfigured: Boolean(process.env.FH_REDIS_URL),
      info: {},
      metrics,
      keys: []
    };
  }
  const [infoRaw, keys] = await Promise.all([
    c.info().catch(() => ''),
    scanKeys(pattern || '*', 300)
  ]);
  const info = parseInfo(infoRaw);
  const rows = [];
  for (const key of keys) {
    try {
      const [type, ttl, pttl] = await Promise.all([
        c.type(key),
        c.ttl(key),
        c.pTTL(key)
      ]);
      let size = 0;
      let preview = '';
      if (type === 'string') {
        size = await c.strLen(key).catch(() => 0);
        const slice = await c.getRange(key, 0, 220).catch(() => '');
        preview = slice.length >= 220 ? slice + '…' : slice;
      } else if (type === 'hash') {
        size = await c.hLen(key).catch(() => 0);
        preview = `Hash (${size} fields)`;
      } else if (type === 'list') {
        size = await c.lLen(key).catch(() => 0);
        preview = `List (${size} items)`;
      } else if (type === 'set') {
        size = await c.sCard(key).catch(() => 0);
        preview = `Set (${size} members)`;
      }
      rows.push({ key, type, ttl, pttl, size, preview });
    } catch {}
  }
  rows.sort((a, b) => a.key.localeCompare(b.key));
  return {
    connected: true,
    info: {
      version: info.redis_version || '8.x',
      usedMemory: info.used_memory_human || '0B',
      maxMemory: info.maxmemory_human || '96M',
      policy: info.maxmemory_policy || 'allkeys-lru',
      uptimeSeconds: Number(info.uptime_in_seconds || 0),
      redisHits: Number(info.keyspace_hits || 0),
      redisMisses: Number(info.keyspace_misses || 0),
      connectedClients: Number(info.connected_clients || 1)
    },
    metrics,
    keys: rows
  };
}

async function getKeyDetail(key) {
  const c = await readyClient(500);
  if (!c) return null;
  const type = await c.type(key);
  if (type === 'none') return null;
  const [ttl, pttl] = await Promise.all([c.ttl(key), c.pTTL(key)]);
  let value = null;
  let size = 0;
  let truncated = false;
  if (type === 'string') {
    size = await c.strLen(key).catch(() => 0);
    if (size > 65536) {
      value = await c.getRange(key, 0, 65535);
      truncated = true;
    } else {
      value = await c.get(key);
    }
  } else if (type === 'hash') {
    value = JSON.stringify(await c.hGetAll(key), null, 2);
    size = Buffer.byteLength(value);
  }
  return { key, type, ttl, pttl, size, truncated, value };
}

async function extendTtl(key, ttlSeconds = 3600) {
  const c = await readyClient(500);
  if (!c) return false;
  const ttl = Math.max(5, Math.min(604800, Math.floor(Number(ttlSeconds) || 3600)));
  return Boolean(await c.expire(key, ttl));
}

async function close() {
  if (client) {
    const c = client;
    client = null;
    try { await c.quit(); } catch {}
  }
}

module.exports = {
  NAMESPACE,
  isConfigured: () => Boolean(process.env.FH_REDIS_URL),
  fullKey,
  readyClient,
  getRaw,
  getJson,
  setRaw,
  setJson,
  remember,
  del,
  delPrefix,
  inspect,
  getKeyDetail,
  extendTtl,
  close,
  metrics
};
