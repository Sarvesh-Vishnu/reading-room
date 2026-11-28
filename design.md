# The Writing Room: design contract

A public tool for writing more, and thinking harder while doing it. Each day you copy a short
passage worth reading, answer it in your own words against one prompt card, and bind the page
into a book that grows on a shelf. The one idea: **the thing that grows is your own writing**,
so the reward can never drift away from the work. Everything stays in the visitor's browser.

Grew out of the Typing Room, a typing-practice site, and replaced it on 28 Nov 2026 (same
repository, renamed; the old version is tagged `typing-room-v1`). It keeps the Typing Room's
colours and passage library and turns copying into a slow read before writing.

## 1. Theme and atmosphere
- **Quiet**: nothing loops, no sound, no timer, no live speed. The copy step is a minute of slow reading, not a race.
- **Bookish**: paper and study grounds, a serif you read in, hairline rules where a book has them.
- **Honest**: counters are only what happened (typed words, pages, notes, days). There are no streaks to lose, and pasted words never grow the book.
- **Private**: no network, no accounts, no analytics. The privacy promise is enforced by the CSP, not just stated.

## 2. Colour and roles
| Token | Paper (light) | Study (dark) | Role |
|---|---|---|---|
| `--bg` | `#efe9dd` | `#18160f` | ground |
| `--panel` | `#f7f2e8` | `#211e15` | inputs, open spines |
| `--ink` | `#2a2620` | `#efe7d5` | text, shelf line |
| `--ink-soft` | `#5e574a` | `#c2b8a0` | secondary text |
| `--ink-faint` | `#7d735f` | `#958a70` | mono labels |
| `--line` | `#d3c7af` | `#3e392a` | hairlines |
| `--accent` | `#0c7a52` | `#2fc488` | emerald: the one accent |
| `--pending` | `#a0937a` | `#777059` | untyped characters |
| `--error` / `--error-bg` | `#b03222` / `#f0d3c4` | `#ef8e78` / `#4a2a22` | a mistyped character |
| `--spine`, `-2`, `-3` | ink browns | paper tans | bound volumes |

The accent means exactly two things: **"act here"** (the primary button, the caret, focus rings)
and **"added today"** on the shelf. Nothing else is emerald.

Theme: follows the system by default. The header button cycles Auto → Paper → Study, and the choice is saved with the book.

## 3. Typography
- **Newsreader Variable** (self-hosted, optical sizes) for everything you read or write.
- **JetBrains Mono Variable** (self-hosted) for labels, counts, nav and buttons; tabular numerals.
- Scale: display `clamp(34px, 6vw, 52px)` · h1 `clamp(28px, 4.4vw, 40px)` · h2 28 · h3/lead 21 · body 18 · writing 20 · copy `clamp(21px, 2.6vw, 27px)` · small 14 · label 12.
- Measure: 64ch for writing and reading. Headings `text-wrap: balance`, paragraphs `pretty`.

## 4. Components
- **Copy surface**: a slow read-through, never measured. The passage between two hairlines, untyped text in `--pending`, typed text in ink, slips in `--error` on `--error-bg`. A 2px emerald caret (solid, no blink). A hairline progress bar. A transparent textarea lies over the text, so a tap on a phone opens the keyboard. Paste is blocked here. Curly quotes, dashes and ellipses accept the plain key.
- **Card**: suit name and move in mono, the prompt in large italic serif. It can be redrawn once.
- **Writing area**: a borderless textarea between hairlines that grows with the text. It tallies pasted or dropped words.
- **Rows**: lists of pages, chapters and passages are hairline rows, never cards.
- **Shelf figure**: SVG laid out at true pixel width (it wraps onto a second board rather than shrinking). Volumes are solid spines, chapters are outlined spines with a ribbon standing out of the top, and loose pages lie flat in a stack. Spine width = `16 + 1.1·√words`, capped at 84px. Each item is a link with a full text label. A sentence beside the figure says how to read it.
- **Nudge**: a 2px emerald left rule and one line of text, used for "backup due" and "bound" confirmations.

