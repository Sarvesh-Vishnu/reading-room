// Today.tsx — the daily loop: choose a passage, copy it, respond to one card, bind the page.
import { useEffect, useMemo, useRef, useState } from "react";
import { CopySurface } from "../components/CopySurface";
import { WritingArea } from "../components/WritingArea";
import { Epigraph, plural } from "../components/bits";
import { getCard, suitName, SUITS, type Genre } from "../content/cards";
import { getForm, windowLabel, windowLine } from "../content/forms";
import { firstLine } from "../store/backup";
import { takeShared, type SharedPassage } from "../store/device";
import { ALL_PASSAGES, getPassage, LIBRARY, passageForDay, type Passage } from "../content/passages";
import { normaliseForCopy } from "../engine/copy";
import { go } from "../router";
import { useBook } from "../store/BookContext";
import type { CustomPassage, Draft, Epigraph as E } from "../store/types";
import { countWords, dayKey, growthWords } from "../store/words";

type Step = "choose" | "own" | "copy" | "respond";

const asPassage = (c: CustomPassage): Passage => ({
  id: c.id, title: c.title, source: c.source, text: c.text,
  collectionId: "own", collection: "Your passages", kind: "quote", custom: true,
});

/** The genre of the passage a draft answers; none for a blank page or your own passage. */
const genreOf = (e: E | null): Genre | null => (e?.passageId ? getPassage(e.passageId)?.genre ?? null : null);

/** A form that would repeat the card's move is avoided (an Ask card never gets "three questions"). */
const avoidFor = (cardId: string | null): string[] => (cardId && getCard(cardId)?.suit === "ask" ? ["three-questions"] : []);

const toEpigraph = (p: Passage): E => ({ passageId: p.id, title: p.title, source: p.source, text: p.text, ...(p.url ? { url: p.url } : {}) });

