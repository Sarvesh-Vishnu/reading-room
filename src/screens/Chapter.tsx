import { useEffect, useState } from "react";
import { WritingArea } from "../components/WritingArea";
import { fmtDate, plural } from "../components/bits";
import { go, href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";
import { CHAPTER_MIN_PAGES, pageWords, SYNTHESIS_MIN_WORDS } from "../store/stats";
import { countWords, growthWords } from "../store/words";

// The synthesis in progress is a per-browser convenience; it is not part of the book until bound.
const key = (id: string) => `writing-room-synthesis-${id}`;
function loadSynth(id: string): { title: string; body: string; pasted: number } | null {
  try {
    const s = localStorage.getItem(key(id));
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

export function Chapter({ id }: { id: string }) {
  const api = useBook();
  const { book } = api;
  const thread = book.threads.find((t) => t.id === id);
  const saved = loadSynth(id);
  const [title, setTitle] = useState(saved?.title ?? thread?.name ?? "");
  const [body, setBody] = useState(saved?.body ?? "");
  const [pasted, setPasted] = useState(saved?.pasted ?? 0);
  const [binding, setBinding] = useState(false);

  useEffect(() => {
    try {
      if (body || title !== thread?.name) localStorage.setItem(key(id), JSON.stringify({ title, body, pasted }));
    } catch {
      /* storage blocked: the draft simply is not kept */
    }
  }, [id, title, body, pasted, thread?.name]);

  if (!thread)
    return (
      <main className="wrap">
        <h1 className="h1">Chapter not found</h1>
        <p className="lead"><a href={href({ name: "book" })}>Back to the book</a></p>
      </main>
    );

  const volume = book.volumes.find((v) => v.threadId === id);
  if (volume)
    return (
      <main className="wrap">
        <h1 className="h1">{thread.name}</h1>
        <p className="lead">
          This chapter is bound as <a href={href({ name: "volume", id: volume.id })}>{volume.title}</a>.
        </p>
      </main>
    );
  const pages = book.pages.filter((p) => p.threadId === id).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const words = pages.reduce((a, p) => a + pageWords(book, p), 0);
  const typed = growthWords(body, pasted);
  const ready = pages.length >= CHAPTER_MIN_PAGES;

  return (
    <main className="wrap chapter">
      <p className="label">Chapter in progress · {plural(pages.length, "page")} · {plural(words, "word")}</p>
      <h1 className="h1">{thread.name}</h1>
      <ol className="rows">
        {pages.map((p) => (
          <li key={p.id}>
            <a className="row" href={href({ name: "page", id: p.id })}>
              <span className="label date">{fmtDate(p.createdAt)}</span>
              <span className="row-title">{p.title || firstLine(p.body)}</span>
              <span className="label">{plural(pageWords(book, p), "word")}</span>
            </a>
          </li>
        ))}
      </ol>

      <section className="bind" aria-labelledby="bind-v">
        <h2 id="bind-v" className="h2">Bind it into a volume</h2>
        {!ready ? (
          <p className="lead">
            {plural(CHAPTER_MIN_PAGES - pages.length, "more page")} and this chapter can be bound. A volume needs at least{" "}
            {CHAPTER_MIN_PAGES} pages to argue from.
          </p>
        ) : (
          <>
            <p className="lead">
              Read the pages again, then write one piece that argues a single point from them, in at least{" "}
              {SYNTHESIS_MIN_WORDS} typed words. This is the part you could publish.
            </p>
            <label className="field">
              <span className="label">Volume title</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} />
            </label>
            <WritingArea
              id="synthesis"
              label="Synthesis"
              value={body}
              pastedWords={pasted}
              onChange={(v, p) => { setBody(v); setPasted(p); }}
              placeholder="What do these pages add up to?"
              minRows={12}
            />
            <p className="label wordcount" aria-live="polite">
              {typed.toLocaleString()} of {SYNTHESIS_MIN_WORDS} typed words
              {countWords(body) !== typed ? " (pasted words do not count)" : ""}
            </p>
            <p className="actions">
              <button
                className="btn primary"
                disabled={typed < SYNTHESIS_MIN_WORDS || !title.trim() || binding}
                onClick={async () => {
                  setBinding(true);
                  const v = await api.bindVolume(id, title, body, typed);
                  try { localStorage.removeItem(key(id)); } catch { /* ignore */ }
                  go({ name: "volume", id: v.id });
                }}
              >
                Bind the volume
              </button>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
