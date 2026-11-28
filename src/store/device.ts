// device.ts — a tiny key-value store for things that belong to this device, not to the book:
// the backup file handle, and a passage shared in from another app. It is never exported or synced.
// No window or DOM references, so the service worker can use it too.
const DB = "writing-room-device";

function open(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

async function run<T>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await open();
  return new Promise((res, rej) => {
    const tx = db.transaction("kv", mode);
    const q = f(tx.objectStore("kv"));
    tx.oncomplete = () => { db.close(); res(q.result as T); };
    tx.onerror = () => { db.close(); rej(tx.error); };
  });
}

export const deviceGet = <T>(key: string) => run<T | undefined>("readonly", (s) => s.get(key));
export const deviceSet = (key: string, value: unknown) => run<IDBValidKey>("readwrite", (s) => s.put(value, key));
export const deviceDelete = (key: string) => run<undefined>("readwrite", (s) => s.delete(key));

/** A passage shared in from another app (Android share sheet), waiting to be used. */
export interface SharedPassage {
  text: string;
  title: string;
  url: string;
  at: string;
}

/** Take the waiting shared passage, if any, and clear it so it is used once. */
export async function takeShared(): Promise<SharedPassage | null> {
  try {
    const s = await deviceGet<SharedPassage>("shared");
    if (s) await deviceDelete("shared");
    return s ?? null;
  } catch {
    return null;
  }
}
