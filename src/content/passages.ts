// passages.ts — the library each day starts from.
// Every passage was checked against a primary source on 26 Nov 2026 (see README, "Source check").
// Quotes are word for word from the source in `url`; "..." marks a cut. Spelling and punctuation follow
// the source, except clause letters dropped from Constitution articles and spacing before "?" in
// Ambedkar's Writings and Speeches. "summary" passages are plain-language summaries whose facts were
// checked against the Act or judgment in `url`.
// Ported from the Typing Room (reading-room/data.jsx), where 3 of 6 Ambedkar passages were mostly
// misattributed lines and most others had silent cuts or drift. Those were replaced here.

import type { Genre } from "./cards";
import { NEW_COLLECTIONS } from "./passages-new";

export type PassageKind = "quote" | "summary";

export interface Passage {
  id: string;
  title: string;
  source: string;
  text: string;
  collectionId: string;
  collection: string;
  kind: PassageKind;
  /** Which moves fit (see SUITS_FOR in cards.ts). Absent for your own passages: every move fits. */
  genre?: Genre;
  /** Where the wording (or, for a summary, the facts) can be checked. Required for library passages. */
  url?: string;
  custom?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  blurb: string;
  kind: PassageKind;
  genre: Genre;
  passages: Omit<Passage, "collectionId" | "collection" | "kind" | "genre">[];
}

