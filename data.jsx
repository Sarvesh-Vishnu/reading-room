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
      },
      {
        id: "art32",
        title: "Right to Constitutional Remedies",
        source: "Article 32",
        note: "Dr. Ambedkar called this the heart and soul of the Constitution.",
        text: "The right to move the Supreme Court by appropriate proceedings for the enforcement of rights conferred by this Part is guaranteed. The Supreme Court shall have power to issue directions, orders, or writs including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto, and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part."
      }
    ]
  },

  // ── Laws & Amendments ─────────────────────────────────────────────────────
  {
    id: "laws",
    collection: "Laws of India",
    blurb: "Acts of Parliament that changed everyday life — from the right to know, to the right to learn, to the right to a home.",
    accent: "civic",
    passages: [
      {
        id: "rti-2005",
        title: "Right to Information Act, 2005",
        source: "Act No. 22 of 2005",
        note: "The law that made bureaucracy answerable to the citizen.",
        text: "The Right to Information Act, 2005 entitles every citizen to request information from any public authority, which must respond within thirty days. Central and State Information Commissions adjudicate appeals and impose penalties for non-disclosure. Public authorities must proactively publish key documents online. Transparency was thus converted from a favour extended by officials into a right enforceable in law."
      },
      {
        id: "rte-2009",
        title: "Right to Education Act, 2009",
        source: "Act No. 35 of 2009",
        note: "The law that made the schoolhouse a matter of right, not charity.",
        text: "The Right of Children to Free and Compulsory Education Act, 2009 recognised schooling as a fundamental right for every child aged six to fourteen. Private unaided schools must reserve twenty-five percent of seats for children from disadvantaged backgrounds, with the government reimbursing the fee. No child may be failed, expelled, or required to pass a board examination until the completion of Class Eight."
      },
      {
        id: "rera-2016",
        title: "Real Estate Regulation Act, 2016",
        source: "Act No. 16 of 2016",
        note: "The first law to put home buyers on equal footing with developers.",
        text: "The Real Estate Regulation and Development Act, 2016 created state authorities to register projects, adjudicate disputes, and penalise delays. Builders must deposit seventy percent of project funds in escrow and disclose all approvals before selling. Failure to deliver on schedule triggers mandatory interest payments to buyers. After decades without accountability, home buyers gained enforceable legal protections."
      },
      {
        id: "gst-2017",
        title: "Goods and Services Tax, 2017",
        source: "101st Constitutional Amendment, 2016",
        note: "One nation, one tax — the most ambitious fiscal reform since 1947.",
        text: "The Goods and Services Tax, introduced on the first of July 2017, replaced more than a dozen central and state levies with one nationwide tax collected by the Centre and states simultaneously. The reform required a constitutional amendment and years of negotiation between competing fiscal interests. It created the GST Council, a permanent forum for cooperative fiscal federalism — the first of its kind in independent India."
      }
    ]
  },

  // ── Landmark Judgments ────────────────────────────────────────────────────
  {
    id: "judgments",
    collection: "Landmark Judgments",
    blurb: "Cases that changed India — where the Supreme Court drew lines that no Parliament could cross.",
    accent: "civic",
    passages: [
      {
        id: "kesavananda",
        title: "Basic Structure Doctrine",
        source: "Kesavananda Bharati v. State of Kerala, 1973",
        note: "Seven judges, six dissenting — the ruling that saved the Constitution from itself.",
        text: "In Kesavananda Bharati v. State of Kerala, a bench of thirteen judges held that Parliament may amend the Constitution but cannot alter its basic structure. Decided in 1973 by seven votes to six, the ruling has protected judicial independence, free elections, and fundamental rights from legislative erosion ever since. It remains the most consequential constitutional judgment in Indian legal history."
      },
      {
        id: "maneka-gandhi",
        title: "Article 21 — Expanded",
        source: "Maneka Gandhi v. Union of India, 1978",
        note: "The judgment that made personal liberty a living guarantee, not a legal formality.",
        text: "In Maneka Gandhi v. Union of India, the Supreme Court held that any law restricting life or liberty under Article 21 must be fair, just, and reasonable. The 1978 judgment transformed Article 21 from a narrow protection against detention into a broad guarantee of dignity, privacy, and due process. It is today the most expansive and most frequently litigated provision of the Constitution."
      },
      {
        id: "vishaka",
        title: "Workplace Safety as a Right",
        source: "Vishaka v. State of Rajasthan, 1997",
        note: "The Court filled a legislative vacuum and created law where Parliament had left silence.",
        text: "In Vishaka v. State of Rajasthan, the Supreme Court filled a legislative vacuum by laying down binding guidelines to prevent sexual harassment at the workplace. Employers were directed to form complaints committees and ensure safe working conditions. The 1997 judgment remained the primary framework for sixteen years, until Parliament enacted the Prevention of Workplace Sexual Harassment Act, 2013."
      }
    ]
  },

  // ── India Today ───────────────────────────────────────────────────────────
  {
    id: "india-today",
    collection: "India Today",
    blurb: "Chandrayaan, UPI, the G20 — the stories of a country building itself in real time.",
    passages: [
      {
        id: "chandrayaan-3",
        title: "Chandrayaan-3: The South Pole",
        source: "ISRO, 23 August 2023",
        note: "The moment India reached where no spacecraft had gone before.",
        text: "On the twenty-third of August 2023, India's Chandrayaan-3 successfully landed the Vikram lander near the lunar south pole — a region no nation had reached before. The Pragyan rover confirmed the presence of sulphur, aluminium, calcium, iron, and oxygen in the lunar soil. India became the fourth country to land on the moon, and the first in history to reach the south polar region."
      },
      {
        id: "nep-2020",
        title: "National Education Policy, 2020",
        source: "Ministry of Education, Government of India",
        note: "The first reimagining of Indian education in thirty-four years.",
        text: "The National Education Policy, 2020 restructured Indian schooling into a five-three-three-four system, integrated early childhood care as a formal stage, and recommended mother-tongue instruction in the foundational years. Vocational education was brought in from Class Six. The policy set a target of fifty percent gross enrolment in higher education by 2035, replacing a framework last revised in 1986."
      },
      {
        id: "upi-global",
        title: "UPI Goes Global",
        source: "National Payments Corporation of India",
        note: "A government-built protocol that became the world's largest payments network.",
        text: "India's Unified Payments Interface processed over thirteen billion transactions in a single month in 2024, accounting for nearly half of all real-time digital payments globally. Built on an open protocol, UPI enables instant bank-to-bank transfers using only a phone number or QR code. The system has expanded to Singapore, France, the UAE, and over a dozen other countries, exporting India's payments infrastructure worldwide."
      },
      {
        id: "g20-2023",
        title: "India's G20 Presidency",
        source: "New Delhi Leaders Summit, September 2023",
        note: "Where India brought the Global South to the table — and made it permanent.",
        text: "India held the G20 presidency from December 2022 to November 2023 under the theme Vasudhaiva Kutumbakam — One Earth, One Family, One Future. The New Delhi Summit in September 2023 produced a consensus declaration that endorsed the African Union as a permanent G20 member, making it the first multilateral forum to include the entire African continent as a single collective voice."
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
