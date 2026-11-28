import { useEffect } from "react";
import { href, useRoute } from "./router";
import { useBook } from "./store/BookContext";
import { Book } from "./screens/Book";
import { Chapter } from "./screens/Chapter";
import { Pack } from "./screens/Pack";
import { PageView } from "./screens/PageView";
import { Shelf } from "./screens/Shelf";
import { Today } from "./screens/Today";
import { Volume } from "./screens/Volume";

const THEMES = { system: "Auto theme", light: "Paper", dark: "Study" } as const;
const NEXT = { system: "light", light: "dark", dark: "system" } as const;

export function App() {
  const route = useRoute();
  const { book, ready, error, setTheme } = useBook();
  const theme = book.meta.theme;

  useEffect(() => {
    const el = document.documentElement;
    if (theme === "system") el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const titles: Record<string, string> = {
      shelf: "The Writing Room", today: "Today's page · The Writing Room", book: "The book · The Writing Room",
      page: "A page · The Writing Room", chapter: "A chapter · The Writing Room", volume: "A volume · The Writing Room",
      pack: "Pack your book · The Writing Room",
    };
    document.title = titles[route.name];
  }, [route.name]);

  const nav = (name: "today" | "book" | "pack", label: string) => (
    <a href={href({ name } as never)} aria-current={route.name === name ? "page" : undefined}>
      {label}
    </a>
  );

  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className="top wrap">
        <a className="brand" href={href({ name: "shelf" })}>
          The Writing Room
        </a>
        <nav aria-label="Main">
          {nav("today", "Write")}
          {nav("book", "Book")}
          {nav("pack", "Pack")}
          <button className="link theme" onClick={() => setTheme(NEXT[theme])} aria-label={`Theme: ${THEMES[theme]}. Change theme`}>
            {THEMES[theme]}
          </button>
        </nav>
      </header>
      {error && <p className="wrap error" role="alert">{error}</p>}
      <div id="main" tabIndex={-1}>
        {!ready ? (
          <main className="wrap"><p className="label">Opening your book…</p></main>
        ) : route.name === "shelf" ? <Shelf />
          : route.name === "today" ? <Today />
          : route.name === "book" ? <Book />
          : route.name === "page" ? <PageView key={route.id} id={route.id} />
          : route.name === "chapter" ? <Chapter key={route.id} id={route.id} />
          : route.name === "volume" ? <Volume id={route.id} />
          : <Pack />}
      </div>
      <footer className="foot wrap">
        <p className="label">
          Your words stay in this browser. Nothing is sent anywhere. <a href={href({ name: "pack" })}>Where your words live</a>
        </p>
      </footer>
    </>
  );
}
