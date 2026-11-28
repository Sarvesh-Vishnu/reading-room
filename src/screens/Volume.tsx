import { fmtDate, plural } from "../components/bits";
import { href } from "../router";
import { firstLine } from "../store/backup";
import { useBook } from "../store/BookContext";

export function Volume({ id }: { id: string }) {
  const { book } = useBook();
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
