// db.ts — a small IndexedDB wrapper. One database, one object store per record type,
// and a single "meta" record. Nothing here talks to a network.
import { emptyBook, emptyMeta, STORES, type Book, type Meta, type StoreName } from "./types";

const DB_NAME = "writing-room";
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | null = null;

export function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of [...STORES, "meta"]) if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("The book is open in another tab that needs to close first."));
  });
  return dbPromise;
}

/** For tests: forget the cached connection. */
export function resetDbForTests(): void {
  dbPromise = null;
}

function done(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error("Write aborted"));
  });
}

function all<T>(store: IDBObjectStore): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const r = store.getAll();
    r.onsuccess = () => resolve(r.result as T[]);
    r.onerror = () => reject(r.error);
  });
}

export async function loadBook(): Promise<Book> {
  const db = await openDb();
  const tx = db.transaction([...STORES, "meta"], "readonly");
  const book = emptyBook();
  const [pages, notes, threads, volumes, passages, metas] = await Promise.all([
    all<Book["pages"][number]>(tx.objectStore("pages")),
    all<Book["notes"][number]>(tx.objectStore("notes")),
    all<Book["threads"][number]>(tx.objectStore("threads")),
    all<Book["volumes"][number]>(tx.objectStore("volumes")),
    all<Book["passages"][number]>(tx.objectStore("passages")),
    all<Meta>(tx.objectStore("meta")),
  ]);
  Object.assign(book, { pages, notes, threads, volumes, passages });
  book.meta = { ...emptyMeta(), ...(metas[0] ?? {}) };
  return book;
}

export async function put<S extends StoreName>(store: S, rec: Book[S][number]): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, "readwrite");
  tx.objectStore(store).put(rec);
  await done(tx);
}

export async function remove(store: StoreName, id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, "readwrite");
  tx.objectStore(store).delete(id);
  await done(tx);
}

export async function putMeta(meta: Meta): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("meta", "readwrite");
  tx.objectStore("meta").put(meta);
  await done(tx);
}

/** Write a whole book in one transaction (used by import; it only adds or overwrites). */
export async function writeBook(book: Book): Promise<void> {
  const db = await openDb();
  const tx = db.transaction([...STORES, "meta"], "readwrite");
  for (const s of STORES) for (const r of book[s]) tx.objectStore(s).put(r);
  tx.objectStore("meta").put(book.meta);
  await done(tx);
}

/** Ask the browser not to clear this site's storage under pressure. Returns whether it agreed. */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (!navigator.storage?.persist) return false;
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}