export function Today() {
  const api = useBook();
  const { book } = api;
  const draft = book.meta.draft;
  const used = useMemo(() => book.pages.slice(-20).map((p) => p.epigraph?.passageId).filter(Boolean) as string[], [book.pages]);
  const own = useMemo(() => book.passages.map(asPassage), [book.passages]);
  const [step, setStep] = useState<Step>(draft ? "respond" : "choose");
  const [passage, setPassage] = useState<Passage>(() => passageForDay(dayKey(), used));
  const [seen, setSeen] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState<SharedPassage | null>(null);

  // A passage shared in from another app (Android) waits on this device; use it once.
  useEffect(() => {
    if (draft) return;
    takeShared().then((s) => {
      if (s) {
        setShared(s);
        setStep("own");
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function another() {
    const skip = new Set([...used, ...seen, passage.id]);
    let pool = ALL_PASSAGES.filter((p) => !skip.has(p.id));
    if (!pool.length) pool = ALL_PASSAGES.filter((p) => p.id !== passage.id);
    setSeen((s) => [...s, passage.id]);
    setPassage(pool[Math.floor(Math.random() * pool.length)]);
  }

  function startRespond(epigraph: E | null, copiedIt: boolean, withCard: boolean) {
    const cardId = withCard ? api.draw(genreOf(epigraph)) : null;
    const d: Draft = {
      epigraph,
      copied: copiedIt,
      cardId,
      redrawn: false,
      formId: api.drawForm(avoidFor(cardId)),
      formRedrawn: false,
      body: "",
      pastedWords: 0,
      title: "",
      threadId: null,
      newThread: "",
    };
    api.saveDraft(d);
    setStep("respond");
  }

  if (step === "respond" && draft) return <Respond draft={draft} />;

  if (step === "own")
    return (
      <OwnPassage
        initial={shared}
        onCancel={() => { setShared(null); setStep("choose"); }}
        onSaved={(p) => {
          setShared(null);
          setPassage(asPassage(p));
          setStep("choose");
        }}
      />
    );

  if (step === "copy") {
    const text = normaliseForCopy(passage.text);
    return (
      <main className="wrap today">
        <p className="step label">Step 1 of 2 · Copy the passage</p>
        <h1 className="h1">{passage.title}</h1>
        <p className="label src">{passage.source}</p>
        <CopySurface text={text} onDone={() => setCopied(true)} />
        {copied ? (
          <div className="after-copy">
            <p className="note">
              You have read it closely. Now answer it.
            </p>
            <button className="btn primary" onClick={() => startRespond(toEpigraph(passage), true, true)} autoFocus>
              Draw a card and respond
            </button>
          </div>
        ) : (
          <p className="quiet-links">
            <button className="link" onClick={() => startRespond(toEpigraph(passage), false, true)}>
              Skip copying and respond
            </button>
            <button className="link" onClick={() => setStep("choose")}>
              Choose a different passage
            </button>
          </p>
        )}
      </main>
    );
  }

  return (
    <main className="wrap today">
      <p className="step label">Today's passage</p>
      <Epigraph e={toEpigraph(passage)} />
      {passage.kind === "summary" && (
        <p className="note">A plain-language summary written for this room, not a quotation.</p>
      )}
      <p className="actions">
        <button className="btn primary" onClick={() => { setCopied(false); setStep("copy"); }}>
          Copy this passage
        </button>
        <button className="btn" onClick={another}>
          Another passage
        </button>
      </p>
      <p className="quiet-links">
        <button className="link" onClick={() => setStep("own")}>
          Bring a passage of your own
        </button>
        <button className="link" onClick={() => startRespond(null, false, false)}>
          Write without a passage
        </button>
      </p>

      <details className="library">
        <summary>Browse the library ({ALL_PASSAGES.length + own.length} passages)</summary>
        {own.length > 0 && <LibraryGroup name="Your passages" blurb="Passages you brought." list={own} pick={setPassage} current={passage.id} />}
        {LIBRARY.map((c) => (
          <LibraryGroup
            key={c.id}
            name={c.name}
            blurb={c.blurb}
            list={ALL_PASSAGES.filter((p) => p.collectionId === c.id)}
            pick={(p) => { setPassage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            current={passage.id}
          />
        ))}
      </details>
    </main>
  );
}

function LibraryGroup({ name, blurb, list, pick, current }: { name: string; blurb: string; list: Passage[]; pick(p: Passage): void; current: string }) {
  return (
    <section className="lib-group">
      <h2 className="h3">{name}</h2>
      <p className="note">{blurb}</p>
      <ul className="rows">
        {list.map((p) => (
          <li key={p.id}>
            <button className={"row" + (p.id === current ? " is-current" : "")} onClick={() => pick(p)} aria-pressed={p.id === current}>
              <span className="row-title">{p.title}</span>
              <span className="label">{p.source} · {plural(countWords(p.text), "word")}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shared text often ends with the page's address; keep the words, and offer the address as the source. */
export function fromShared(s: SharedPassage | null): { text: string; title: string; source: string } {
  if (!s) return { text: "", title: "", source: "" };
  let text = s.text.trim();
  const urlInText = text.match(/\s*(https?:\/\/\S+)\s*$/);
  const url = s.url || urlInText?.[1] || "";
  if (urlInText) text = text.slice(0, urlInText.index).trim();
  let host = "";
  try { host = url ? new URL(url).hostname.replace(/^www\./, "") : ""; } catch { /* not a URL */ }
  return { text: text.replace(/^["\u201C]|["\u201D]$/g, ""), title: "", source: [s.title, host].filter(Boolean).join(", ") };
}

function OwnPassage({ onCancel, onSaved, initial = null }: { onCancel(): void; onSaved(p: CustomPassage): void; initial?: SharedPassage | null }) {
  const { addPassage } = useBook();
  const start = fromShared(initial);
  const [text, setText] = useState(start.text);
  const [title, setTitle] = useState(start.title);
  const [source, setSource] = useState(start.source);
  const words = countWords(text);
  return (
    <main className="wrap today">
      <p className="step label">Bring your own passage</p>
      <h1 className="h1">A line from something you are reading</h1>
      <p className="lead">
        {initial
          ? "Shared from another app. Trim it to the lines you want to answer, and say who wrote it. It is saved with your book and can be used again."
          : "Paste or type the passage. Keep it short, a paragraph or two. It is saved with your book and can be used again."}
      </p>
      <form
        className="form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (words < 3) return;
          onSaved(await addPassage({ text: text.trim(), title: title.trim() || "Untitled passage", source: source.trim() || "Unattributed" }));
        }}
      >
        <label className="field">
          <span className="label">Passage</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} required />
          <span className="label">{plural(words, "word")}{words > 150 ? ". Long passages take a while to copy." : ""}</span>
        </label>
        <label className="field">
          <span className="label">Title</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Untitled passage" />
        </label>
        <label className="field">
          <span className="label">Author and work</span>
          <input value={source} onChange={(e) => setSource(e.target.value)} placeholder="Who wrote it, and where" />
        </label>
        <p className="actions">
          <button className="btn primary" type="submit" disabled={words < 3}>
            Use this passage
          </button>
          <button className="btn" type="button" onClick={onCancel}>
            Back
          </button>
        </p>
      </form>
    </main>
  );
}

function Respond({ draft }: { draft: Draft }) {
  const api = useBook();
  const { book } = api;
  const [d, setD] = useState<Draft>(draft);
  const [saving, setSaving] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [passageOpen, setPassageOpen] = useState(!draft.body);
  const timer = useRef<number | undefined>(undefined);
  const card = d.cardId ? getCard(d.cardId) : undefined;
  const form = getForm(d.formId);
  const total = countWords(d.body);
  const typed = growthWords(d.body, d.pastedWords);

  // autosave a moment after typing stops, and on leaving
  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => api.saveDraft(d), 600);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d]);
  const latest = useRef(d);
  latest.current = d;
  const closed = useRef(false); // set once the page is bound or discarded, so leaving does not save it back
  useEffect(() => () => { if (!closed.current) api.saveDraft(latest.current); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Focus while writing: the header and footer step back as you type, and return on a real
  // mouse move or Escape. Nothing is hidden from a keyboard user who tabs out of the page.
  useEffect(() => {
    const root = document.documentElement;
    let lastX = -1, lastY = -1;
    const show = () => root.classList.remove("is-writing");
    const onMove = (e: MouseEvent) => {
      if (lastX >= 0 && Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY) > 12) show();
      lastX = e.clientX; lastY = e.clientY;
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") show(); };
    const onFocusIn = (e: FocusEvent) => { if (!(e.target as HTMLElement)?.closest?.(".writing")) show(); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      show();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  const set = (patch: Partial<Draft>) => setD((x) => ({ ...x, ...patch }));
  const writing = (body: string, pastedWords: number) => {
    document.documentElement.classList.add("is-writing");
    if (!d.body && body) setPassageOpen(false); // the passage folds once writing starts; it can be reopened
    set({ body, pastedWords });
  };

  async function bind() {
    if (!d.body.trim()) return;
    setSaving(true);
    closed.current = true;
    window.clearTimeout(timer.current);
    const page = await api.bindPage({ draft: d, typedWords: typed });
    go({ name: "page", id: page.id });
  }

  const newChapter = d.newThread !== "";

  return (
    <main className="wrap today respond">
      <p className="step label">{d.epigraph ? "Step 2 of 2 · Respond" : "A blank page"}</p>

      {d.epigraph && (
        <figure className={"epigraph compact" + (passageOpen ? "" : " folded")}>
          <blockquote id="passage-text">{d.epigraph.text}</blockquote>
          <figcaption>
            <span className="ep-title">{d.epigraph.title}</span>
            <button
              className="link"
              aria-expanded={passageOpen}
              aria-controls="passage-text"
              onClick={() => setPassageOpen((o) => !o)}
            >
              {passageOpen ? "Fold the passage" : "Show the whole passage"}
            </button>
          </figcaption>
        </figure>
      )}

      <div className="prompt">
        {card ? (
          <>
            <p className="label">
              {suitName(card.suit)}
              {form ? ` · ${form.as}` : ""} <span className="prompt-move">({SUITS.find((s) => s.id === card.suit)?.move})</span>
            </p>
            <p className="card-text">{card.text}</p>
          </>
        ) : (
          <p className="label">{form ? `Write ${form.as}` : "Write"}</p>
        )}
        {form && (
          <p className="form-line">
            <span className="form-name">{form.name}.</span> {form.instruction}{" "}
            <span className="label">{windowLabel(form)}</span>
          </p>
        )}
        {card?.suit === "connect" && book.pages.length > 0 && (
          <fieldset className="link-picker">
            <legend className="label">Link it to an earlier page (optional)</legend>
            {[...book.pages]
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .slice(0, 8)
              .map((p) => (
                <label key={p.id} className="link-option">
                  <input
                    type="checkbox"
                    checked={!!d.links?.includes(p.id)}
                    onChange={(e) =>
                      set({ links: e.target.checked ? [...(d.links ?? []), p.id] : (d.links ?? []).filter((x) => x !== p.id) })
                    }
                  />
                  <span>{p.title || firstLine(p.body)}</span>
                </label>
              ))}
          </fieldset>
        )}
        <p className="quiet-links">
          {card && !d.redrawn && (
            <button className="link" onClick={() => set({ cardId: api.draw(genreOf(d.epigraph)), redrawn: true })}>
              Another card (once)
            </button>
          )}
          {!card && (
            <button className="link" onClick={() => set({ cardId: api.draw(genreOf(d.epigraph)) })}>
              Draw a card for a prompt
            </button>
          )}
          {!d.formRedrawn && (
            <button
              className="link"
              onClick={() => set({ formId: api.drawForm([...(d.formId ? [d.formId] : []), ...avoidFor(d.cardId)]), formRedrawn: true })}
            >
              Another form (once)
            </button>
          )}
        </p>
      </div>

      <WritingArea
        id="respond"
        label="Your response"
        value={d.body}
        pastedWords={d.pastedWords}
        onChange={writing}
        placeholder="Write here."
        autoFocus
        minRows={form && form.max <= 50 ? 4 : 10}
      />
      <p className="label wordcount" aria-live="polite">
        {plural(total, "word")}
        {form ? ` · ${windowLine(total, form)}` : ""}
        {total !== typed ? ` · ${typed.toLocaleString()} typed (pasted words do not grow the book)` : ""}
        {" · saved in this browser"}
      </p>

      <section className="bind" aria-labelledby="bind-h">
        <h2 id="bind-h" className="h3">Read it back, then bind it</h2>
        <ul className="readback">
          <li>Is there one point?</li>
          <li>Does every sentence serve it?</li>
          <li>Is there a word you would swap for a more exact one?</li>
        </ul>
        <label className="field">
          <span className="label">Your point, in one sentence</span>
          <input
            value={d.title}
            onChange={(e) => set({ title: e.target.value })}
            placeholder="What this page argues. You can leave it for later."
          />
        </label>
        <div className="bind-fields">
          <label className="field">
            <span className="label">Chapter</span>
            <select
              value={d.threadId ?? (newChapter ? "__new" : "")}
              onChange={(e) => {
                const v = e.target.value;
                if (v === "__new") set({ threadId: null, newThread: " " });
                else set({ threadId: v || null, newThread: "", newThreadQuestion: "" });
              }}
            >
              <option value="">No chapter yet (a loose page)</option>
              {book.threads
                .filter((t) => !book.volumes.some((v) => v.threadId === t.id))
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              <option value="__new">Start a new chapter…</option>
            </select>
          </label>
          {newChapter && (
            <label className="field">
              <span className="label">New chapter name</span>
              <input
                value={d.newThread.trimStart()}
                onChange={(e) => set({ newThread: e.target.value || " " })}
                placeholder="A short name"
                autoFocus
              />
            </label>
          )}
        </div>
        {newChapter && (
          <label className="field">
            <span className="label">The question this chapter is trying to answer</span>
            <input
              value={d.newThreadQuestion ?? ""}
              onChange={(e) => set({ newThreadQuestion: e.target.value })}
              placeholder="For example: who keeps the record of what was promised?"
            />
          </label>
        )}
        <p className="actions">
          <button className="btn primary" onClick={bind} disabled={!d.body.trim() || saving}>
            {saving ? "Binding…" : "Bind this page"}
          </button>
          {confirmDiscard ? (
            <>
              <span className="note">Discard this page? It cannot be recovered.</span>
              <button
                className="btn danger"
                onClick={() => {
                  closed.current = true;
                  window.clearTimeout(timer.current);
                  api.saveDraft(null);
                  go({ name: "shelf" });
                }}
              >
                Discard
              </button>
              <button className="btn" onClick={() => setConfirmDiscard(false)}>
                Keep writing
              </button>
            </>
          ) : (
            <button className="link" onClick={() => setConfirmDiscard(true)}>
              Discard
            </button>
          )}
        </p>
      </section>
    </main>
  );
}
