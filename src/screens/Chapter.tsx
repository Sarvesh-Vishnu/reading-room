// Chapter.tsx — a chapter is a question. Its pages are attempts at an answer, each with a point.
// Binding it into a volume asks first for the thesis, the question it answers and the strongest
// counter-argument (one sentence each), and only then opens the synthesis.
import { useEffect, useState } from "react";
import { WritingArea } from "../components/WritingArea";
import { fmtDate, plural } from "../components/bits";
import { go, href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";
import { CHAPTER_MIN_PAGES, pageWords, SYNTHESIS_MIN_WORDS } from "../store/stats";
import { countWords, growthWords } from "../store/words";

// The volume in progress is a per-browser convenience; it is not part of the book until bound.
interface VolumeDraft {
  title: string;
  thesis: string;
  question: string;
  counter: string;
  framed: boolean;
  body: string;
  pasted: number;
}
const key = (id: string) => `writing-room-synthesis-${id}`;
function loadDraft(id: string): Partial<VolumeDraft> | null {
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
  const [v, setV] = useState<VolumeDraft>(() => ({
    title: thread?.name ?? "",
    thesis: "",
    question: thread?.question ?? "",
    counter: "",
    framed: false,
    body: "",
    pasted: 0,
    ...(loadDraft(id) ?? {}),
  }));
  const [askQuestion, setAskQuestion] = useState("");
  const [binding, setBinding] = useState(false);
  const set = (patch: Partial<VolumeDraft>) => setV((x) => ({ ...x, ...patch }));

  useEffect(() => {
    try {
      if (v.body || v.thesis || v.counter) localStorage.setItem(key(id), JSON.stringify(v));
    } catch {
      /* storage blocked: the draft simply is not kept */
    }
  }, [id, v]);

  if (!thread)
    return (
      <main className="wrap">
        <h1 className="h1">Chapter not found</h1>
        <p className="lead"><a href={href({ name: "book" })}>Back to the book</a></p>
      </main>
    );

  const volume = book.volumes.find((x) => x.threadId === id);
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
  const typed = growthWords(v.body, v.pasted);
  const ready = pages.length >= CHAPTER_MIN_PAGES;
  const frameDone = !!(v.thesis.trim() && v.question.trim() && v.counter.trim());

  return (
    <main className="wrap chapter">
      <p className="label">Chapter in progress · {plural(pages.length, "page")} · {plural(words, "word")}</p>
      <h1 className="h1">{thread.name}</h1>

      {thread.question ? (
        <p className="chapter-question">{thread.question}</p>
      ) : (
        <form
          className="ask-question"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!askQuestion.trim()) return;
            await api.updateThread({ ...thread, question: askQuestion.trim() });
            if (!v.question) set({ question: askQuestion.trim() });
          }}
        >
          <label className="field">
            <span className="label">What question is this chapter trying to answer?</span>
            <input value={askQuestion} onChange={(e) => setAskQuestion(e.target.value)} placeholder="Ask it plainly, in one sentence" />
          </label>
          <button className="btn" type="submit" disabled={!askQuestion.trim()}>
            Set the question
          </button>
        </form>
      )}

      <h2 className="h3">The points so far</h2>
      <ol className="rows">
        {pages.map((p) => (
          <li key={p.id}>
            <a className="row" href={href({ name: "page", id: p.id })}>
              <span className="label date">{fmtDate(p.createdAt)}</span>
              <span className={"row-title" + (p.title ? "" : " no-point")}>{p.title || firstLine(p.body)}</span>
              <span className="label">{p.title ? plural(pageWords(book, p), "word") : "no point yet"}</span>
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
        ) : !v.framed ? (
          <>
            <p className="lead">
              Before the synthesis, say what it will argue. One sentence each. If you cannot write all three yet,
              read the points above again.
            </p>
            <label className="field">
              <span className="label">Thesis: the one claim</span>
              <input value={v.thesis} onChange={(e) => set({ thesis: e.target.value })} placeholder="What these pages add up to" />
            </label>
            <label className="field">
              <span className="label">The question it answers</span>
              <input value={v.question} onChange={(e) => set({ question: e.target.value })} />
            </label>
            <label className="field">
              <span className="label">The strongest counter-argument</span>
              <input value={v.counter} onChange={(e) => set({ counter: e.target.value })} placeholder="What a fair critic would say" />
            </label>
            <p className="actions">
              <button className="btn primary" disabled={!frameDone} onClick={() => set({ framed: true })}>
                Write the synthesis
              </button>
            </p>
          </>
        ) : (
          <div className="synth-grid">
            <div>
              <dl className="frame">
                <dt className="label">Thesis</dt>
                <dd>{v.thesis}</dd>
                <dt className="label">Question</dt>
                <dd>{v.question}</dd>
                <dt className="label">Counter</dt>
                <dd>{v.counter}</dd>
              </dl>
              <button className="link" onClick={() => set({ framed: false })}>
                Change these
              </button>
              <p className="note">
                Argue the thesis from the pages, in at least {SYNTHESIS_MIN_WORDS} typed words. Name the counter-argument and answer it.
              </p>
              <label className="field">
                <span className="label">Volume title</span>
                <input value={v.title} onChange={(e) => set({ title: e.target.value })} />
              </label>
              <WritingArea
                id="synthesis"
                label="Synthesis"
                value={v.body}
                pastedWords={v.pasted}
                onChange={(body, pasted) => set({ body, pasted })}
                placeholder="What do these pages add up to?"
                minRows={12}
              />
              <p className="label wordcount" aria-live="polite">
                {typed.toLocaleString()} of {SYNTHESIS_MIN_WORDS} typed words
                {countWords(v.body) !== typed ? " (pasted words do not count)" : ""}
              </p>
              <p className="actions">
                <button
                  className="btn primary"
                  disabled={typed < SYNTHESIS_MIN_WORDS || !v.title.trim() || binding}
                  onClick={async () => {
                    setBinding(true);
                    const vol = await api.bindVolume(id, v.title, v.body, typed, {
                      thesis: v.thesis,
                      question: v.question,
                      counter: v.counter,
                    });
                    try { localStorage.removeItem(key(id)); } catch { /* ignore */ }
                    go({ name: "volume", id: vol.id });
                  }}
                >
                  Bind the volume
                </button>
              </p>
            </div>
            <aside className="points-aside" aria-label="The chapter's points">
              <p className="label">The points</p>
              <ol>
                {pages.map((p) => (
                  <li key={p.id} className={p.title ? "" : "no-point"}>
                    {p.title || `${firstLine(p.body)} (no point yet)`}
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
