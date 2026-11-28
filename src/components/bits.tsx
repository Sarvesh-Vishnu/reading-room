// bits.tsx — small shared pieces.
import type { Epigraph as E } from "../store/types";
import { getCard, suitName } from "../content/cards";

export function Epigraph({ e, compact }: { e: E; compact?: boolean }) {
  return (
    <figure className={"epigraph" + (compact ? " compact" : "")}>
      <blockquote>{e.text}</blockquote>
      <figcaption>
        <span className="ep-title">{e.title}</span>
        <span className="label">
          {e.url ? (
            <a href={e.url} rel="noreferrer noopener" target="_blank">
              {e.source}
            </a>
          ) : (
            e.source
          )}
        </span>
      </figcaption>
    </figure>
  );
}

export function CardLine({ cardId }: { cardId: string }) {
  const c = getCard(cardId);
  if (!c) return null;
  return (
    <p className="card-line">
      <span className="label">{suitName(c.suit)}</span> <em>{c.text}</em>
    </p>
  );
}

export function fmtDate(iso: string, withYear = true): string {
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

export function plural(n: number, one: string, many = one + "s"): string {
  return `${n.toLocaleString()} ${n === 1 ? one : many}`;
}

export function download(name: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
