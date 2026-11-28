import { useState } from "react";
import { fmtDate, plural } from "../components/bits";
import { SUITS } from "../content/cards";
import { FORMS } from "../content/forms";
import { href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";
import { formTally, pageWords, suitTally } from "../store/stats";

export function Book() {
  const { book } = useBook();
  const [filter, setFilter] = useState<string>("all");
  const pages = [...book.pages]
    .filter((p) => filter === "all" || (filter === "loose" ? !p.threadId : p.threadId === filter))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const tally = suitTally(book.pages);
  const forms = formTally(book.pages);
  const formed = book.pages.filter((p) => p.formId).length;
  const answered = book.pages.filter((p) => p.cardId).length;
  const thread = (id: string | null) => book.threads.find((t) => t.id === id)?.name;

  if (!book.pages.length)
    return (
      <main className="wrap">
        <h1 className="h1">The book</h1>
        <p className="lead">No pages yet. <a href={href({ name: "today" })}>Write the first one</a>.</p>
      </main>
    );

  return (
    <main className="wrap book">
      <h1 className="h1">The book</h1>
      <div className="book-tools">
        <label className="field inline">
          <span className="label">Show</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All pages ({book.pages.length})</option>
            <option value="loose">Loose pages</option>
            {book.threads.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        {filter !== "all" && filter !== "loose" && (
          <a className="link" href={href({ name: "chapter", id: filter })}>
            Open this chapter
          </a>
        )}
      </div>

      <ul className="rows pages">
        {pages.map((p) => (
          <li key={p.id}>
            <a className="row" href={href({ name: "page", id: p.id })}>
              <span className="label date">{fmtDate(p.createdAt)}</span>
              <span className={"row-title" + (p.title ? "" : " no-point")}>{p.title || firstLine(p.body)}</span>
              <span className="label">
                {thread(p.threadId) ?? "Loose"} · {p.title ? plural(pageWords(book, p), "word") : "no point yet"}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {answered >= 3 && (
        <section className="suits" aria-labelledby="suits-h">
          <h2 id="suits-h" className="h2">The moves you make</h2>
          <p className="note">
            How many pages answered each kind of card. A short bar is a move you have practised less.
          </p>
          <ul className="suit-bars">
            {SUITS.map((s) => {
              const n = tally.get(s.id) ?? 0;
              const max = Math.max(1, ...[...tally.values()]);
              return (
                <li key={s.id}>
                  <span className="suit-name">{s.name}</span>
                  <span className="suit-bar" aria-hidden="true">
                    <span style={{ width: `${(n / max) * 100}%` }} />
                  </span>
                  <span className="label num">{n}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {formed >= 3 && (
        <section className="suits" aria-labelledby="forms-h">
          <h2 id="forms-h" className="h2">The forms you write in</h2>
          <p className="note">
            How many pages were written in each form, and how many stayed inside its word window. Counts only; a page
            outside the window is still a page.
          </p>
          <ul className="suit-bars">
            {FORMS.map((f) => {
              const t = forms.get(f.id) ?? { written: 0, kept: 0 };
              const max = Math.max(1, ...[...forms.values()].map((x) => x.written));
              return (
                <li key={f.id}>
                  <span className="suit-name">{f.name}</span>
                  <span className="suit-bar" aria-hidden="true">
                    <span style={{ width: `${(t.written / max) * 100}%` }} />
                  </span>
                  <span className="label num">{t.written ? `${t.written} · ${t.kept} kept` : "0"}</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </main>
  );
}
