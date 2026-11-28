// Pack.tsx — backup, restore, and where the words live.
import { useEffect, useRef, useState } from "react";
import { download, fmtDate, plural } from "../components/bits";
import { backupFilename, exportJson, exportMarkdown, mergeBooks, parseBackup, type MergeStats } from "../store/backup";
import { useBook } from "../store/BookContext";
import { shareableCounts, unprotected } from "../store/stats";
import { backupFileName, backupFileSupported, chooseBackupFile, forgetBackupFile, keepBackupFile, lastWritten } from "../store/backupFile";
import type { Book } from "../store/types";

export function Pack() {
  const api = useBook();
  const { book, persisted } = api;
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<{ book: Book; stats: MergeStats; name: string; exportedAt: string } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const empty = book.pages.length + book.notes.length + book.passages.length === 0;
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileState, setFileState] = useState<string | null>(null);
  const [counts, setCounts] = useState<string | null>(null);
  useEffect(() => {
    if (!backupFileSupported()) return;
    backupFileName().then(setFileName);
    keepBackupFile(book).then((r) => {
      if (r === "needs-permission") setFileState("The browser needs your permission again to update the file.");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onFile(f: File | undefined) {
    setErr(null);
    setMessage(null);
    if (!f) return;
    const r = parseBackup(await f.text());
    if (!r.ok) {
      setErr(r.error);
      return;
    }
    setPending({ book: r.book, stats: mergeBooks(book, r.book).stats, name: f.name, exportedAt: r.exportedAt });
  }

  return (
    <main className="wrap pack">
      <h1 className="h1">Pack your book</h1>
      <p className="lead">
        Your book lives only in this browser, on this device. Download a copy now and then. If the browser clears
        its storage, or you move to another device, you can load the copy back in.
      </p>
      <p className="label status">
        {plural(book.pages.length, "page")} · {plural(book.notes.length, "margin note")} · {plural(book.volumes.length, "volume")}
        {" · "}
        {book.meta.lastBackupAt
          ? `last packed ${fmtDate(book.meta.lastBackupAt)}, ${plural(unprotected(book), "entry", "entries")} since`
          : "never packed"}
      </p>

      <section className="pack-actions" aria-labelledby="dl-h">
        <h2 id="dl-h" className="h2">Download</h2>
        <div className="pack-row">
          <div>
            <button
              className="btn primary"
              disabled={empty}
              onClick={() => {
                download(backupFilename("json"), exportJson(book), "application/json");
                api.markBackedUp();
              }}
            >
              Download the backup (.json)
            </button>
            <p className="note">The full book, exactly. This is the file to load back in.</p>
          </div>
          <div>
            <button
              className="btn"
              disabled={!book.pages.length}
              onClick={() => download(backupFilename("md"), exportMarkdown(book), "text/markdown")}
            >
              Download to read (.md)
            </button>
            <p className="note">
              Every page as plain Markdown with a small header of date, chapter and card. Opens in any text editor,
              Obsidian, or a blog. It cannot be loaded back in.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ul-h">
        <h2 id="ul-h" className="h2">Load a backup</h2>
        <p className="note">
          Loading adds to what is here. Pages already here are kept; where the same page exists in both, the more
          recently edited copy wins. Nothing is deleted.
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          id="file"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <label htmlFor="file" className="btn">
          Choose a backup file
        </label>
        {err && <p className="error" role="alert">{err}</p>}
        {message && <p className="nudge" role="status">{message}</p>}
        {pending && (
          <div className="preview" role="region" aria-label="What this backup would change">
            <p>
              <strong>{pending.name}</strong>
              {pending.exportedAt ? `, packed ${fmtDate(pending.exportedAt)}` : ""}: {plural(pending.book.pages.length, "page")},{" "}
              {plural(pending.book.notes.length, "margin note")}, {plural(pending.book.volumes.length, "volume")}.
            </p>
            <p className="label">
              {pending.stats.added === 0 && pending.stats.updated === 0
                ? "Everything in it is already here."
                : `${plural(pending.stats.added, "new record")} to add, ${plural(pending.stats.updated, "newer copy", "newer copies")} to update.`}
            </p>
            <p className="actions">
              <button
                className="btn primary"
                disabled={pending.stats.added + pending.stats.updated === 0}
                onClick={async () => {
                  const s = await api.importBook(pending.book);
                  setPending(null);
                  if (fileRef.current) fileRef.current.value = "";
                  setMessage(`Loaded. ${plural(s.added, "record")} added, ${plural(s.updated, "record")} updated.`);
                }}
              >
                Add to my book
              </button>
              <button
                className="btn"
                onClick={() => {
                  setPending(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
              >
                Cancel
              </button>
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="mv-h">
        <h2 id="mv-h" className="h2">Move your book to another device</h2>
        <p className="note">
          Each browser keeps its own book. To move it, or to write on a phone and a laptop: download the backup
          here, open the Writing Room on the other device, and load the file under "Load a backup". Loading merges,
          so you can carry the book back and forth without losing pages written on either side.
        </p>
      </section>

      {backupFileSupported() && (
        <section aria-labelledby="bf-h">
          <h2 id="bf-h" className="h2">Keep a backup file updated</h2>
          {fileName ? (
            <>
              <p className="note">
                Writing the book to <strong>{fileName}</strong> on this computer after every page, note and volume
                {lastWritten() ? `, last on ${fmtDate(lastWritten()!)}` : ""}. Put the file in a folder your own cloud
                drive backs up, and the book is safe even if this browser clears its storage.
              </p>
              {fileState && <p className="error">{fileState}</p>}
              <p className="actions">
                {fileState && (
                  <button
                    className="btn"
                    onClick={async () => {
                      const r = await keepBackupFile(book, true);
                      setFileState(r === "written" ? null : "Permission was not given, so the file was not updated.");
                    }}
                  >
                    Allow updating the file
                  </button>
                )}
                <button
                  className="link"
                  onClick={async () => {
                    await forgetBackupFile();
                    setFileName(null);
                  }}
                >
                  Stop updating the file
                </button>
              </p>
            </>
          ) : (
            <>
              <p className="note">
                This browser can keep a backup file on your computer up to date after every page. Choose where it
                lives; a folder your own cloud drive backs up is a good place.
              </p>
              <button
                className="btn"
                disabled={empty}
                onClick={async () => {
                  try {
                    setFileName(await chooseBackupFile(book));
                    api.markBackedUp();
                  } catch {
                    /* the writer closed the picker */
                  }
                }}
              >
                Choose a backup file
              </button>
            </>
          )}
        </section>
      )}

      <section aria-labelledby="sc-h">
        <h2 id="sc-h" className="h2">Share your counts</h2>
        <p className="note">
          If you are trying the Writing Room for someone, this makes a short summary of counts you can send them:
          days written, pages, words, forms and moves. It contains none of your writing. Read it before you copy it.
        </p>
        {counts === null ? (
          <button className="btn" disabled={empty} onClick={() => setCounts(shareableCounts(book))}>
            Show my counts
          </button>
        ) : (
          <>
            <pre className="counts-box">{counts}</pre>
            <p className="actions">
              <button
                className="btn"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(counts);
                    setMessage("Counts copied. Paste them wherever you were asked to send them.");
                  } catch {
                    setMessage("This browser would not allow copying. Select the text above and copy it.");
                  }
                }}
              >
                Copy the counts
              </button>
            </p>
          </>
        )}
      </section>

      <section id="privacy" aria-labelledby="pv-h" className="privacy">
        <h2 id="pv-h" className="h2">Where your words live</h2>
        <p>
          Everything you write is stored in this browser's own storage (IndexedDB) and nowhere else. The Writing Room
          has no server, no accounts, no analytics and no cookies. The page loads its fonts and code from the same
          place it came from, and its security policy forbids it from sending data anywhere.
        </p>
        <p>
          That also means nobody can recover your book for you. Browsers can clear site storage: Safari may do it
          after a few weeks without a visit, and clearing browsing data or using a private window will too.
          {persisted === true
            ? " This browser has agreed to keep your book unless you clear it yourself."
            : persisted === false
              ? " This browser has not promised to keep your storage, so the backup file matters more."
              : ""}{" "}
          The backup file is the only real guarantee.
        </p>
        <p>
          The code is open. You can run your own copy, change it, or read the backup file with your own tools: it is
          plain JSON with pages, margin notes, chapters, volumes and your own passages.
        </p>
      </section>
    </main>
  );
}
