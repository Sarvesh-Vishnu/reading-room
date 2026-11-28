import { useState } from "react";
import { download, fmtDate, plural } from "../components/bits";
import { essayFilename, essayHtml, exportEssay } from "../store/backup";
import { href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";

export function Volume({ id }: { id: string }) {
  const { book } = useBook();
  const [copied, setCopied] = useState<string | null>(null);
  const v = book.volumes.find((x) => x.id === id);
  if (!v)
    return (
      <main className="wrap">
        <h1 className="h1">Volume not found</h1>
        <p className="lead"><a href={href({ name: "shelf" })}>Back to the shelf</a></p>
      </main>
    );
  const pages = v.pageIds.map((pid) => book.pages.find((p) => p.id === pid)).filter((p) => !!p);
  return (
    <main className="wrap volume">
      <p className="label">Volume · bound {fmtDate(v.boundAt)} · {plural(pages.length, "page")}</p>
      <h1 className="display">{v.title}</h1>
      {v.thesis && <p className="standfirst">{v.thesis}</p>}
      {(v.question || v.counter) && (
        <dl className="frame">
          {v.question && (
            <>
              <dt className="label">The question</dt>
              <dd>{v.question}</dd>
            </>
          )}
          {v.counter && (
            <>
              <dt className="label">The strongest counter-argument</dt>
              <dd>{v.counter}</dd>
            </>
          )}
        </dl>
      )}
      <div className="prose synthesis">
        {v.synthesis.split(/\n{2,}/).map((para, k) => (
          <p key={k}>{para}</p>
        ))}
      </div>
      <section className="export" aria-labelledby="ex-h">
        <h2 id="ex-h" className="h2">Take it out as an essay draft</h2>
        <p className="note">
          The thesis opens it, the synthesis is the body, the passages are quoted with their sources, and a short
          Notes section lists the pages it grew from. Nothing is sent anywhere: it goes to a file or your clipboard.
        </p>
        <p className="actions">
          <button className="btn primary" onClick={() => download(essayFilename(v), exportEssay(v, book), "text/markdown")}>
            Download the draft (.md)
          </button>
          <button
            className="btn"
            onClick={async () => {
              try {
                const html = essayHtml(v, book);
                const md = exportEssay(v, book);
                if ("ClipboardItem" in window) {
                  await navigator.clipboard.write([
                    new ClipboardItem({
                      "text/html": new Blob([html], { type: "text/html" }),
                      "text/plain": new Blob([md], { type: "text/plain" }),
                    }),
                  ]);
                } else {
                  await navigator.clipboard.writeText(md);
                }
                setCopied("Copied. Paste it into Substack or your blog editor.");
              } catch {
                setCopied("This browser would not allow copying. Download the draft instead.");
              }
            }}
          >
            Copy for Substack or a blog
          </button>
        </p>
        {copied && <p className="nudge" role="status">{copied}</p>}
        <div className="publish-check">
          <p className="label">Before you publish</p>
          <ul>
            <li>One thesis, stated once in full and echoed at the end, not restated.</li>
            <li>
              The counter-argument is named and answered.
              {v.counter && <> You wrote it as: <em>{v.counter}</em></>}
            </li>
            <li>Every number is linked, dated and defined.</li>
            <li>"I" is you and "you" is the reader, all the way through.</li>
            <li>The ending gives the reader one concrete thing to do or notice.</li>
          </ul>
        </div>
      </section>

      <h2 className="h2">The pages it grew from</h2>
      <ol className="rows">
        {pages.map((p) => (
          <li key={p.id}>
            <a className="row" href={href({ name: "page", id: p.id })}>
              <span className="label date">{fmtDate(p.createdAt)}</span>
              <span className="row-title">{p.title || firstLine(p.body)}</span>
            </a>
          </li>
        ))}
      </ol>
    </main>
  );
}
