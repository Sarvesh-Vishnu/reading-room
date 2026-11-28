import { ShelfFigure } from "../components/ShelfFigure";
import { plural } from "../components/bits";
import { href } from "../router";
import { useBook } from "../store/BookContext";
import { firstLine } from "../store/backup";
import { CHAPTER_MIN_PAGES, counters, returningPage, shelf, shouldNudge, unprotected } from "../store/stats";

export function Shelf() {
  const { book, setAside } = useBook();
  const back = returningPage(book);
  const items = shelf(book);
  const c = counters(book);
  const draft = book.meta.draft;
  const chapters = items.filter((i) => i.kind === "chapter");
  const volumes = items.filter((i) => i.kind === "volume");
  const empty = book.pages.length === 0;

  return (
    <main className="wrap shelf-page">
      <section className="shelf-head">
        <h1 className="display">{empty ? "Read, copy, respond." : "Your shelf"}</h1>
        {empty ? (
          <p className="lead">
            Copy a passage worth reading, then answer it in your own words. Each page you bind joins your book,
            and the book grows on this shelf. It all stays in this browser.
          </p>
        ) : (
          <p className="counts label">
            {plural(c.words, "typed word")} · {plural(c.pages, "page")} · {plural(c.notes, "margin note")} ·{" "}
            {plural(c.days, "day")} written
          </p>
        )}
        <p className="actions">
          <a className="btn primary" href={href({ name: "today" })}>
            {draft ? "Continue today's page" : empty ? "Write your first page" : "Write today's page"}
          </a>
          {!empty && (
            <a className="btn" href={href({ name: "book" })}>
              Open the book
            </a>
          )}
        </p>
      </section>

      <section className="shelf-fig" aria-labelledby="shelf-cap">
        {empty ? (
          <div className="shelf-empty">
            <svg viewBox="0 0 720 60" className="shelf-svg" aria-hidden="true">
              <line x1={8} x2={712} y1={40.5} y2={40.5} className="shelf-line" />
            </svg>
            <p id="shelf-cap" className="note">The shelf is empty. The first page you bind will lie here.</p>
          </div>
        ) : (
          <>
            <ShelfFigure items={items} />
            <p id="shelf-cap" className="note">
              Each spine is as thick as the words typed into it. Solid spines are bound volumes, outlined ones are
              chapters still being written, and loose pages lie flat. Green marks what you added today.
            </p>
          </>
        )}
      </section>

      {back && (
        <section className="returning" aria-labelledby="ret-h">
          <h2 id="ret-h" className="label">From your shelf, {back.label}</h2>
          <p className="returning-title">
            <a href={href({ name: "page", id: back.page.id })}>{back.page.title || firstLine(back.page.body)}</a>
          </p>
          <p className="quiet-links">
            <a className="link" href={href({ name: "page", id: back.page.id })}>What do you think now?</a>
            <button className="link" onClick={() => setAside(back.key)}>Not this one</button>
          </p>
        </section>
      )}

      {shouldNudge(book) && (
        <p className="nudge">
          {plural(unprotected(book), "page or note", "pages and notes")} since your last backup.{" "}
          <a href={href({ name: "pack" })}>Pack a copy of your book</a>
        </p>
      )}

      {(chapters.length > 0 || volumes.length > 0) && (
        <section className="rows-section">
          {chapters.length > 0 && (
            <>
              <h2 className="h2">Chapters in progress</h2>
              <ul className="rows">
                {chapters.map((ch) => (
                  <li key={ch.id}>
                    <a href={href({ name: "chapter", id: ch.id })} className="row">
                      <span className="row-title">
                        {ch.title}
                        {ch.kind === "chapter" && ch.thread.question && (
                          <span className="row-question">{ch.thread.question}</span>
                        )}
                      </span>
                      <span className="label">
                        {plural(ch.pages, "page")} ·{" "}
                        {ch.kind === "chapter" && ch.ready
                          ? "ready to bind"
                          : `${CHAPTER_MIN_PAGES - ch.pages} more to bind`}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {volumes.length > 0 && (
            <>
              <h2 className="h2">Volumes</h2>
              <ul className="rows">
                {volumes.map((v) => (
                  <li key={v.id}>
                    <a href={href({ name: "volume", id: v.id })} className="row">
                      <span className="row-title">{v.title}</span>
                      <span className="label">
                        {plural(v.pages, "page")} · {plural(v.words, "word")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </main>
  );
}
