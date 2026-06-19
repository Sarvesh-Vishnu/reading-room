// data.jsx — public-domain text library.
// All passages are public domain (government texts; pre-1928 literature; authors deceased > 60 years).

const LIBRARY = [
  // ── Dr. Ambedkar — featured first ────────────────────────────────────────
  {
    id: "ambedkar",
    collection: "Voices of Dr. B.R. Ambedkar",
    blurb: "The architect of the Constitution — jurist, economist, and champion of equality. His words are the Republic's conscience.",
    accent: "civic",
    passages: [
      {
        id: "ambedkar-democracy",
        title: "On Social Democracy",
        source: "Constituent Assembly, 25 November 1949",
        note: "His final address before the Constitution was adopted — a warning and a vision that still rings.",
        text: "Political democracy cannot last unless there lies at the base of it social democracy. What does social democracy mean? It means a way of life which recognises liberty, equality and fraternity as the principles of life. These principles of liberty, equality and fraternity are not to be treated as separate items in a trinity. They form a union of trinity in the sense that to divorce one from the other is to defeat the very purpose of democracy."
      },
      {
        id: "ambedkar-contradiction",
        title: "The Contradiction We Must Resolve",
        source: "B.R. Ambedkar, Constituent Assembly, 25 November 1949",
        note: "The republic was born with a promise and a contradiction both. He named both, clearly.",
        text: "On the 26th of January 1950, India will be an independent country. But independence will put us in the midst of our contradictions. In politics we will have equality, and in social and economic life we will have inequality. We must remove this contradiction at the earliest possible moment, or those who suffer from inequality will blow up the structure of political democracy which we have so laboriously built."
      },
      {
        id: "ambedkar-fraternity",
        title: "Fraternity — the Principle of Life",
        source: "B.R. Ambedkar",
        note: "The word he fought hardest to write into the Preamble.",
        text: "Fraternity means a sense of common brotherhood of all Indians. It is the principle which gives unity and solidarity to social life. Without fraternity, liberty and equality will be no deeper than coats of paint. The need for constitutional morality is greater than the need for a constitutional law. Morality to be effective must be a matter of personal obligation to one's fellow men."
      },
      {
        id: "ambedkar-educate",
        title: "The Three Commandments",
        source: "B.R. Ambedkar",
        note: "The shortest complete manifesto ever written — three words that bent a century.",
        text: "Be educated. Be organised. Be agitated. Knowledge is power. Organisation is strength. Agitation is the breath of public life. Without education the exploited cannot know their rights. Without organisation they cannot enforce their rights. Without agitation they cannot stir the conscience of the nation."
      },
      {
        id: "ambedkar-caste",
        title: "Annihilation of Caste",
        source: "B.R. Ambedkar, 1936",
        note: "The undelivered address — perhaps the most important text of the twentieth century.",
        text: "The Hindus must consider whether they will have a casteless society or no society. The enemies of reform are those who profess to be friends of reform. It is not the enemies outside who ruin causes; it is the enemies within. You cannot build up a nation, you cannot build up a morality, while you have a society that denies rights to any part of its members."
      },
      {
        id: "ambedkar-progress",
        title: "The Measure of Progress",
        source: "B.R. Ambedkar",
        note: "The yardstick he applied to every society and every era.",
        text: "I measure the progress of a community by the degree of progress which women have achieved. The condition of a woman is the condition of the nation. A society that does not free half its people cannot call itself free at all. There is no greatness in a civilisation that is built on the suppression of any part of its humanity."
      }
    ]
  },

  // ── Constitution of India ─────────────────────────────────────────────────
  {
    id: "constitution",
    collection: "Constitution of India",
    blurb: "The foundational law — and the rights and duties of every citizen.",
    accent: "civic",
    passages: [
      {
        id: "preamble",
        title: "The Preamble",
        source: "Constitution of India, 1950",
        note: "The promise the Republic makes to itself.",
        text: "We, the people of India, having solemnly resolved to constitute India into a sovereign socialist secular democratic republic and to secure to all its citizens justice, social, economic and political; liberty of thought, expression, belief, faith and worship; equality of status and of opportunity; and to promote among them all fraternity assuring the dignity of the individual and the unity and integrity of the nation."
      },
      {
        id: "art14",
        title: "Equality before the law",
        source: "Article 14",
        note: "The State shall not deny equality to any person.",
        text: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India."
      },
      {
        id: "art19",
        title: "Freedom of speech",
        source: "Article 19(1)",
        note: "The six freedoms guaranteed to every citizen.",
        text: "All citizens shall have the right to freedom of speech and expression; to assemble peaceably and without arms; to form associations or unions; to move freely throughout the territory of India; to reside and settle in any part of the territory of India; and to practise any profession, or to carry on any occupation, trade or business."
      },
      {
        id: "art21",
        title: "Right to life and liberty",
        source: "Article 21",
        note: "Perhaps the most expansive right of all.",
        text: "No person shall be deprived of his life or personal liberty except according to procedure established by law."
      },
      {
        id: "duties",
        title: "Fundamental Duties",
        source: "Article 51A",
        note: "What the Constitution asks of you in return.",
        text: "It shall be the duty of every citizen of India to abide by the Constitution and respect its ideals and institutions; to cherish and follow the noble ideals which inspired our national struggle for freedom; to value and preserve the rich heritage of our composite culture; and to develop the scientific temper, humanism and the spirit of inquiry and reform."
      }
    ]
  },

  // ── Classic Literature ────────────────────────────────────────────────────
  {
    id: "literature",
    collection: "Classic Literature",
    blurb: "Opening lines and passages that have outlived their centuries.",
    accent: "ink",
    passages: [
      {
        id: "austen",
        title: "Pride and Prejudice",
        source: "Jane Austen, 1813",
        note: "The most famous opening sentence in English.",
        text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters."
      },
      {
        id: "dickens",
        title: "A Tale of Two Cities",
        source: "Charles Dickens, 1859",
        note: "An age of contradiction, in a single breath.",
        text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair."
      },
      {
        id: "tolstoy",
        title: "Anna Karenina",
        source: "Leo Tolstoy, 1878",
        note: "Translated by Constance Garnett.",
        text: "All happy families are alike; each unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, and had announced to her husband that she could not go on living in the same house with him."
      },
      {
        id: "melville",
        title: "Moby-Dick",
        source: "Herman Melville, 1851",
        note: "Three of literature's most quoted words.",
        text: "Call me Ishmael. Some years ago, never mind how long precisely, having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation."
      }
    ]
  },

  // ── Speeches & Letters ────────────────────────────────────────────────────
  {
    id: "speeches",
    collection: "Speeches & Letters",
    blurb: "Words that turned a moment in history.",
    accent: "civic",
    passages: [
      {
        id: "nehru",
        title: "Tryst with Destiny",
        source: "Jawaharlal Nehru, 14 August 1947",
        note: "Spoken at the stroke of the midnight hour.",
        text: "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge, not wholly or in full measure, but very substantially. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom."
      },
      {
        id: "lincoln",
        title: "The Gettysburg Address",
        source: "Abraham Lincoln, 1863",
        note: "Two minutes that redefined a nation.",
        text: "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure."
      }
    ]
  },

  // ── Vocabulary Builder ────────────────────────────────────────────────────
  {
    id: "vocab",
    collection: "Vocabulary Builder",
    blurb: "Type the word, learn what it means. Grow your range while you grow your speed.",
    accent: "civic",
    isVocab: true,
    passages: [
      {
        id: "vocab-eloquence",
        title: "On Expression",
        source: "Vocabulary Set · 6 words",
        note: "Words for speaking and writing well.",
        words: [
          { word: "eloquent", meaning: "fluent and persuasive in speech or writing" },
          { word: "lucid", meaning: "expressed clearly; easy to understand" },
          { word: "succinct", meaning: "briefly and clearly expressed" },
          { word: "candid", meaning: "truthful and straightforward; frank" },
          { word: "articulate", meaning: "able to express ideas fluently and coherently" },
          { word: "verbose", meaning: "using more words than needed" }
        ]
      },
      {
        id: "vocab-character",
        title: "On Character",
        source: "Vocabulary Set · 6 words",
        note: "Words that describe people and their virtues.",
        words: [
          { word: "resilient", meaning: "able to recover quickly from difficulty" },
          { word: "tenacious", meaning: "holding firmly to a purpose; persistent" },
          { word: "magnanimous", meaning: "generous or forgiving, especially to a rival" },
          { word: "diligent", meaning: "showing careful and persistent effort" },
          { word: "prudent", meaning: "acting with care and thought for the future" },
          { word: "humble", meaning: "modest; not thinking too highly of oneself" }
        ]
      },
      {
        id: "vocab-civic",
        title: "Civic & Legal",
        source: "Vocabulary Set · 6 words",
        note: "Words you meet in law and public life.",
        words: [
          { word: "sovereign", meaning: "possessing supreme or ultimate power" },
          { word: "secular", meaning: "not connected with religious matters" },
          { word: "equity", meaning: "the quality of being fair and impartial" },
          { word: "franchise", meaning: "the right to vote" },
          { word: "jurisdiction", meaning: "the official power to make legal decisions" },
          { word: "preamble", meaning: "an introductory statement of intent" }
        ]
      }
    ]
  },

  // ── Poetry ────────────────────────────────────────────────────────────────
  {
    id: "poetry",
    collection: "Poetry",
    blurb: "Lines worth slowing down for.",
    accent: "ink",
    passages: [
      {
        id: "tagore",
        title: "Where the Mind is Without Fear",
        source: "Rabindranath Tagore, Gitanjali",
        note: "A prayer for the country he imagined.",
        text: "Where the mind is without fear and the head is held high; where knowledge is free; where the world has not been broken up into fragments by narrow domestic walls; where words come out from the depth of truth; where tireless striving stretches its arms towards perfection; into that heaven of freedom, my Father, let my country awake."
      },
      {
        id: "frost",
        title: "The Road Not Taken",
        source: "Robert Frost, 1916",
        note: "On the choices that make all the difference.",
        text: "Two roads diverged in a yellow wood, and sorry I could not travel both and be one traveler, long I stood and looked down one as far as I could to where it bent in the undergrowth. I shall be telling this with a sigh somewhere ages and ages hence."
      }
    ]
  }
];

const ALL_PASSAGES = LIBRARY.flatMap((c) =>
  c.passages.map((p) => {
    const text = p.text || (p.words ? p.words.map((w) => w.word).join(" ") : "");
    return { ...p, text, collection: c.collection, collectionId: c.id, accent: c.accent, isVocab: !!c.isVocab };
  })
);

function getPassage(id) {
  return ALL_PASSAGES.find((p) => p.id === id) || ALL_PASSAGES[0];
}
function randomPassage(excludeId) {
  const pool = ALL_PASSAGES.filter((p) => p.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}
function randomAmbedkarPassage() {
  const pool = ALL_PASSAGES.filter((p) => p.collectionId === "ambedkar");
  return pool[Math.floor(Math.random() * pool.length)];
}

const BOTS = [
  { id: "scribe", name: "The Scribe", wpm: 38, color: "#9a6b4f" },
  { id: "clerk", name: "Night Clerk", wpm: 54, color: "#6b7f9a" },
  { id: "scholar", name: "The Scholar", wpm: 71, color: "#7a8a5f" }
];

Object.assign(window, { LIBRARY, ALL_PASSAGES, getPassage, randomPassage, randomAmbedkarPassage, BOTS });