## 5. Layout
Single column, `max-width: 1040px`, gutter 16px on phones and 40px from 720px. The page view puts margin notes in a 300px side column above 860px, and below the page on narrower screens.

## 6. Depth
Rules and tone only. No shadows, no glass, no grain.

## 7. Do and don't
- **Do keep the paper ground.** House taste dropped warm paper from the portfolio. It stays here on purpose: this is a book.
- **Don't bring back** the Typing Room's grain overlay, vignette, soft shadows, 16px card radii, blinking caret, sound or ghost caret. They were decoration, or they were speed-game devices that don't fit a thinking tool.
- **Don't let old pages be edited.** Revisiting happens through margin notes, so you can see how your thinking moved. Title and chapter can change.
- **Don't count pasted words**, and don't show a streak that can be lost.
- **Don't add network calls.** `connect-src 'none'` is part of the product promise. If a future feature needs the network, it needs a new privacy page first.
- Scanner exceptions (justified): `many-h1` on Book, Chapter, PageView, Today and Volume. Each screen returns either its content or a "not found" state, never both, so only one h1 ever renders.

## 8. Responsive behaviour
- At 375px, nav wraps under the brand, rows become one column, bind fields stack, and the shelf wraps to more boards.
- The copy input uses 16px so iOS does not zoom.
- No sideways scroll at 320–1440 (checked at 375 and desktop on 26 Nov 2026).

## 9. Notes for an agent
- Tokens: `src/styles/tokens.css`. Styles: `src/styles/app.css`.
- Pure logic with tests: `src/engine/copy.ts`, `src/content/cards.ts`, `src/store/{words,stats,backup}.ts`. Run `npm test`.
- Storage: `src/store/db.ts` (IndexedDB) behind `src/store/BookContext.tsx`.
- The CSP is injected at build time by the plugin in `vite.config.ts`. Asset inlining is off so fonts never become `data:` URLs.
- Dev: `npm run dev` (port 5195). Built preview: `npm run preview`.

## 10. Amendments
### 10.1: First build (26 Nov 2026)
Built from the approved plan: read, copy, respond; a book that binds itself; fixed prompt cards; browser-only storage with JSON/Markdown export and merge-on-import. Considered and rejected during the plan: a local AI critic (the owner chose fixed cards), a garden, character or village as the growing thing (a book was chosen because it is the writing itself), and publishing integrations (the tool is for anyone, and it holds no data).

### 10.2: Every passage checked and linked (26 Nov 2026)
All 27 passages were checked against primary sources; 22 changed. Passages now carry a `url`, shown as a link on the source line and kept in exported pages and Markdown. A test fails if any library passage lacks one. Rule from here: **a passage enters the library only with a link to where its wording can be checked**, and a quote is word for word, with "..." for any cut. Considered and rejected: keeping well-loved paraphrases with an "attributed to" label. The app asks people to copy these words by hand, so they must be the author's.

### 10.3: The Writing Room replaces the Typing Room (28 Nov 2026)
The owner retired the Typing Room as a typing-improvement site: "Encouraging critical thinking and individual writing is the way we want to head in." The repository `typing-room` was renamed `writing-room` and now deploys this app; a small `typing-room` repository forwards the old address. The copy step stays, as a quiet read-through: no time, accuracy or slip count is shown or stored (a page records only `copied: true`). Removed with it: `computeWpm`, `computeAccuracy`, `formatDuration` and the footer link to the Typing Room. Considered and rejected: making copying optional, or dropping it. Copying by hand is how the passage gets read closely before it is answered.

