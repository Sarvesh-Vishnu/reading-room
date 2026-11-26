// data.jsx — public-domain text library.
// All passages are public domain (government texts; pre-1928 literature; authors deceased > 60 years).
// Passages shared with the Writing Room were checked against primary sources on 26 Nov 2026 and
// copied from writing-room/src/content/passages.ts; `url` is where the wording (or, for a summary,
// the facts) can be checked. Quotes are word for word; "..." marks a cut.
// The India Today summaries (not in the Writing Room) were checked against ISRO, the Union Cabinet
// release, PIB and the G20 declaration on 26 Nov 2026 and rewritten where they were wrong or dated.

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
        source: "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1216)",
        note: "His final address before the Constitution was adopted — a warning and a vision that still rings.",
        text: "Political democracy cannot last unless there lies at the base of it social democracy. What does social democracy mean? It means a way of life which recognises liberty, equality and fraternity as the principles of life. These principles of liberty, equality and fraternity are not to be treated as separate items in a trinity. They form a union of trinity in the sense that to divorce one from the other is to defeat the very purpose of democracy.",
        url: "https://archive.org/details/volume-13_20250810"
      },
      {
        id: "ambedkar-contradiction",
        title: "The Contradiction We Must Resolve",
        source: "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1216)",
        note: "The republic was born with a promise and a contradiction both. He named both, clearly.",
        text: "On the 26th of January 1950, we are going to enter into a life of contradictions. In politics we will have equality and in social and economic life we will have inequality. ... We must remove this contradiction at the earliest possible moment or else those who suffer from inequality will blow up the structure of political democracy which this Assembly has so laboriously built up.",
        url: "https://archive.org/details/volume-13_20250810"
      },
      {
        id: "ambedkar-fraternity",
        title: "Fraternity, the Principle of Life",
        source: "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, pp. 1216–1217)",
        note: "From the same speech: why liberty and equality need fraternity.",
        text: "What does fraternity mean? Fraternity means a sense of common brotherhood of all Indians—if Indians being one people. It is the principle which gives unity and solidarity to social life. It is a difficult thing to achieve. ... For fraternity can be a fact only when there is a nation. Without fraternity, equality and liberty will be no deeper than coats of paint.",
        url: "https://archive.org/details/volume-13_20250810"
      },
      {
        id: "ambedkar-educate",
        title: "Educate, Agitate, Organize",
        source: "B.R. Ambedkar, Depressed Classes Conference, Nagpur, 20 July 1942 (Writings and Speeches, Vol. 17 Part III, p. 276)",
        note: "The closing words of his 1942 Nagpur address, where the slogan comes from.",
        text: "For ours is a battle, not for wealth or for power. It is a battle for freedom. It is a battle for the reclamation of human personality which has been suppressed and mutilated by the Hindu Social System and will continue to be suppressed and mutilated if in the political struggle the Hindus win and we lose. My final words of advice to you is educate, agitate and organize, have faith in yourselves and never lose hope.",
        url: "https://archive.org/details/17-part-3"
      },
      {
        id: "ambedkar-caste",
        title: "Annihilation of Caste",
        source: "B.R. Ambedkar, Annihilation of Caste, 1936, Section XX (Writings and Speeches, Vol. 1, p. 66)",
        note: "The 1936 address the organisers cancelled. He published it himself.",
        text: "There is no doubt, in my opinion, that unless you change your social order you can achieve little by way of progress. You cannot mobilize the community either for defence or for offence. You cannot build anything on the foundations of caste. You cannot build up a nation, you cannot build up a morality. Anything that you will build on the foundations of caste will crack and will never be a whole.",
        url: "https://archive.org/details/volume-13_20250810"
      },
      {
        id: "ambedkar-progress",
        title: "The Measure of Progress",
        source: "B.R. Ambedkar, Depressed Classes Women's Conference, Nagpur, 20 July 1942 (Writings and Speeches, Vol. 17 Part III, p. 282)",
        note: "From his address to the women's conference at Nagpur, 1942.",
        text: "I measure the progress of a community by the degree of progress which women have achieved, and when I see this assembly, I feel both convinced and happy that we have progressed. I shall tell you a few things which I think you should bear in mind. Learn to be clean; keep free from all vices. Give education to your children. Instil ambition in them. Inculcate on their minds that they are destined to be great. Remove from them all inferiority complex.",
        url: "https://archive.org/details/17-part-3"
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
        source: "Preamble, Constitution of India, as amended in 1976",
        note: "The promise the Republic makes to itself.",
        text: "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, social, economic and political; LIBERTY of thought, expression, belief, faith and worship; EQUALITY of status and of opportunity; and to promote among them all FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation; IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        id: "art14",
        title: "Equality before the law",
        source: "Article 14",
        note: "The State shall not deny equality to any person.",
        text: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        id: "art19",
        title: "Freedom of speech",
        source: "Article 19(1)(a) to (e) and (g)",
        note: "The six freedoms guaranteed to every citizen.",
        text: "All citizens shall have the right to freedom of speech and expression; to assemble peaceably and without arms; to form associations or unions or co-operative societies; to move freely throughout the territory of India; to reside and settle in any part of the territory of India; and to practise any profession, or to carry on any occupation, trade or business.",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        id: "art21",
        title: "Right to life and liberty",
        source: "Article 21",
        note: "Perhaps the most expansive right of all.",
        text: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        id: "duties",
        title: "Fundamental Duties",
        source: "Article 51A (f) to (i)",
        note: "What the Constitution asks of you in return.",
        text: "It shall be the duty of every citizen of India ... to value and preserve the rich heritage of our composite culture; to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures; to develop the scientific temper, humanism and the spirit of inquiry and reform; to safeguard public property and to abjure violence;",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
      },
      {
        id: "art32",
        title: "Right to Constitutional Remedies",
        source: "Article 32(1) and (2)",
        note: "Dr. Ambedkar called this the heart and soul of the Constitution.",
        text: "The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari, whichever may be appropriate, for the enforcement of any of the rights conferred by this Part.",
        url: "https://www.wipo.int/wipolex/en/legislation/details/22976"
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
        text: "The Right to Information Act, 2005 entitles every citizen to request information from any public authority, which must respond within thirty days, or forty-eight hours where life or liberty is at stake. Central and State Information Commissions hear appeals and can fine officials who withhold information without reasonable cause. Public authorities must also publish key facts about their work on their own. Transparency became a right enforceable in law.",
        url: "https://prsindia.org/files/bills_acts/acts_parliament/2005/the-right-to-information-act-2005.pdf"
      },
      {
        id: "rte-2009",
        title: "Right to Education Act, 2009",
        source: "Act No. 35 of 2009, as amended in 2019",
        note: "The law that made the schoolhouse a matter of right, not charity.",
        text: "The Right of Children to Free and Compulsory Education Act, 2009 gave effect to Article 21A, the fundamental right to schooling for every child aged six to fourteen. Private unaided schools must reserve at least twenty-five percent of Class One seats for children from disadvantaged groups, with the government reimbursing the cost. No child may be expelled or made to pass a board examination before Class Eight, though since 2019 schools may hold back children who fail in Classes Five and Eight.",
        url: "https://en.wikisource.org/wiki/Right_of_Children_to_Free_and_Compulsory_Education_Act,_2009"
      },
      {
        id: "rera-2016",
        title: "Real Estate (Regulation and Development) Act, 2016",
        source: "Act No. 16 of 2016",
        note: "The first law to put home buyers on equal footing with developers.",
        text: "The Real Estate (Regulation and Development) Act, 2016 created state authorities to register projects, hear complaints, and penalise violations. Builders must register projects and disclose approvals before selling, and keep seventy percent of the money collected from buyers in a separate bank account for construction and land costs. If possession is delayed, buyers are owed a refund with interest or monthly interest until handover.",
        url: "https://prsindia.org/files/bills_acts/acts_parliament/2016/the-real-estate-(regulation-and-development)-act,-2016.pdf"
      },
      {
        id: "gst-2017",
        title: "Goods and Services Tax, 2017",
        source: "The Constitution (One Hundred and First Amendment) Act, 2016",
        note: "One nation, one tax — the most ambitious fiscal reform since 1947.",
        text: "The Goods and Services Tax, introduced on the first of July 2017, replaced more than a dozen central and state levies with one nationwide tax, levied side by side by the Centre and the states. The reform required a constitutional amendment and years of negotiation between competing fiscal interests. It created the GST Council, where Union and state ministers recommend rates together, which the Council calls the first constitutional federal body of its kind.",
        url: "https://cbic-gst.gov.in/about-gst.html"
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
        note: "Thirteen judges, decided seven to six.",
        text: "In Kesavananda Bharati v. State of Kerala, a bench of thirteen judges held that Parliament may amend any part of the Constitution, including fundamental rights, but cannot alter its basic structure. Decided in April 1973 by seven votes to six, the ruling has since been used to strike down amendments touching free elections and the independence of the judiciary. It remains the foundation for judicial review of constitutional amendments in India.",
        url: "https://en.wikipedia.org/wiki/Kesavananda_Bharati_v._State_of_Kerala"
      },
      {
        id: "maneka-gandhi",
        title: "Article 21, Expanded",
        source: "Maneka Gandhi v. Union of India, 1978",
        note: "The judgment that made personal liberty a living guarantee, not a legal formality.",
        text: "In Maneka Gandhi v. Union of India, a case about an impounded passport, the Supreme Court held that any procedure taking away life or liberty under Article 21 must be right, just and fair, not arbitrary. The 1978 judgment ruled that such a law must also satisfy Articles 14 and 19, confirming that these rights are not separate compartments. Later courts built much of Article 21's wider reach on it.",
        url: "https://www.policinglaw.info/assets/downloads/Maneka_Gandhi_v._Union_of_India_(1978).pdf"
      },
      {
        id: "vishaka",
        title: "Workplace Safety as a Right",
        source: "Vishaka v. State of Rajasthan, 1997",
        note: "The Court filled a legislative vacuum and created law where Parliament had left silence.",
        text: "In Vishaka v. State of Rajasthan, the Supreme Court filled a legislative vacuum by laying down binding guidelines to prevent sexual harassment at the workplace. Employers were directed to set up complaints committees headed by a woman and to ensure safe working conditions. The 1997 guidelines held the field for sixteen years, until Parliament enacted the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
        url: "https://orissahighcourt.nic.in/uploads/vernacular_judgements/sc_judgements/Writ%20Petition%20(Crl.)_666-70_1992_e.pdf"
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
        note: "The first soft landing near the Moon's south pole.",
        text: "On the twenty-third of August 2023, India's Chandrayaan-3 mission set its Vikram lander down near the lunar south pole, at about sixty-nine degrees south, a region no spacecraft had reached before. India became the fourth country to make a soft landing on the Moon, after the Soviet Union, the United States and China, and the first to land in the south polar region. Within days, the Pragyan rover's laser instrument confirmed sulphur in the soil and found aluminium, calcium, iron, chromium, titanium, manganese, silicon and oxygen.",
        url: "https://www.isro.gov.in/LIBSResults.html"
      },
      {
        id: "nep-2020",
        title: "National Education Policy, 2020",
        source: "Union Cabinet, 29 July 2020",
        note: "The first education policy of the twenty-first century.",
        text: "The National Education Policy, 2020 replaces the 10+2 school structure with a five-three-three-four design that brings three years of Anganwadi or pre-school into formal education. It recommends teaching in the mother tongue or regional language until at least Grade Five, and vocational education with internships from Class Six. The policy aims to raise gross enrolment in higher education to fifty percent by 2035. It replaces the thirty-four-year-old National Policy on Education of 1986.",
        url: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-national-education-policy-2020-paving-way-for-transformational-reforms-in-school-and-higher-education-systems-in-the-country/"
      },
      {
        id: "upi-global",
        title: "UPI Goes Global",
        source: "PIB factsheet, 24 August 2026",
        note: "A payments network that now carries about half the world's real-time payments.",
        text: "India's Unified Payments Interface, built by the National Payments Corporation of India, processed 2,365.8 crore transactions in July 2026, worth about 29.87 lakh crore rupees. By the IMF's count, UPI handled about forty-nine percent of the world's real-time payment transactions in 2024. It lets anyone send money instantly between bank accounts from a phone, and by August 2026 it was live in eleven other countries, including Bhutan, Nepal, Singapore, the UAE, France and Sri Lanka.",
        url: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=150962&reg=48&lang=2"
      },
      {
        id: "g20-2023",
        title: "India's G20 Presidency",
        source: "New Delhi Leaders' Declaration, 9 September 2023",
        note: "The summit where the African Union got a permanent seat.",
        text: "India held the G20 presidency from December 2022 to November 2023 under the theme Vasudhaiva Kutumbakam, or One Earth, One Family, One Future. At the New Delhi Summit in September 2023, leaders adopted the New Delhi Leaders' Declaration by consensus, despite deep divisions over the war in Ukraine. The declaration welcomed the African Union as a permanent member of the G20, giving the fifty-five-member union the same standing as the European Union.",
        url: "https://www.mea.gov.in/bilateral-documents.htm?dtl/37084/G20_New_Delhi_Leaders_Declaration"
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
        source: "Jane Austen, Pride and Prejudice, 1813",
        note: "The most famous opening sentence in English.",
        text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
        url: "https://www.gutenberg.org/ebooks/42671"
      },
      {
        id: "dickens",
        title: "A Tale of Two Cities",
        source: "Charles Dickens, A Tale of Two Cities, 1859",
        note: "An age of contradiction, in a single breath.",
        text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair...",
        url: "https://www.gutenberg.org/ebooks/98"
      },
      {
        id: "tolstoy",
        title: "Anna Karenina",
        source: "Leo Tolstoy, Anna Karenina, 1878, tr. Constance Garnett, 1901",
        note: "Translated by Constance Garnett.",
        text: "Happy families are all alike; every unhappy family is unhappy in its own way. Everything was in confusion in the Oblonskys' house. The wife had discovered that the husband was carrying on an intrigue with a French girl, who had been a governess in their family, and she had announced to her husband that she could not go on living in the same house with him.",
        url: "https://www.gutenberg.org/ebooks/1399"
      },
      {
        id: "melville",
        title: "Moby-Dick",
        source: "Herman Melville, Moby-Dick, 1851",
        note: "Three of literature's most quoted words.",
        text: "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.",
        url: "https://www.gutenberg.org/ebooks/2701"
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
        source: "Jawaharlal Nehru, Constituent Assembly, 14 August 1947",
        note: "Spoken at the stroke of the midnight hour.",
        text: "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge, not wholly or in full measure, but very substantially. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.",
        url: "https://www.constitutionofindia.net/debates/14-aug-1947/"
      },
      {
        id: "lincoln",
        title: "The Gettysburg Address",
        source: "Abraham Lincoln, Gettysburg, 19 November 1863 (Bliss copy)",
        note: "Two minutes that redefined a nation.",
        text: "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal. Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure.",
        url: "https://www.abrahamlincolnonline.org/lincoln/speeches/gettysburg.htm"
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
        source: "Rabindranath Tagore, Gitanjali, poem 35, 1912",
        note: "A prayer for the country he imagined.",
        text: "Where the mind is without fear and the head is held high; Where knowledge is free; Where the world has not been broken up into fragments by narrow domestic walls; Where words come out from the depth of truth; Where tireless striving stretches its arms towards perfection; Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit; Where the mind is led forward by thee into ever-widening thought and action— Into that heaven of freedom, my Father, let my country awake.",
        url: "https://www.gutenberg.org/ebooks/7164"
      },
      {
        id: "frost",
        title: "The Road Not Taken",
        source: "Robert Frost, Mountain Interval, 1916 (first and last stanzas)",
        note: "On the choices that make all the difference.",
        text: "Two roads diverged in a yellow wood, And sorry I could not travel both And be one traveler, long I stood And looked down one as far as I could To where it bent in the undergrowth; ... I shall be telling this with a sigh Somewhere ages and ages hence: Two roads diverged in a wood, and I— I took the one less traveled by, And that has made all the difference.",
        url: "https://www.gutenberg.org/ebooks/29345"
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
