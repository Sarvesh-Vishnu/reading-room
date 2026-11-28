# Library additions (28 Nov 2026)

64 new passages in `src/content/passages-new.ts`: 54 quotes and 10 summaries. With the 27 already in the library, that makes 91.

## How they were checked

- **Quotes.** I downloaded every source text (the Project Gutenberg mirror, archive.org, Wikisource, the Legislative Department, constitutionofindia.net, and court PDFs). A script split each passage at its "..." cuts and looked for every piece in the normalised source text. The normalising covers whitespace, curly quotes and Gutenberg's `--` and `_italics_`. 44 quotes matched exactly. The other 10 come from OCR or PDF text layers (most of the court PDFs, Ramanujan, and Articles 15, 38 and 39). They matched word for word once I allowed for OCR noise, footnotes and the dropped clause letters, and I read each difference by hand.
- **Rights and the city judgments.** A research agent read these against the page scans of the Supreme Court Reports. I matched each one again against the PDF's own text layer. For Subhash Kumar, the headnote words it differently from the judgment, so I checked the judgment body (see below).
- **Summaries.** A research agent drafted them with a supporting line for every claim. I re-fetched the NFSA, Forest Rights, Domestic Violence and Consumer Protection Acts, and the Shayara Bano and Navtej Johar judgments. I then confirmed 16 of the claimed lines word for word, including the 3:2 order, the four-hectare cap, the three-day hearing, the two-year limit and the eldest-woman rule. None of the summaries uses an em dash.
- **Public domain.** Every passage is public domain in India. Either the author died more than 60 years ago, or the text is a government publication, or it is a court judgment, which s.52(1)(q) of the Copyright Act lets anyone reproduce. Everything except the Ambedkar, Constituent Assembly and court texts was also published before 1930, so it is public domain in the US too. The Ambedkar texts follow the same rule as the six already in the library. Exceptions and translator details are noted in the rows below.

Word counts use `split()` and fall between 50 and 90. The one exception is Indian Weavers (see its row).

## Dr. B.R. Ambedkar

| id | words | verdict | url checked |
|---|---|---|---|
| `ambedkar-grammar-of-anarchy` | 85 | Verified, word for word (archive.org OCR (djvu.txt)). Cut: two sentences on when unconstitutional methods were justified. | https://archive.org/details/volume-13_20250810/Volume_13.pdf |
| `ambedkar-hero-worship` | 54 | Verified, word for word (archive.org OCR (djvu.txt)). Cut: the O'Connell quotation and the sentence on Bhakti in Indian politics. | https://archive.org/details/volume-13_20250810/Volume_13.pdf |
| `ambedkar-good-lot` | 72 | Verified, word for word (archive.org OCR (djvu.txt)).  | https://archive.org/details/volume-13_20250810/Volume_13.pdf |
| `ambedkar-constitutional-morality` | 50 | Verified, word for word (archive.org OCR (djvu.txt)). Space before "?" removed, as in passages.ts. | https://archive.org/details/volume-13_20250810/Volume_13.pdf |
| `ambedkar-caste-a-notion` | 61 | Verified, word for word (archive.org OCR (djvu.txt)).  | https://archive.org/details/volume-13_20250810/Volume_01.pdf |
| `ambedkar-ideal-society` | 82 | Verified, word for word (archive.org OCR (djvu.txt)). Two cuts, both inside one paragraph. | https://archive.org/details/volume-13_20250810/Volume_01.pdf |

## Constitution of India

| id | words | verdict | url checked |
|---|---|---|---|
| `art15` | 72 | Verified, word for word (Legislative Department PDF, as on 1 May 2024). Clause letters (a), (b) and the dash after "with regard to" dropped, as passages.ts does. | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |
| `art17-23` | 60 | Verified, word for word (Legislative Department PDF, as on 1 May 2024). Two articles joined with "...". | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |
| `art21a-45` | 52 | Verified, word for word (Legislative Department PDF, as on 1 May 2024). Two articles joined with "...". | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |
| `art38` | 80 | Verified, word for word (Legislative Department PDF, as on 1 May 2024). Clause numbers dropped. | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |
| `art39` | 84 | Verified, word for word (Legislative Department PDF, as on 1 May 2024). Clause letters dropped; ends at (d), with the source's semicolon. | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |
| `art47` | 59 | Verified, word for word (Legislative Department PDF, as on 1 May 2024).  | https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf |

## Landmark judgments

