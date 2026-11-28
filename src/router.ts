// router.ts — hash routes, so the static build works on any host without rewrites.
import { useEffect, useState } from "react";

export type Route =
  | { name: "shelf" }
  | { name: "today" }
  | { name: "book"; thread?: string }
  | { name: "page"; id: string }
  | { name: "chapter"; id: string }
  | { name: "volume"; id: string }
  | { name: "pack" };

export function parse(hash: string): Route {
  const [, a, b] = hash.replace(/^#/, "").split("/");
  switch (a) {
    case "today": return { name: "today" };
    case "book": return { name: "book" };
    case "page": return b ? { name: "page", id: b } : { name: "book" };
    case "chapter": return b ? { name: "chapter", id: b } : { name: "book" };
    case "volume": return b ? { name: "volume", id: b } : { name: "shelf" };
    case "pack": return { name: "pack" };
    default: return { name: "shelf" };
  }
}

export function href(r: Route): string {
  switch (r.name) {
    case "shelf": return "#/";
    case "today": return "#/today";
    case "book": return "#/book";
    case "page": return `#/page/${r.id}`;
    case "chapter": return `#/chapter/${r.id}`;
    case "volume": return `#/volume/${r.id}`;
    case "pack": return "#/pack";
  }
}

export function go(r: Route): void {
  location.hash = href(r);
}

export function useRoute(): Route {
  const [r, setR] = useState(() => parse(location.hash));
  useEffect(() => {
    const on = () => {
      setR(parse(location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return r;
}
