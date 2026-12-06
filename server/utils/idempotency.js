const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 1000;

const processedKeys = new Map();

export function hasProcessedKey(key) {
  if (!key) return false;
  const expiresAt = processedKeys.get(key);
  if (!expiresAt) return false;

  if (Date.now() > expiresAt) {
    processedKeys.delete(key);
    return false;
  }
  return true;
}

export function markKeyProcessed(key, ttlMs = DEFAULT_TTL_MS) {
  if (!key) return;

  if (processedKeys.size >= MAX_ENTRIES) {
    // Map preserves insertion order, so the first key is the oldest entry
    const oldestKey = processedKeys.keys().next().value;
    if (oldestKey) {
      processedKeys.delete(oldestKey);
    }
  }

  processedKeys.set(key, Date.now() + ttlMs);
}
