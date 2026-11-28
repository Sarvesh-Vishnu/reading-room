# The Writing Room

Copy a passage worth reading. Answer it in your own words. Bind the page into a book that grows on a shelf.

Each day starts with a short passage from a library of 91: Ambedkar, the Constitution of India, landmark
judgments, laws, speeches, literature, poetry, rights and the city, science and evidence, or something
you bring yourself. You copy it by hand, which slows
you down enough to actually read it. Nothing is timed or scored; copying is reading, not a test. Then one prompt card asks for one thinking move (steelman,
falsify, so what, example, define, connect, ask), and you write.

Each card pairs a thinking move with a form to write in: one sentence, exactly fifty words, three
questions, one paragraph with one job, claim-evidence-counter, a letter, a dialogue with the author,
or an explanation for a twelve-year-old. Forms open up as the book grows (short ones first) and each
has a word window that is shown, never enforced.

The book is built like an argument. Each page ends with its point in one sentence, which becomes its
title. Each chapter opens with the question it is trying to answer. A chapter with three or more pages
can be bound into a volume once you write its thesis, the question it answers and the strongest
counter-argument, and then a synthesis of at least 200 words arguing one point from them. That synthesis is the piece you
could publish. You can come back to any old page and add a dated margin note; the page itself stays
as you wrote it, so you can see how your thinking moved.

Only typed words grow the book. Pasted text is fine to use, but it does not count.

A Connect card lets a page link to the earlier pages it answers, and each page shows what it answers
and what answers it. About a week, a month and a season after you write a page, the shelf offers it
back once: "what do you think now?". There are no reminders or notifications.

A bound volume can be taken out as an essay draft: a Markdown file, or rich text on the clipboard for
Substack or a blog. Your own production checklist sits beside the export.

## Your data

There is no server. Your book lives in your browser's IndexedDB and nowhere else. The built site's
Content Security Policy sets `connect-src 'none'`, so the page cannot send anything anywhere. The
fonts are self-hosted, and there are no analytics or cookies.

So the backup is yours to keep. **Pack** downloads:

- `book-YYYY-MM-DD.json`: the full book, which you can load back in (here or in your own copy).
- `book-YYYY-MM-DD.md`: every page as Markdown with YAML frontmatter, for reading, Obsidian or a blog.

Loading a backup merges by id: the more recently edited copy of a record wins, and nothing is deleted.

## Backup format (schema 1)

```jsonc
{
  "app": "the-writing-room",
  "schema": 1,
  "exportedAt": "2026-11-26T12:00:00.000Z",
  "book": {
    "pages": [{
      "id": "p-…", "createdAt": "ISO", "updatedAt": "ISO",
      "title": "its point, in one sentence (empty = no point yet)", "threadId": "t-…" | null,
      "epigraph": { "passageId": "preamble" | null, "title": "", "source": "", "text": "" } | null,
      "cardId": "steelman-1" | null,
      "formId": "fifty" | null,          // optional: the form it was written in
      "keptForm": true,                  // optional: inside the form's word window when bound
      "links": ["p-…"],                  // optional: earlier pages this one answers
      "body": "your words",
      "typedWords": 212,
      "copied": true
    }],
    "notes":    [{ "id", "pageId", "createdAt", "updatedAt", "body", "typedWords" }],
    "threads":  [{ "id", "name", "question"?, "createdAt", "updatedAt" }],
    "volumes":  [{ "id", "threadId", "title", "synthesis", "thesis"?, "question"?, "counter"?, "typedWords", "pageIds": [], "boundAt", "updatedAt" }],
    "passages": [{ "id", "title", "source", "text", "createdAt", "updatedAt" }],
    "meta":     { "id": "meta", "theme", "cardHistory": [], "formHistory": [], "setAside": [], "lastBackupAt", "unitsAtLastBackup", "draft": null }
  }
}
```

Records within each list are ordered by creation time, so the same book always exports to the
same bytes. Card ids are `<suit>-<n>`; the deck is in `src/content/cards.ts`.

## Run your own copy

```bash
npm install
npm run dev      # http://localhost:5195
npm test         # unit tests: engine, cards, word counting, backup round trip, merge, IndexedDB
npm run build    # static site in dist/, works at any path
```

`.github/workflows/deploy.yml` tests, builds and deploys to GitHub Pages on every push to `main`.

## Source check (26 Nov 2026)

Every passage was compared with a primary source, and each one now links to where its wording can be
checked (shown under the passage in the app). What the check found in the passages carried over from
the Typing Room:

- **Ambedkar:** 1 of 6 was exact. Three were mostly lines he never wrote that circulate online
  ("Be educated. Be organised. Be agitated..." and its expansion, "casteless society or no society",
  "the condition of a woman is the condition of the nation"). All six are now verbatim from
  *Dr. Babasaheb Ambedkar: Writings and Speeches* (Vol. 1, Vol. 13, Vol. 17 Part III).
- **Literature:** the *Anna Karenina* opening was from the Pevear-Volokhonsky translation (2000,
  still in copyright). It is now Constance Garnett's 1901 translation. Austen had a dropped word.
  Dickens, Tagore and Frost had cuts with no marker. Lincoln had "liberty" for "Liberty".
- **Constitution:** the Fundamental Duties passage cut words from inside a clause. Article 19 was
  missing "or co-operative societies" (added in 2011). Article 32 had drifted wording.
- **Summaries:** RTE said no child may be failed (changed by the 2019 amendment). Vishaka named
  the 2013 Act wrongly. Kesavananda said the case protected fundamental rights from amendment
  (it held the opposite: they can be amended, but not the basic structure). Some others
  overstated or editorialised.

Limits of the check:

- The Ambedkar texts were read from archive.org OCR of the Writings and Speeches volumes, not
  page scans. Worth a look at the scans for "My final words of advice to you is" (Vol. 17 Part III,
  p. 276), which may read "are" in print.
- Kesavananda was checked against secondary sources (Wikipedia, Bar & Bench), not the judgment.
- The Constitution was read from WIPO's copy of the official text as on 1 May 2024, because
  legislative.gov.in and indiacode.nic.in would not load.
- Public domain: Nehru's 1947 speech is free in India; in the US it may be under restored
  copyright, and a 45-word quotation is fair use either way.

## Before going public

- Choose the final name and the repository.

## Licence

Code: MIT. Passages: public domain, or plain-language summaries (marked as summaries in the app).

## History

This repository was the Typing Room, a typing-practice site built on the same passages
(speed tests, races, personal bests). On 28 Nov 2026 it became the Writing Room: the aim moved
from typing faster to writing and thinking more. The last Typing Room version is tagged
`typing-room-v1`, and the old address forwards here.