| id | words | verdict | url checked |
|---|---|---|---|
| `puttaswamy-2017` | 89 | Facts verified against the text, each with the line quoted. Order of the Court paras 2(i) to (iii); three-part test from the lead opinion. | https://api.sci.gov.in/supremecourt/2012/35071/35071_2012_Judgement_24-Aug-2017.pdf |
| `navtej-johar-2018` | 82 | Facts verified against the text, each with the line quoted. "Read down" is Malhotra J.'s phrase; Misra CJI says "partially struck down". | https://api.sci.gov.in/supremecourt/2016/14961/14961_2016_Judgement_06-Sep-2018.pdf |
| `shreya-singhal-2015` | 90 | Facts verified against the text, each with the line quoted. Checked against an SCC Online print hosted by CJP, not the court's own PDF (digiscr.sci.gov.in did not resolve). Swap the URL for the official copy when it loads. | https://cjp.org.in/wp-content/uploads/2025/11/shreya-singhal-vs-UOI.pdf |
| `joseph-shine-2018` | 89 | Facts verified against the text, each with the line quoted. Left out: the split on Section 198 CrPC. | https://api.sci.gov.in/supremecourt/2017/32550/32550_2017_Judgement_27-Sep-2018.pdf |
| `shayara-bano-2017` | 89 | Facts verified against the text, each with the line quoted. Order of the Court, p. 402: majority of 3:2. | https://api.sci.gov.in/supremecourt/2016/6716/6716_2016_Judgement_22-Aug-2017.pdf |

## Laws of India

| id | words | verdict | url checked |
|---|---|---|---|
| `nfsa-2013` | 90 | Facts verified against the text, each with the line quoted. Sections 3, 4, 5 and 13. Schedule I prices left out (changed by notification). | https://prsindia.org/files/bills_acts/acts_parliament/2013/national-food-security-act-2013.pdf |
| `forest-rights-2006` | 88 | Facts verified against the text, each with the line quoted. Sections 2(o), 3(1), 4(3), 4(5), 4(6), 6(1). | https://prsindia.org/files/bills_acts/acts_parliament/2006/the-scheduled-tribes-and-other-traditional-forest-dwellers-recognition-of-forest-rights-act-2006.pdf |
| `domestic-violence-2005` | 87 | Facts verified against the text, each with the line quoted. Sections 2(f), 3, 12, 17, 31. Respondent's sex left out (Hiral P. Harsora, 2016). | https://prsindia.org/files/bills_acts/acts_parliament/2005/the-protection-of-women-from-domestic-violence-act-2005.pdf |
| `consumer-protection-2019` | 88 | Facts verified against the text, each with the line quoted. Sections 35, 38(7), 69, 83, 107. Money limits left out (changed by rules). | https://prsindia.org/files/bills_acts/bills_parliament/2021/Consumer%20Protection%20Act%202019.pdf |
| `rpwd-2016` | 88 | Facts verified against the text, each with the line quoted. Sections 2(r), 3(3), 31, 32, 34, 102. Read from a Gazette copy on the MP High Court site; India Code did not load. | https://mphc.gov.in/PDF/web_pdf/JJC/LAW%20&%20POLICY/ACT%20&%20RULES/Other%20Child%20related%20Legislations/The%20Rights%20of%20Persons%20with%20Disabilities%20Act,%202016.pdf |

## Speeches

| id | words | verdict | url checked |
|---|---|---|---|
| `jaipal-singh` | 63 | Verified, word for word (constitutionofindia.net transcript). Cut: two sentences on the Indus Valley. Constituent Assembly Debates are a government publication. | https://www.constitutionofindia.net/debates/19-dec-1946/ |
| `dakshayani-velayudhan` | 69 | Verified, word for word (constitutionofindia.net transcript). Contiguous. Government publication. | https://www.constitutionofindia.net/debates/29-nov-1948/ |
| `rajendra-prasad` | 85 | Verified, word for word (constitutionofindia.net transcript). Contiguous. Government publication. | https://www.constitutionofindia.net/debates/26-nov-1949/ |
| `vivekananda` | 83 | Verified, word for word (fetched text). Ends mid-sentence with "...". Wikisource transcribes the Complete Works. | https://en.wikisource.org/wiki/The_Complete_Works_of_Swami_Vivekananda/Volume_1/Addresses_at_The_Parliament_of_Religions/Response_to_Welcome |
| `douglass` | 78 | Verified, word for word (fetched text). Ends mid-sentence at a semicolon, as the source punctuates. | https://www.gutenberg.org/ebooks/202 |
| `tagore-nationalism` | 73 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/40766 |
| `gandhi-soul-force` | 78 | Verified, word for word (fetched text). Cut: one sentence ("When I refuse..."). Gandhi died 1948; this is his own 1910 translation, 1922 edition. | https://www.gutenberg.org/ebooks/40461 |