### 10.4: What the room asks people to write (28 Nov 2026)
The owner asked for deliberate constraints that bring out creativity. Built from their elements-of-writing standard:
- **The ladder.** A page is a point (the bind panel asks "your point, in one sentence", stored as the title; skippable, then shown as "no point yet"). A chapter is a question (`Thread.question`). A volume is a thesis, the question it answers, and the strongest counter-argument (`Volume.thesis/question/counter`), all written before the synthesis opens.
- **Forms.** Each card now pairs a move with a form (`src/content/forms.ts`, eight forms in three families: short, paragraph, voices). Families open as the book grows (short until page 7, paragraph from 7, voices from 20). A form is never drawn twice in a row. The move card and the form can each be redrawn once. Form wording is a Claude draft for the owner to edit.
- **Moves fit the passage.** Passages carry a genre. A poem or story never draws Steelman or Falsify, and a law never draws Falsify (`SUITS_FOR` in cards.ts).
- **Gentle constraint.** The word window is shown under the page ("12 words to go", "40 over") and never blocks binding. The page records `formId` and `keptForm`. The Book view counts forms written and kept, with no score.
- **The setting.** While you type, the header and footer fade; they return on a real mouse move, Escape, or focus leaving the page. The passage folds to one line once writing starts. On wide screens the move and form stay pinned above the page. Before binding, three read-back questions ("Is there one point? Does every sentence serve it? Is there a word you would swap for a more exact one?") are prompts only, never recorded.
- Rejected by the owner: a freewrite (no-delete) form, and enforced word counts. Considered and not done: putting the chapter question on the spine itself. Spines are too narrow, so the question appears in the shelf rows and the spine's accessible label instead.

### 10.5: Links, a page offered back, moving the book, essay drafts (28 Nov 2026)
- **Connect links.** When a Connect card is drawn, the eight most recent pages can be ticked as the pages this one answers (`Page.links`). A page shows "Answers…" and "Answered by…". The Markdown export lists links in each page's frontmatter.
- **From your shelf.** A page is offered back once at about a week, a month and a season old (`returningPage` in stats.ts), only if no margin note was written since it reached that age. "Not this one" sets it aside (`meta.setAside`). It shows only on the shelf: the owner chose no reminders, and this is not one.
- **Moving the book.** The Pack page explains carrying the book between devices with the merging backup. Where the browser supports the File System Access API, it can keep a chosen backup file up to date after every page, note and volume (`backupFile.ts`). The file handle lives in a separate device-only database, never in the book.
- **Share your counts.** For trial testers: a counts-only summary (`shareableCounts`), shown in full before copying. A test checks it contains none of the writing.
- **Essay draft.** A volume exports as Markdown or rich-text clipboard HTML (`exportEssay`, `essayHtml`): thesis as standfirst, synthesis as body, passages quoted once each with sources, and Notes listing the pages. The counter-argument is not exported; it is shown beside a "Before you publish" list taken from the elements-of-writing production checklist.
- Not yet: the Android share target (it waits for the PWA work).

### 10.6: The library grows to 91 checked passages (28 Nov 2026)
64 passages were added in `src/content/passages-new.ts` (54 quotes, 10 summaries) and merged into `LIBRARY` at load. They extend the seven existing collections and add two new ones: "Rights and the city" and "Science and evidence". Every quote was matched word for word against fetched source text, and every summary fact by fact; the verdicts and URLs are in `docs/library-additions.md`. The main session spot-checked three against its own copies of the sources, and all three matched. Left out because they could not be verified: Gandhi's Quit India speech (unreadable OCR; Hind Swaraj used instead) and Shantistar Builders (judgment not fetchable). Tests now require at least 90 passages, unique ids, a source link and a genre on each.

### 10.7: Installable, offline, and passages shared in (28 Nov 2026)
- The app installs (manifest, book-spine icons) and works offline. The service worker precaches every built file and nothing else (`docs/pwa.md`).
- The service worker is now our own (`src/sw.ts`) so it can receive Android shares. The share target is a **POST**, answered by the worker on the device, so shared text never enters a URL. It waits in the device-only database (`src/store/device.ts`) and is used once to fill "Bring a passage of your own".
- Verified with a scoped copy of the build and a test form: the app opened prefilled, no POST reached the server, and the shared text was used once. Not yet tried on a real Android phone.
