import { useState } from "react";
import { WritingArea } from "../components/WritingArea";
import { CardLine, Epigraph, fmtDate, plural } from "../components/bits";
import { getForm, windowLabel } from "../content/forms";
import { href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";
import { linkedFrom } from "../store/stats";
import { growthWords } from "../store/words";

export function PageView({ id }: { id: string }) {
  const api = useBook();
  const { book } = api;
  const page = book.pages.find((p) => p.id === id);
  const [note, setNote] = useState("");
  const [pasted, setPasted] = useState(0);
  const [newChapter, setNewChapter] = useState<string | null>(null);
  const [point, setPoint] = useState<string | null>(null);

  if (!page)
    return (
      <main className="wrap">
        <h1 className="h1">Page not found</h1>
        <p className="lead">
          It may be in a backup you have not loaded here. <a href={href({ name: "book" })}>Back to the book</a>
        </p>
      </main>
    );

  const ordered = [...book.pages].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const i = ordered.findIndex((p) => p.id === id);
  const prev = ordered[i - 1];
  const next = ordered[i + 1];
  const notes = book.notes.filter((n) => n.pageId === id).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const bound = book.volumes.find((v) => v.pageIds.includes(id));
  const thread = book.threads.find((t) => t.id === page.threadId);
  const justBound = Date.now() - new Date(page.createdAt).getTime() < 15000;

  return (
    <main className="wrap page">
      {justBound && (
        <p className="nudge" role="status">
          Bound. Your book now has {plural(book.pages.length, "page")}. <a href={href({ name: "shelf" })}>See the shelf</a>
        </p>
      )}
      <p className="label">
        {fmtDate(page.createdAt)}
        {thread ? (
          <>
            {" · "}
            <a href={href({ name: "chapter", id: thread.id })}>{thread.name}</a>
          </>
        ) : (
          " · Loose page"
        )}
        {" · "}
        {plural(page.typedWords, "typed word")}
      </p>
      <h1 className={"h1" + (page.title ? "" : " no-point")}>{page.title || firstLine(page.body)}</h1>
      {point !== null ? (
        <form
          className="inline-form point-form"
          onSubmit={async (e) => {
            e.preventDefault();
            await api.updatePage({ ...page, title: point.trim() });
            setPoint(null);
          }}
        >
          <label className="field">
            <span className="label">Your point, in one sentence</span>
            <input value={point} onChange={(e) => setPoint(e.target.value)} autoFocus />
          </label>
          <button className="btn" type="submit">Save the point</button>
          <button className="link" type="button" onClick={() => setPoint(null)}>Cancel</button>
        </form>
      ) : (
        <p className="quiet-links point-links">
          <button className="link" onClick={() => setPoint(page.title)}>
            {page.title ? "Reword the point" : "No point yet: add it"}
          </button>
        </p>
      )}

      <div className="page-grid">
        <article className="page-body">
          {page.epigraph && <Epigraph e={page.epigraph} compact />}
          {page.copied && <p className="label">Passage copied by hand before writing</p>}
          {page.cardId && <CardLine cardId={page.cardId} />}
          {(() => {
            const f = getForm(page.formId);
            return f ? (
              <p className="label">
                Written as {f.name.toLowerCase()} ({windowLabel(f)}){page.keptForm ? ", inside the window" : ", outside the window"}
              </p>
            ) : null;
          })()}
          {(() => {
            const to = (page.links ?? []).map((lid) => book.pages.find((p) => p.id === lid)).filter((p) => !!p);
            const from = linkedFrom(book, page.id);
            if (!to.length && !from.length) return null;
            return (
              <div className="links">
                {to.length > 0 && (
                  <p className="label">
                    Answers{" "}
                    {to.map((p, k) => (
                      <span key={p!.id}>
                        {k > 0 && " · "}
                        <a href={href({ name: "page", id: p!.id })}>{p!.title || firstLine(p!.body)}</a>
                      </span>
                    ))}
                  </p>
                )}
                {from.length > 0 && (
                  <p className="label">
                    Answered by{" "}
                    {from.map((p, k) => (
                      <span key={p.id}>
                        {k > 0 && " · "}
                        <a href={href({ name: "page", id: p.id })}>{p.title || firstLine(p.body)}</a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            );
          })()}
          <div className="prose">
            {page.body.split(/\n{2,}/).map((para, k) => (
              <p key={k}>{para}</p>
            ))}
          </div>
        </article>

        <aside className="margin" aria-labelledby="margin-h">
          <h2 id="margin-h" className="h3">Margin notes</h2>
          {notes.length === 0 && (
            <p className="note">Come back to this page later and write what you think now. The page itself stays as you wrote it.</p>
          )}
          <ul className="notes">
            {notes.map((n) => (
              <li key={n.id}>
                <span className="label">{fmtDate(n.createdAt)}</span>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!note.trim()) return;
              await api.addNote(id, note, growthWords(note, pasted));
              setNote("");
              setPasted(0);
            }}
          >
            <WritingArea
              id="note"
              label="Add a margin note"
              value={note}
              pastedWords={pasted}
              onChange={(v, p) => { setNote(v); setPasted(p); }}
              placeholder={notes.length ? "And now?" : "What do you think now?"}
              minRows={3}
            />
            <button className="btn" type="submit" disabled={!note.trim()}>
              Add the note
            </button>
          </form>
        </aside>
      </div>

      <section className="page-tools">
        {bound ? (
          <p className="note">
            Bound in <a href={href({ name: "volume", id: bound.id })}>{bound.title}</a>.
          </p>
        ) : newChapter !== null ? (
          <form
            className="inline-form"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newChapter.trim()) return;
              const t = await api.createThread(newChapter);
              await api.updatePage({ ...page, threadId: t.id });
              setNewChapter(null);
            }}
          >
            <label className="field inline">
              <span className="label">New chapter</span>
              <input value={newChapter} onChange={(e) => setNewChapter(e.target.value)} autoFocus />
            </label>
            <button className="btn" type="submit" disabled={!newChapter.trim()}>
              Create and move
            </button>
            <button className="link" type="button" onClick={() => setNewChapter(null)}>
              Cancel
            </button>
          </form>
        ) : (
          <label className="field inline">
            <span className="label">Chapter</span>
            <select
              value={page.threadId ?? ""}
              onChange={(e) => {
                if (e.target.value === "__new") setNewChapter("");
                else api.updatePage({ ...page, threadId: e.target.value || null });
              }}
            >
              <option value="">Loose page</option>
              {book.threads
                .filter((t) => !book.volumes.some((v) => v.threadId === t.id))
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              <option value="__new">New chapter…</option>
            </select>
          </label>
        )}
      </section>

      <nav className="pager" aria-label="Turn the page">
        {prev ? <a href={href({ name: "page", id: prev.id })}>← {prev.title || firstLine(prev.body)}</a> : <span />}
        {next ? <a href={href({ name: "page", id: next.id })}>{next.title || firstLine(next.body)} →</a> : <span />}
      </nav>
    </main>
  );
}