## Literature

| id | words | verdict | url checked |
|---|---|---|---|
| `tagore-cabuliwallah` | 64 | Verified, word for word (fetched text). PD in the US (1916). The book names its translators (Andrews, Thompson, Panna Lal Basu, Prabhat Kumar Mukerjii, Sister Nivedita) but not which story each did, so the India-term check rests on the 1916 US rule. | https://www.gutenberg.org/ebooks/2518 |
| `tagore-home-coming` | 78 | Verified, word for word (fetched text). Preface says the seven stories after "The Victory" were translated by C.F. Andrews (died 1940). | https://www.gutenberg.org/ebooks/2518 |
| `tagore-once-a-king` | 79 | Verified, word for word (fetched text). Andrews translation, as above. One cut. | https://www.gutenberg.org/ebooks/2518 |
| `rokeya-sultanas-dream` | 63 | Verified, word for word (fetched text). Written in English, 1905. Rokeya died 1932. | https://digital.library.upenn.edu/women/sultana/dream/dream.html |
| `bronte-jane-eyre` | 80 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/1260 |
| `eliot-middlemarch` | 83 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/145 |
| `twain-huckleberry-finn` | 72 | Verified, word for word (fetched text). Italics on "go" not kept. | https://www.gutenberg.org/ebooks/76 |
| `shelley-frankenstein` | 74 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/84 |

## Poetry

| id | words | verdict | url checked |
|---|---|---|---|
| `tagore-gitanjali-36` | 81 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/7164 |
| `tagore-gitanjali-11` | 70 | Verified, word for word (fetched text). Ends before "Put of thy holy mantle", which the Gutenberg text prints as "of" (the 1913 printing may read "off"). | https://www.gutenberg.org/ebooks/7164 |
| `tagore-gitanjali-60` | 69 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/7164 |
| `kabir-where-dost-thou-seek` | 72 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/6519 |
| `naidu-indian-weavers` | 98 | Verified, word for word (fetched text). The ". . ." are the poem's own, not cuts. 89 words without them; a plain split() counts 98. Naidu died 1949. | https://en.wikisource.org/wiki/The_Golden_Threshold/Folk_Songs/Indian_Weavers |
| `toru-dutt-casuarina` | 54 | Verified, word for word (fetched text).  | https://en.wikisource.org/wiki/Ancient_Ballads_and_Legends_of_Hindustan/Our_Casuarina_Tree |
| `dunbar-we-wear-the-mask` | 75 | Verified, word for word (fetched text). Middle stanza cut. | https://www.gutenberg.org/ebooks/18338 |
| `dickinson-hope` | 69 | Verified, word for word (fetched text). Gutenberg prints "I 've"; given as "I've". | https://www.gutenberg.org/ebooks/12242 |

## Rights and the city (new)

| id | words | verdict | url checked |
|---|---|---|---|
| `olga-tellis-livelihood` | 69 | Verified, word for word (court PDF text layer). Checked by the research agent against the SCR page scan; I matched it word for word against the JUDIS text layer. | https://api.sci.gov.in/jonew/judis/9246.pdf |
| `chameli-singh-shelter` | 66 | Verified, word for word (court PDF text layer). Cut: the sentence listing living space, light, air, water, sanitation and roads. | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1995/english/S_1995_6_827_842_EN.pdf |
| `nawab-khan-duty-to-shelter` | 75 | Verified, word for word (court PDF text layer). OCR text layer matched apart from margin letters. | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1996/english/S_1996_7_548_577_EN.pdf |
| `sodan-singh-hawkers` | 74 | Verified, word for word (court PDF text layer). Concurring opinion. OCR matched apart from scan noise ("ha~"). | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1989/english/1989_3_1038_1064_EN.pdf |
| `subhash-kumar-water-air` | 74 | Verified, word for word (court PDF text layer). The headnote says "Right to life ... Article 21"; the judgment body says "Right to live ... Art 21", which is what is quoted. "Art 21" without a full stop is as printed. | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1991/english/1991_1_5_14_EN.pdf |
| `ap-pollution-board-drinking-water` | 87 | Verified, word for word (court PDF text layer). Contiguous; the UN resolution is an indented block in the report. | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=2000/english/S_2000_5_249_275_EN.pdf |
| `mc-mehta-balance-sheet` | 69 | Verified, word for word (court PDF text layer). Order of the court; "Article 39(e), 47 and 48A" as printed. | https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=2002/english/2002_2_963_982_EN.pdf |
| `sudama-singh-not-worse-off` | 86 | Verified, word for word (court PDF text layer). Grammar of the first sentence as printed ("that the context of the MPD"). | https://web.archive.org/web/20170329084959id_/http://lobis.nic.in:80/ddir/dhc/APS/judgement/11-02-2010/APS11022010CW89042009.pdf |
| `ambedkar-village` | 65 | Verified, word for word (archive.org OCR (djvu.txt)). Space before "?" removed. | https://archive.org/details/volume-13_20250810/Volume_13.pdf |
| `riis-other-half` | 68 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/45502 |