const BASE: Collection[] = [
  {
    "id": "ambedkar",
    "name": "Dr. B.R. Ambedkar",
    "blurb": "The jurist and economist who chaired the drafting of the Constitution.",
    "kind": "quote",
    "genre": "argument",
    "passages": [
      {
        "id": "ambedkar-democracy",
        "title": "On Social Democracy",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1216)",
        "text": "Political democracy cannot last unless there lies at the base of it social democracy. What does social democracy mean? It means a way of life which recognises liberty, equality and fraternity as the principles of life. These principles of liberty, equality and fraternity are not to be treated as separate items in a trinity. They form a union of trinity in the sense that to divorce one from the other is to defeat the very purpose of democracy.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-contradiction",
        "title": "The Contradiction We Must Resolve",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1216)",
        "text": "On the 26th of January 1950, we are going to enter into a life of contradictions. In politics we will have equality and in social and economic life we will have inequality. ... We must remove this contradiction at the earliest possible moment or else those who suffer from inequality will blow up the structure of political democracy which this Assembly has so laboriously built up.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-fraternity",
        "title": "Fraternity, the Principle of Life",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, pp. 1216–1217)",
        "text": "What does fraternity mean? Fraternity means a sense of common brotherhood of all Indians—if Indians being one people. It is the principle which gives unity and solidarity to social life. It is a difficult thing to achieve. ... For fraternity can be a fact only when there is a nation. Without fraternity, equality and liberty will be no deeper than coats of paint.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-educate",
        "title": "Educate, Agitate, Organize",
        "source": "B.R. Ambedkar, Depressed Classes Conference, Nagpur, 20 July 1942 (Writings and Speeches, Vol. 17 Part III, p. 276)",
        "text": "For ours is a battle, not for wealth or for power. It is a battle for freedom. It is a battle for the reclamation of human personality which has been suppressed and mutilated by the Hindu Social System and will continue to be suppressed and mutilated if in the political struggle the Hindus win and we lose. My final words of advice to you is educate, agitate and organize, have faith in yourselves and never lose hope.",
        "url": "https://archive.org/details/17-part-3/17%20Part%203.pdf"
      },
      {
        "id": "ambedkar-caste",
        "title": "Annihilation of Caste",
        "source": "B.R. Ambedkar, Annihilation of Caste, 1936, Section XX (Writings and Speeches, Vol. 1, p. 66)",
        "text": "There is no doubt, in my opinion, that unless you change your social order you can achieve little by way of progress. You cannot mobilize the community either for defence or for offence. You cannot build anything on the foundations of caste. You cannot build up a nation, you cannot build up a morality. Anything that you will build on the foundations of caste will crack and will never be a whole.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_01.pdf"
      },
      {
        "id": "ambedkar-progress",
        "title": "The Measure of Progress",
        "source": "B.R. Ambedkar, Depressed Classes Women's Conference, Nagpur, 20 July 1942 (Writings and Speeches, Vol. 17 Part III, p. 282)",
        "text": "I measure the progress of a community by the degree of progress which women have achieved, and when I see this assembly, I feel both convinced and happy that we have progressed. I shall tell you a few things which I think you should bear in mind. Learn to be clean; keep free from all vices. Give education to your children. Instil ambition in them. Inculcate on their minds that they are destined to be great. Remove from them all inferiority complex.",
        "url": "https://archive.org/details/17-part-3/17%20Part%203.pdf"
      }
    ]
  },
  {
    "id": "constitution",
    "name": "Constitution of India",
    "blurb": "The Preamble and some of the rights and duties it gives every citizen, word for word from the current official text. Clause letters are left out so it reads as prose; cuts are marked with three dots.",
    "kind": "quote",
    "genre": "law",
    "passages": [
      {
        "id": "preamble",
        "title": "The Preamble",
        "source": "Preamble, Constitution of India, as amended in 1976",
        "text": "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, social, economic and political; LIBERTY of thought, expression, belief, faith and worship; EQUALITY of status and of opportunity; and to promote among them all FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation; IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        "id": "art14",
        "title": "Equality before the law",
        "source": "Article 14",
        "text": "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        "id": "art19",
        "title": "Freedom of speech",
        "source": "Article 19(1)(a) to (e) and (g)",
        "text": "All citizens shall have the right to freedom of speech and expression; to assemble peaceably and without arms; to form associations or unions or co-operative societies; to move freely throughout the territory of India; to reside and settle in any part of the territory of India; and to practise any profession, or to carry on any occupation, trade or business.",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        "id": "art21",
        "title": "Right to life and liberty",
        "source": "Article 21",
        "text": "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        "id": "duties",
        "title": "Fundamental Duties",
        "source": "Article 51A (f) to (i)",
        "text": "It shall be the duty of every citizen of India ... to value and preserve the rich heritage of our composite culture; to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures; to develop the scientific temper, humanism and the spirit of inquiry and reform; to safeguard public property and to abjure violence;",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        "id": "art32",
        "title": "Right to Constitutional Remedies",
        "source": "Article 32(1) and (2)",
        "text": "The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part.",
        "url": "https://www.wipo.int/wipolex/en/legislation/details/22976"
      }
    ]
  },
  {
    "id": "judgments",
    "name": "Landmark judgments",
    "blurb": "Supreme Court cases, summarised in plain words for this room.",
    "kind": "summary",
    "genre": "law",
    "passages": [
      {
        "id": "kesavananda",
        "title": "Basic Structure Doctrine",
        "source": "Kesavananda Bharati v. State of Kerala, 1973",
        "text": "In Kesavananda Bharati v. State of Kerala, a bench of thirteen judges held that Parliament may amend any part of the Constitution, including fundamental rights, but cannot alter its basic structure. Decided in April 1973 by seven votes to six, the ruling has since been used to strike down amendments touching free elections and the independence of the judiciary. It remains the foundation for judicial review of constitutional amendments in India.",
        "url": "https://en.wikipedia.org/wiki/Kesavananda_Bharati_v._State_of_Kerala"
      },
      {
        "id": "maneka-gandhi",
        "title": "Article 21, Expanded",
        "source": "Maneka Gandhi v. Union of India, 1978",
        "text": "In Maneka Gandhi v. Union of India, a case about an impounded passport, the Supreme Court held that any procedure taking away life or liberty under Article 21 must be right, just and fair, not arbitrary. The 1978 judgment ruled that such a law must also satisfy Articles 14 and 19, confirming that these rights are not separate compartments. Later courts built much of Article 21's wider reach on it.",
        "url": "https://www.policinglaw.info/assets/downloads/Maneka_Gandhi_v._Union_of_India_(1978).pdf"
      },
      {
        "id": "vishaka",
        "title": "Workplace Safety as a Right",
        "source": "Vishaka v. State of Rajasthan, 1997",
        "text": "In Vishaka v. State of Rajasthan, the Supreme Court filled a legislative vacuum by laying down binding guidelines to prevent sexual harassment at the workplace. Employers were directed to set up complaints committees headed by a woman and to ensure safe working conditions. The 1997 guidelines held the field for sixteen years, until Parliament enacted the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
        "url": "https://orissahighcourt.nic.in/uploads/vernacular_judgements/sc_judgements/Writ%20Petition%20(Crl.)_666-70_1992_e.pdf"
      }
    ]
  },
  {
    "id": "laws",
    "name": "Laws of India",
    "blurb": "Acts of Parliament that changed everyday life, summarised in plain words for this room.",
    "kind": "summary",
    "genre": "law",
    "passages": [
      {
        "id": "rti-2005",
        "title": "Right to Information Act, 2005",
        "source": "Act No. 22 of 2005",
        "text": "The Right to Information Act, 2005 entitles every citizen to request information from any public authority, which must respond within thirty days, or forty-eight hours where life or liberty is at stake. Central and State Information Commissions hear appeals and can fine officials who withhold information without reasonable cause. Public authorities must also publish key facts about their work on their own. Transparency became a right enforceable in law.",
        "url": "https://prsindia.org/files/bills_acts/acts_parliament/2005/the-right-to-information-act-2005.pdf"
      },
      {
        "id": "rte-2009",
        "title": "Right to Education Act, 2009",
        "source": "Act No. 35 of 2009, as amended in 2019",
        "text": "The Right of Children to Free and Compulsory Education Act, 2009 gave effect to Article 21A, the fundamental right to schooling for every child aged six to fourteen. Private unaided schools must reserve at least twenty-five percent of Class One seats for children from disadvantaged groups, with the government reimbursing the cost. No child may be expelled or made to pass a board examination before Class Eight, though since 2019 schools may hold back children who fail in Classes Five and Eight.",
        "url": "https://en.wikisource.org/wiki/Right_of_Children_to_Free_and_Compulsory_Education_Act,_2009"
      },
      {
        "id": "rera-2016",
        "title": "Real Estate (Regulation and Development) Act, 2016",
        "source": "Act No. 16 of 2016",
        "text": "The Real Estate (Regulation and Development) Act, 2016 created state authorities to register projects, hear complaints, and penalise violations. Builders must register projects and disclose approvals before selling, and keep seventy percent of the money collected from buyers in a separate bank account for construction and land costs. If possession is delayed, buyers are owed a refund with interest or monthly interest until handover.",
        "url": "https://prsindia.org/files/bills_acts/acts_parliament/2016/the-real-estate-(regulation-and-development)-act,-2016.pdf"
      },
      {
        "id": "gst-2017",
        "title": "Goods and Services Tax, 2017",
        "source": "The Constitution (One Hundred and First Amendment) Act, 2016",
        "text": "The Goods and Services Tax, introduced on the first of July 2017, replaced more than a dozen central and state levies with one nationwide tax, levied side by side by the Centre and the states. The reform required a constitutional amendment and years of negotiation between competing fiscal interests. It created the GST Council, where Union and state ministers recommend rates together, which the Council calls the first constitutional federal body of its kind.",
        "url": "https://cbic-gst.gov.in/about-gst.html"
      }
    ]
  },
  {
    "id": "speeches",
    "name": "Speeches",
    "blurb": "Words spoken at a turning point.",
    "kind": "quote",
    "genre": "argument",
    "passages": [
      {
        "id": "nehru",
        "title": "Tryst with Destiny",
        "source": "Jawaharlal Nehru, Constituent Assembly, 14 August 1947",
        "text": "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge, not wholly or in full measure, but very substantially. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.",
        "url": "https://www.constitutionofindia.net/debates/14-aug-1947/"
      },
      {
        "id": "lincoln",
        "title": "The Gettysburg Address",
        "source": "Abraham Lincoln, Gettysburg, 19 November 1863 (Bliss copy)",
        "text": "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure.",
        "url": "https://www.abrahamlincolnonline.org/lincoln/speeches/gettysburg.htm"
      }
    ]
  },
  {
    "id": "literature",
    "name": "Literature",
    "blurb": "Passages from novels now in the public domain.",
    "kind": "quote",
    "genre": "story",
    "passages": [
      {
        "id": "austen",
        "title": "Pride and Prejudice",
        "source": "Jane Austen, Pride and Prejudice, 1813",
        "text": "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
        "url": "https://www.gutenberg.org/ebooks/42671"
      },
      {
        "id": "dickens",
        "title": "A Tale of Two Cities",
        "source": "Charles Dickens, A Tale of Two Cities, 1859",
        "text": "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair...",
        "url": "https://www.gutenberg.org/ebooks/98"
      },
      {
        "id": "tolstoy",
        "title": "Anna Karenina",
        "source": "Leo Tolstoy, Anna Karenina, 1878, tr. Constance Garnett, 1901",
        "text": "Happy families are all alike; every unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been a governess in their family, and she had announced to her husband that she could not go on living in the same house with him.",
        "url": "https://www.gutenberg.org/ebooks/1399"
      },
      {
        "id": "melville",
        "title": "Moby-Dick",
        "source": "Herman Melville, Moby-Dick, 1851",
        "text": "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.",
        "url": "https://www.gutenberg.org/ebooks/2701"
      }
    ]
  },
  {
    "id": "poetry",
    "name": "Poetry",
    "blurb": "Lines worth slowing down for.",
    "kind": "quote",
    "genre": "poem",
    "passages": [
      {
        "id": "tagore",
        "title": "Where the Mind is Without Fear",
        "source": "Rabindranath Tagore, Gitanjali, poem 35, 1912",
        "text": "Where the mind is without fear and the head is held high; Where knowledge is free; Where the world has not been broken up into fragments by narrow domestic walls; Where words come out from the depth of truth; Where tireless striving stretches its arms towards perfection; Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit; Where the mind is led forward by thee into ever-widening thought and action— Into that heaven of freedom, my Father, let my country awake.",
        "url": "https://www.gutenberg.org/ebooks/7164"
      },
      {
        "id": "frost",
        "title": "The Road Not Taken",
        "source": "Robert Frost, Mountain Interval, 1916 (first and last stanzas)",
        "text": "Two roads diverged in a yellow wood, And sorry I could not travel both And be one traveler, long I stood And looked down one as far as I could To where it bent in the undergrowth; ... I shall be telling this with a sigh Somewhere ages and ages hence: Two roads diverged in a wood, and I— I took the one less traveled by, And that has made all the difference.",
        "url": "https://www.gutenberg.org/ebooks/29345"
      }
    ]
  }
];

/** The library: the original collections with the 28 Nov 2026 additions appended, then the new collections. */
export const LIBRARY: Collection[] = (() => {
  const out = BASE.map((c) => ({ ...c, passages: [...c.passages] }));
  for (const add of NEW_COLLECTIONS) {
    const have = out.find((c) => c.id === add.id);
    if (have) have.passages.push(...add.passages);
    else out.push({ ...add, passages: [...add.passages] });
  }
  return out;
})();

export const ALL_PASSAGES: Passage[] = LIBRARY.flatMap((c) =>
  c.passages.map((p) => ({ ...p, collectionId: c.id, collection: c.name, kind: c.kind, genre: c.genre })),
);

export function getPassage(id: string, extra: Passage[] = []): Passage | undefined {
  return ALL_PASSAGES.find((p) => p.id === id) ?? extra.find((p) => p.id === id);
}

/** The suggestion for a given day: stable for the whole day, different tomorrow. */
export function passageForDay(dayKey: string, skip: string[] = []): Passage {
  const pool = ALL_PASSAGES.filter((p) => !skip.includes(p.id));
  const list = pool.length ? pool : ALL_PASSAGES;
  let h = 2166136261;
  for (const ch of dayKey) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return list[Math.abs(h) % list.length];
}
