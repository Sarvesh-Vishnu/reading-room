// backupFile.ts — optionally keep a backup file on disk up to date, where the browser allows it
// (the File System Access API: Chrome and Edge on desktop). The file handle is kept in its own
// small database on this device, never in the book or its backups. Nothing leaves the computer.
import { exportJson } from "./backup";
import { deviceDelete, deviceGet, deviceSet } from "./device";
import type { Book } from "./types";

type Handle = FileSystemFileHandle & {
  queryPermission?(o: { mode: "readwrite" }): Promise<PermissionState>;
  requestPermission?(o: { mode: "readwrite" }): Promise<PermissionState>;
  createWritable(): Promise<{ write(d: string): Promise<void>; close(): Promise<void> }>;
};
type Picker = (o: object) => Promise<Handle>;

const LAST = "writing-room-backup-file-written";

export function backupFileSupported(): boolean {
  return typeof window !== "undefined" && "showSaveFilePicker" in window;
}

const getHandle = () => deviceGet<Handle>("handle");

export async function backupFileName(): Promise<string | null> {
  try {
    return (await getHandle())?.name ?? null;
  } catch {
    return null;
  }
}

export function lastWritten(): string | null {
  try {
    return localStorage.getItem(LAST);
  } catch {
    return null;
  }
}

/** Ask where to keep the file (must run from a click), then write the book to it. */
export async function chooseBackupFile(book: Book): Promise<string> {
  const picker = (window as unknown as { showSaveFilePicker: Picker }).showSaveFilePicker;
  const handle = await picker({
    suggestedName: "writing-room-book.json",
    types: [{ description: "Writing Room backup", accept: { "application/json": [".json"] } }],
  });
  await deviceSet("handle", handle);
  await write(handle, book);
  return handle.name;
}

export async function forgetBackupFile(): Promise<void> {
  await deviceDelete("handle");
  try { localStorage.removeItem(LAST); } catch { /* ignore */ }
}

async function write(handle: Handle, book: Book): Promise<void> {
  const w = await handle.createWritable();
  await w.write(exportJson(book));
  await w.close();
  try { localStorage.setItem(LAST, new Date().toISOString()); } catch { /* ignore */ }
}

/**
 * After a change: rewrite the file if one was chosen and permission still holds.
 * Returns "needs-permission" when the browser wants the writer to say yes again (after a restart).
 */
export async function keepBackupFile(book: Book, ask = false): Promise<"written" | "none" | "needs-permission"> {
  if (!backupFileSupported()) return "none";
  let handle: Handle | undefined;
  try {
    handle = await getHandle();
  } catch {
    return "none";
  }
  if (!handle) return "none";
  let perm = (await handle.queryPermission?.({ mode: "readwrite" })) ?? "granted";
  if (perm !== "granted" && ask) perm = (await handle.requestPermission?.({ mode: "readwrite" })) ?? "denied";
  if (perm !== "granted") return "needs-permission";
  await write(handle, book);
  return "written";
}