## Science and evidence (new)

| id | words | verdict | url checked |
|---|---|---|---|
| `darwin-grandeur` | 57 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/1228 |
| `darwin-give-up-hypothesis` | 79 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/2010 |
| `mill-own-side` | 72 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/34901 |
| `bacon-first-conclusions` | 76 | Verified, word for word (fetched text). Translation in the 1902 Devey edition. | https://www.gutenberg.org/ebooks/45988 |
| `snow-broad-street` | 72 | Verified, word for word (fetched text). Contiguous. | https://www.gutenberg.org/ebooks/72894 |
| `peirce-doubt` | 64 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/65274 |
| `curie-way-of-progress` | 77 | Verified, word for word (fetched text). Translators Charlotte Kellogg (died 1960) and Vernon Kellogg (died 1937); 1923, PD in the US, and in India from 2021. | https://www.gutenberg.org/ebooks/69617 |
| `nightingale-nursing` | 60 | Verified, word for word (fetched text).  | https://www.gutenberg.org/ebooks/12439 |
| `ramanujan-letter` | 81 | Verified, word for word (archive.org OCR). The letter as printed in Seshu Aiyar and Ramachaundra Rao's memoir in the 1927 Collected Papers. Archive.org OCR, one stray full stop ignored. | https://archive.org/details/pli.kerala.rare.28155 |

## Tried and left out

- **Gandhi, Quit India speech (8 Aug 1942).** The only archive.org copy of CWMG Vol. 83 has unusable Devanagari-mode OCR, so I could not check the wording. I used Hind Swaraj instead.
- **Tagore, Gora.** Gutenberg's copy is a Finnish translation.
- **Iqbal, Secrets of the Self (tr. Nicholson, 1920).** Public domain, but the Gutenberg text has line numbers inside the verse. Worth adding from a scan later.
- **J.C. Bose, Life Movements in Plants.** Public domain, but too technical for a slow read. This leaves Ramanujan as the only Indian voice in Science and evidence.
- **Olga Tellis, "To lose the pavement or the slum is to lose the job".** The printed text reads "To loss" and "no where". I left it out rather than ask people to copy two misprints. The Sodan Singh majority passage was left out for the same reason ("said walks"), and so were two Sudama Singh passages with missing punctuation.
- **Shantistar Builders (1990).** The judgment could not be fetched. Its famous shelter line appears only as reported speech in later cases.
- **MGNREGA, 2005.** News reports say the VB-G RAM G Act, 2025 repealed it in December 2025. That was not checked against the Gazette, and a present-tense summary could be wrong.
- **Bhagat Singh, 1929 court statement.** No primary scan found quickly. It is worth a later pass.

## For the merge

- The existing collections in `NEW_COLLECTIONS` repeat the id, name, blurb, kind and genre of the ones in `LIBRARY`. Append their `passages`; add `city` and `science` as new collections.
- **Speeches blurb.** Hind Swaraj is a written dialogue, not a speech, and the Tagore piece is a lecture. Consider "Words spoken or written at a turning point."
- **Constitution URL.** The new articles link to the Legislative Department's 2024 PDF, which I could fetch. The existing ones link to WIPO's copy of the same text. Pick one.
- **Indian Penal Code.** Navtej Johar and Joseph Shine describe IPC sections, which the Bharatiya Nyaya Sanhita replaced on 1 July 2024. The summaries use the past tense.
- **Acts.** These were checked as first enacted, because India Code's updated texts did not load. A quick look there for later amendments would close the gap.
