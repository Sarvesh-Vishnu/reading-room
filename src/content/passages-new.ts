// passages-new.ts — 64 passages to add to the library (researched 28 Nov 2026).
// Same rule as passages.ts: every quote was compared word for word with the source text fetched on
// 28 Nov 2026, and `url` points to where the wording can be checked. "..." marks a cut. Spelling and
// punctuation follow the source, except clause numbers and letters dropped from Constitution articles,
// spacing before "?" in Ambedkar's Writings and Speeches, straight quotes for curly ones, and "—" for a
// printed "--". Judgments keep their own spelling. "summary" passages were checked fact by fact against
// the Act or judgment in `url`. Each verdict is in docs/library-additions.md.
//
// Collections with an existing id (ambedkar, constitution, ...) hold only NEW passages, to be appended to
// the matching collection in LIBRARY. "city" and "science" are new collections.

import type { Collection } from "./passages";

export const NEW_COLLECTIONS: Collection[] = [
  {
    "id": "ambedkar",
    "name": "Dr. B.R. Ambedkar",
    "blurb": "The jurist and economist who chaired the drafting of the Constitution.",
    "kind": "quote",
    "genre": "argument",
    "passages": [
      {
        "id": "ambedkar-grammar-of-anarchy",
        "title": "The Grammar of Anarchy",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1215)",
        "text": "If we wish to maintain democracy not merely in form, but also in fact, what must we do? The first thing in my judgment we must do is to hold fast to constitutional methods of achieving our social and economic objectives. It means we must abandon the bloody methods of revolution. It means that we must abandon the method of civil disobedience, non-cooperation and satyagraha. ... These methods are nothing but the Grammar of Anarchy and the sooner they are abandoned, the better for us.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-hero-worship",
        "title": "The Limits of Gratefulness",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, pp. 1215–1216)",
        "text": "There is nothing wrong in being grateful to great men who have rendered life-long services to the country. But there are limits to gratefulness. ... Bhakti in religion may be a road to the salvation of the soul. But in politics, Bhakti or hero-worship is a sure road to degradation and to eventual dictatorship.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-good-lot",
        "title": "Those Who Work It",
        "source": "B.R. Ambedkar, Constituent Assembly, 25 November 1949 (Writings and Speeches, Vol. 13, p. 1210)",
        "text": "Because I feel, however good a Constitution may be, it is sure to turn out bad because those who are called to work it, happen to be a bad lot. However bad a Constitution may be, it may turn out to be good if those who are called to work it, happen to be a good lot. The working of a Constitution does not depend wholly upon the nature of the Constitution.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-constitutional-morality",
        "title": "Constitutional Morality",
        "source": "B.R. Ambedkar, Constituent Assembly, 4 November 1948 (Writings and Speeches, Vol. 13, p. 61)",
        "text": "The question is, can we presume such a diffusion of Constitutional morality? Constitutional morality is not a natural sentiment. It has to be cultivated. We must realize that our people have yet to learn it. Democracy in India is only a top-dressing on an Indian soil, which is essentially undemocratic.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "ambedkar-caste-a-notion",
        "title": "Caste Is a State of the Mind",
        "source": "B.R. Ambedkar, Annihilation of Caste, 1936 (Writings and Speeches, Vol. 1, p. 68)",
        "text": "Caste is not a physical object like a wall of bricks or a line of barbed wire which prevents the Hindus from co-mingling and which has, therefore, to be pulled down. Caste is a notion, it is a state of the mind. The destruction of Caste does not therefore mean the destruction of a physical barrier. It means a notional change.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_01.pdf"
      },
      {
        "id": "ambedkar-ideal-society",
        "title": "A Mode of Associated Living",
        "source": "B.R. Ambedkar, Annihilation of Caste, 1936 (Writings and Speeches, Vol. 1, p. 57)",
        "text": "If you ask me, my ideal would be a society based on Liberty, Equality and Fraternity. ... An ideal society should be mobile, should be full of channels for conveying a change taking place in one part to other parts. ... This is fraternity, which is only another name for democracy. Democracy is not merely a form of Government. It is primarily a mode of associated living, of conjoint communicated experience. It is essentially an attitude of respect and reverence towards fellowmen.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_01.pdf"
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
        "id": "art15",
        "title": "Shops, wells and roads open to all",
        "source": "Article 15(2)",
        "text": "No citizen shall, on grounds only of religion, race, caste, sex, place of birth or any of them, be subject to any disability, liability, restriction or condition with regard to access to shops, public restaurants, hotels and places of public entertainment; or the use of wells, tanks, bathing ghats, roads and places of public resort maintained wholly or partly out of State funds or dedicated to the use of the general public.",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
      },
      {
        "id": "art17-23",
        "title": "Abolished and forbidden",
        "source": "Articles 17 and 23(1)",
        "text": "\"Untouchability\" is abolished and its practice in any form is forbidden. The enforcement of any disability arising out of \"Untouchability\" shall be an offence punishable in accordance with law. ... Traffic in human beings and begar and other similar forms of forced labour are prohibited and any contravention of this provision shall be an offence punishable in accordance with law.",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
      },
      {
        "id": "art21a-45",
        "title": "Schooling, and before it",
        "source": "Articles 21A and 45",
        "text": "The State shall provide free and compulsory education to all children of the age of six to fourteen years in such manner as the State may, by law, determine. ... The State shall endeavour to provide early childhood care and education for all children until they complete the age of six years.",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
      },
      {
        "id": "art38",
        "title": "A social order of justice",
        "source": "Article 38(1) and (2)",
        "text": "The State shall strive to promote the welfare of the people by securing and protecting as effectively as it may a social order in which justice, social, economic and political, shall inform all the institutions of the national life. The State shall, in particular, strive to minimise the inequalities in income, and endeavour to eliminate inequalities in status, facilities and opportunities, not only amongst individuals but also amongst groups of people residing in different areas or engaged in different vocations.",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
      },
      {
        "id": "art39",
        "title": "Livelihood and the common good",
        "source": "Article 39(a) to (d)",
        "text": "The State shall, in particular, direct its policy towards securing that the citizens, men and women equally, have the right to an adequate means of livelihood; that the ownership and control of the material resources of the community are so distributed as best to subserve the common good; that the operation of the economic system does not result in the concentration of wealth and means of production to the common detriment; that there is equal pay for equal work for both men and women;",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
      },
      {
        "id": "art47",
        "title": "Nutrition and public health",
        "source": "Article 47",
        "text": "The State shall regard the raising of the level of nutrition and the standard of living of its people and the improvement of public health as among its primary duties and, in particular, the State shall endeavour to bring about prohibition of the consumption except for medicinal purposes of intoxicating drinks and of drugs which are injurious to health.",
        "url": "https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/07/20240716890312078.pdf"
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
        "id": "puttaswamy-2017",
        "title": "Privacy as a Fundamental Right",
        "source": "Justice K.S. Puttaswamy (Retd.) v. Union of India, 2017",
        "text": "In Justice K.S. Puttaswamy (Retd.) v. Union of India, a nine-judge bench of the Supreme Court held unanimously in 2017 that the right to privacy is protected as part of the right to life and personal liberty under Article 21 and of the freedoms in Part III. It arose from challenges to Aadhaar. The court overruled M.P. Sharma and Kharak Singh to the extent that they held otherwise. The lead opinion added that privacy is not absolute: a law limiting it must pursue a legitimate aim and be proportionate.",
        "url": "https://api.sci.gov.in/supremecourt/2012/35071/35071_2012_Judgement_24-Aug-2017.pdf"
      },
      {
        "id": "navtej-johar-2018",
        "title": "Consensual Same-Sex Relations Decriminalised",
        "source": "Navtej Singh Johar v. Union of India, 2018",
        "text": "In Navtej Singh Johar v. Union of India, a five-judge bench of the Supreme Court held in 2018 that Section 377 of the Indian Penal Code was unconstitutional so far as it criminalised consensual sexual acts between adults in private. The court read the section down rather than striking it out: it still covered sex without consent, sex with minors and acts with animals. The court overruled Suresh Kumar Koushal v. Naz Foundation, in which a two-judge bench had upheld the section.",
        "url": "https://api.sci.gov.in/supremecourt/2016/14961/14961_2016_Judgement_06-Sep-2018.pdf"
      },
      {
        "id": "shreya-singhal-2015",
        "title": "Section 66A Struck Down",
        "source": "Shreya Singhal v. Union of India, 2015",
        "text": "In Shreya Singhal v. Union of India, a two-judge bench of the Supreme Court struck down Section 66A of the Information Technology Act, 2000 in its entirety in 2015. The section punished online messages that were grossly offensive or menacing, or false and sent to annoy. The court held its terms too vague and wide, catching protected speech that Article 19(2) does not permit limiting. It upheld blocking under Section 69A and read down Section 79: platforms lose legal protection only if they ignore a court order or government notice.",
        "url": "https://cjp.org.in/wp-content/uploads/2025/11/shreya-singhal-vs-UOI.pdf"
      },
      {
        "id": "joseph-shine-2018",
        "title": "Adultery No Longer a Crime",
        "source": "Joseph Shine v. Union of India, 2018",
        "text": "In Joseph Shine v. Union of India, a five-judge bench of the Supreme Court struck down Section 497 of the Indian Penal Code in 2018. The section punished a man who had sex with another man's wife without the husband's consent or connivance, and spared the wife. The court held that it treated a married woman as her husband's property and violated Articles 14, 15 and 21. It overruled the 1985 Sowmithri Vishnu ruling that had upheld the section, and said adultery can still be a ground for divorce.",
        "url": "https://api.sci.gov.in/supremecourt/2017/32550/32550_2017_Judgement_27-Sep-2018.pdf"
      },
      {
        "id": "shayara-bano-2017",
        "title": "Instant Triple Talaq Set Aside",
        "source": "Shayara Bano v. Union of India, 2017",
        "text": "In Shayara Bano v. Union of India, a five-judge bench of the Supreme Court set aside instant triple talaq, or talaq-e-biddat, by a majority of three to two in 2017. Two judges held the 1937 Shariat Act void so far as it recognised the practice, because it was manifestly arbitrary and violated Article 14. A third held that it went against the basic tenets of the Quran and so had no constitutional protection. The two dissenting judges would have restrained it for six months while Parliament considered a law.",
        "url": "https://api.sci.gov.in/supremecourt/2016/6716/6716_2016_Judgement_22-Aug-2017.pdf"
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
        "id": "nfsa-2013",
        "title": "National Food Security Act, 2013",
        "source": "Act No. 20 of 2013",
        "text": "The National Food Security Act, 2013 entitles each person in a priority household to five kilograms of foodgrains a month at subsidised prices, and each Antyodaya Anna Yojana household to thirty-five kilograms. Coverage extends up to seventy-five per cent of rural and fifty per cent of urban people. Pregnant women and nursing mothers get free meals and a maternity benefit of at least six thousand rupees, and children from six months to fourteen years get free meals. The eldest woman aged eighteen or over heads the household for ration cards.",
        "url": "https://prsindia.org/files/bills_acts/acts_parliament/2013/national-food-security-act-2013.pdf"
      },
      {
        "id": "forest-rights-2006",
        "title": "Forest Rights Act, 2006",
        "source": "Act No. 2 of 2007",
        "text": "The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006 recognises the right of forest dwellers to live on and cultivate forest land they occupied before 13 December 2005, up to four hectares, and community rights such as collecting minor forest produce and grazing. Other traditional forest dwellers must show three generations, each counted as twenty-five years, of living in and depending on the forest. The Gram Sabha starts the process of deciding claims, and no one may be evicted until verification is complete.",
        "url": "https://prsindia.org/files/bills_acts/acts_parliament/2006/the-scheduled-tribes-and-other-traditional-forest-dwellers-recognition-of-forest-rights-act-2006.pdf"
      },
      {
        "id": "domestic-violence-2005",
        "title": "Protection of Women from Domestic Violence Act, 2005",
        "source": "Act No. 43 of 2005",
        "text": "The Protection of Women from Domestic Violence Act, 2005 lets a woman in a domestic relationship, including a marriage or a relationship in the nature of marriage, ask a Magistrate for relief against physical, sexual, verbal, emotional or economic abuse. The Magistrate can pass protection, residence, monetary, custody and compensation orders, and should ordinarily hold the first hearing within three days. Every woman in a domestic relationship may live in the shared household, whether or not she owns it. Breaching a protection order is a criminal offence.",
        "url": "https://prsindia.org/files/bills_acts/acts_parliament/2005/the-protection-of-women-from-domestic-violence-act-2005.pdf"
      },
      {
        "id": "consumer-protection-2019",
        "title": "Consumer Protection Act, 2019",
        "source": "Act No. 35 of 2019",
        "text": "The Consumer Protection Act, 2019 replaced the 1986 Act. It sets up district, state and national consumer commissions to hear complaints about defective goods, deficient services and unfair trade practices. A consumer can file where they live or work, including electronically, normally within two years. Commissions should try to decide a complaint within three months, or five if goods need testing. The Act also lets people claim against makers and sellers for harm from defective products, and creates a Central Consumer Protection Authority to act against misleading advertisements.",
        "url": "https://prsindia.org/files/bills_acts/bills_parliament/2021/Consumer%20Protection%20Act%202019.pdf"
      },
      {
        "id": "rpwd-2016",
        "title": "Rights of Persons with Disabilities Act, 2016",
        "source": "Act No. 49 of 2016",
        "text": "The Rights of Persons with Disabilities Act, 2016 gives effect to the United Nations Convention on the Rights of Persons with Disabilities and replaced a 1995 law. It bars disability discrimination unless it is a proportionate means to a legitimate aim. For people with a benchmark disability, usually forty per cent or more of a listed disability, it gives children aged six to eighteen free education and reserves at least five per cent of seats in government and aided higher education and four per cent of government vacancies.",
        "url": "https://mphc.gov.in/PDF/web_pdf/JJC/LAW%20&%20POLICY/ACT%20&%20RULES/Other%20Child%20related%20Legislations/The%20Rights%20of%20Persons%20with%20Disabilities%20Act,%202016.pdf"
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
        "id": "jaipal-singh",
        "title": "Learn Democracy from Them",
        "source": "Jaipal Singh, Constituent Assembly, 19 December 1946",
        "text": "Sir, if there is any group of Indian people that has been shabbily treated it is my people. They have been disgracefully treated, neglected for the last 6,000 years. ... This Resolution is not going to teach Adibasis democracy. You cannot teach democracy to the tribal people; you have to learn democratic ways from them. They are the most democratic people on earth.",
        "url": "https://www.constitutionofindia.net/debates/19-dec-1946/"
      },
      {
        "id": "dakshayani-velayudhan",
        "title": "I Always Non-cooperated",
        "source": "Dakshayani Velayudhan, Constituent Assembly, 29 November 1948",
        "text": "While I was a student in the College, one of my class-mates approached me for subscribing to a fund for the abolition of untouchability. My reply was, 'you people are responsible for this and therefore it is for you to raise the money and it is not proper that you should ask me for money'. Even from my younger days, the very thought of untouchability was revolting to me.",
        "url": "https://www.constitutionofindia.net/debates/29-nov-1948/"
      },
      {
        "id": "rajendra-prasad",
        "title": "A Lifeless Thing",
        "source": "Rajendra Prasad, Constituent Assembly, 26 November 1949",
        "text": "If the people who are elected are capable and men of character and integrity, they would be able to make the best even of a defective Constitution. If they are lacking in these, the Constitution cannot help the country. After all, a Constitution like a machine is a lifeless thing. It acquires life because of the men who control it and operate it, and India needs today nothing more than a set of honest men who will have the interest of the country before them.",
        "url": "https://www.constitutionofindia.net/debates/26-nov-1949/"
      },
      {
        "id": "vivekananda",
        "title": "The Death-knell of Fanaticism",
        "source": "Swami Vivekananda, Parliament of the World's Religions, Chicago, 11 September 1893 (Complete Works, Vol. 1)",
        "text": "Sectarianism, bigotry, and its horrible descendant, fanaticism, have long possessed this beautiful earth. They have filled the earth with violence, drenched it often and often with human blood, destroyed civilisation and sent whole nations to despair. Had it not been for these horrible demons, human society would be far more advanced than it is now. But their time is come; and I fervently hope that the bell that tolled this morning in honour of this convention may be the death-knell of all fanaticism...",
        "url": "https://en.wikisource.org/wiki/The_Complete_Works_of_Swami_Vivekananda/Volume_1/Addresses_at_The_Parliament_of_Religions/Response_to_Welcome"
      },
      {
        "id": "douglass",
        "title": "What to the Slave Is the Fourth of July?",
        "source": "Frederick Douglass, Rochester, 5 July 1852 (extract in My Bondage and My Freedom, 1855)",
        "text": "What to the American slave is your Fourth of July? I answer, a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless; your denunciations of tyrants, brass-fronted impudence; your shouts of liberty and equality, hollow mockery;",
        "url": "https://www.gutenberg.org/ebooks/202"
      },
      {
        "id": "tagore-nationalism",
        "title": "What Is This Nation?",
        "source": "Rabindranath Tagore, \"Nationalism in the West\", lecture of 1916, in Nationalism, 1917",
        "text": "A nation, in the sense of the political and economic union of a people, is that aspect which a whole population assumes when organized for a mechanical purpose. Society as such has no ulterior purpose. It is an end in itself. It is a spontaneous self-expression of man as a social being. It is a natural regulation of human relationships, so that men can develop ideals of life in co-operation with one another.",
        "url": "https://www.gutenberg.org/ebooks/40766"
      },
      {
        "id": "gandhi-soul-force",
        "title": "Soul-force",
        "source": "M.K. Gandhi, Hind Swaraj (Indian Home Rule), 1909, chapter XVII, in his own English translation",
        "text": "Passive resistance is a method of securing rights by personal suffering; it is the reverse of resistance by arms. ... For instance, the government of the day has passed a law which is applicable to me: I do not like it, if, by using violence, I force the government to repeal the law, I am employing what may be termed body-force. If I do not obey the law and accept the penalty for its breach, I use soul-force.",
        "url": "https://www.gutenberg.org/ebooks/40461"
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
        "id": "tagore-cabuliwallah",
        "title": "The Cabuliwallah",
        "source": "Rabindranath Tagore, \"The Cabuliwallah\", in The Hungry Stones and Other Stories, 1916",
        "text": "My five years' old daughter Mini cannot live without chattering. I really believe that in all her life she has not wasted a minute in silence. Her mother is often vexed at this, and would stop her prattle, but I would not. To see Mini quiet is unnatural, and I cannot bear it long. And so my own talk with her is always lively.",
        "url": "https://www.gutenberg.org/ebooks/2518"
      },
      {
        "id": "tagore-home-coming",
        "title": "The Home-coming",
        "source": "Rabindranath Tagore, \"The Home-coming\", tr. C.F. Andrews, in The Hungry Stones and Other Stories, 1916",
        "text": "Phatik Chakravorti was ringleader among the boys of the village. A new mischief got into his head. There was a heavy log lying on the mud-flat of the river waiting to be shaped into a mast for a boat. He decided that they should all work together to shift the log by main force from its place and roll it away. The owner of the log would be angry and surprised, and they would all enjoy the fun.",
        "url": "https://www.gutenberg.org/ebooks/2518"
      },
      {
        "id": "tagore-once-a-king",
        "title": "Once There Was a King",
        "source": "Rabindranath Tagore, \"Once There Was a King\", tr. C.F. Andrews, in The Hungry Stones and Other Stories, 1916",
        "text": "When we were children there was no need to know who the king in the fairy story was. It didn't matter whether he was called Shiladitya or Shaliban, whether he lived at Kashi or Kanauj. ... But the readers of this modern age are far more exact and exacting. When they hear such an opening to a story, they are at once critical and suspicious. They apply the searchlight of science to its legendary haze and ask: \"Which king?\"",
        "url": "https://www.gutenberg.org/ebooks/2518"
      },
      {
        "id": "rokeya-sultanas-dream",
        "title": "Sultana's Dream",
        "source": "Rokeya Sakhawat Hossain, Sultana's Dream, 1905",
        "text": "I met more than a hundred women while walking there, but not a single man. 'Where are the men?' I asked her. 'In their proper places, where they ought to be.' 'Pray let me know what you mean by \"their proper places\".' 'O, I see my mistake, you cannot know our customs, as you were never here before. We shut our men indoors.'",
        "url": "https://digital.library.upenn.edu/women/sultana/dream/dream.html"
      },
      {
        "id": "bronte-jane-eyre",
        "title": "Jane Eyre",
        "source": "Charlotte Brontë, Jane Eyre, 1847, chapter XII",
        "text": "Women are supposed to be very calm generally: but women feel just as men feel; they need exercise for their faculties, and a field for their efforts, as much as their brothers do; they suffer from too rigid a restraint, too absolute a stagnation, precisely as men would suffer; and it is narrow-minded in their more privileged fellow-creatures to say that they ought to confine themselves to making puddings and knitting stockings, to playing on the piano and embroidering bags.",
        "url": "https://www.gutenberg.org/ebooks/1260"
      },
      {
        "id": "eliot-middlemarch",
        "title": "Middlemarch",
        "source": "George Eliot, Middlemarch, 1871–72, Finale",
        "text": "Her full nature, like that river of which Cyrus broke the strength, spent itself in channels which had no great name on the earth. But the effect of her being on those around her was incalculably diffusive: for the growing good of the world is partly dependent on unhistoric acts; and that things are not so ill with you and me as they might have been, is half owing to the number who lived faithfully a hidden life, and rest in unvisited tombs.",
        "url": "https://www.gutenberg.org/ebooks/145"
      },
      {
        "id": "twain-huckleberry-finn",
        "title": "Adventures of Huckleberry Finn",
        "source": "Mark Twain, Adventures of Huckleberry Finn, 1884, chapter XXXI",
        "text": "It was a close place. I took it up, and held it in my hand. I was a-trembling, because I'd got to decide, forever, betwixt two things, and I knowed it. I studied a minute, sort of holding my breath, and then says to myself: \"All right, then, I'll go to hell\"—and tore it up. It was awful thoughts and awful words, but they was said. And I let them stay said;",
        "url": "https://www.gutenberg.org/ebooks/76"
      },
      {
        "id": "shelley-frankenstein",
        "title": "Frankenstein",
        "source": "Mary Shelley, Frankenstein, 1818 (1831 text), chapter 10",
        "text": "Oh, Frankenstein, be not equitable to every other and trample upon me alone, to whom thy justice, and even thy clemency and affection, is most due. Remember that I am thy creature; I ought to be thy Adam, but I am rather the fallen angel, whom thou drivest from joy for no misdeed. Everywhere I see bliss, from which I alone am irrevocably excluded. I was benevolent and good; misery made me a fiend.",
        "url": "https://www.gutenberg.org/ebooks/84"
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
        "id": "tagore-gitanjali-36",
        "title": "This Is My Prayer to Thee",
        "source": "Rabindranath Tagore, Gitanjali, poem 36, 1912",
        "text": "This is my prayer to thee, my lord—strike, strike at the root of penury in my heart. Give me the strength lightly to bear my joys and sorrows. Give me the strength to make my love fruitful in service. Give me the strength never to disown the poor or bend my knees before insolent might. Give me the strength to raise my mind high above daily trifles. And give me the strength to surrender my strength to thy will with love.",
        "url": "https://www.gutenberg.org/ebooks/7164"
      },
      {
        "id": "tagore-gitanjali-11",
        "title": "Leave This Chanting",
        "source": "Rabindranath Tagore, Gitanjali, poem 11, 1912 (opening)",
        "text": "Leave this chanting and singing and telling of beads! Whom dost thou worship in this lonely dark corner of a temple with doors all shut? Open thine eyes and see thy God is not before thee! He is there where the tiller is tilling the hard ground and where the pathmaker is breaking stones. He is with them in sun and in shower, and his garment is covered with dust.",
        "url": "https://www.gutenberg.org/ebooks/7164"
      },
      {
        "id": "tagore-gitanjali-60",
        "title": "On the Seashore of Endless Worlds",
        "source": "Rabindranath Tagore, Gitanjali, poem 60, 1912 (opening)",
        "text": "On the seashore of endless worlds children meet. The infinite sky is motionless overhead and the restless water is boisterous. On the seashore of endless worlds the children meet with shouts and dances. They build their houses with sand and they play with empty shells. With withered leaves they weave their boats and smilingly float them on the vast deep. Children have their play on the seashore of worlds.",
        "url": "https://www.gutenberg.org/ebooks/7164"
      },
      {
        "id": "kabir-where-dost-thou-seek",
        "title": "Where Dost Thou Seek Me?",
        "source": "Kabir, Songs of Kabir, poem I, tr. Rabindranath Tagore, 1915",
        "text": "O servant, where dost thou seek Me? Lo! I am beside thee. I am neither in temple nor in mosque: I am neither in Kaaba nor in Kailash: Neither am I in rites and ceremonies, nor in Yoga and renunciation. If thou art a true seeker, thou shalt at once see Me: thou shalt meet Me in a moment of time. Kabir says, \"O Sadhu! God is the breath of all breath.\"",
        "url": "https://www.gutenberg.org/ebooks/6519"
      },
      {
        "id": "naidu-indian-weavers",
        "title": "Indian Weavers",
        "source": "Sarojini Naidu, The Golden Threshold, 1905",
        "text": "Weavers, weaving at break of day, Why do you weave a garment so gay? . . . Blue as the wing of a halcyon wild, We weave the robes of a new-born child. Weavers, weaving at fall of night, Why do you weave a garment so bright? . . . Like the plumes of a peacock, purple and green, We weave the marriage-veils of a queen. Weavers, weaving solemn and still. What do you weave in the moonlight chill? . . . White as a feather and white as a cloud, We weave a dead man's funeral shroud.",
        "url": "https://en.wikisource.org/wiki/The_Golden_Threshold/Folk_Songs/Indian_Weavers"
      },
      {
        "id": "toru-dutt-casuarina",
        "title": "Our Casuarina Tree",
        "source": "Toru Dutt, Ancient Ballads and Legends of Hindustan, 1882 (third stanza)",
        "text": "But not because of its magnificence Dear is the Casuarina to my soul: Beneath it we have played; though years may roll, O sweet companions, loved with love intense. For your sakes, shall the tree be ever dear! Blent with your images, it shall arise In memory, till the hot tears blind mine eyes!",
        "url": "https://en.wikisource.org/wiki/Ancient_Ballads_and_Legends_of_Hindustan/Our_Casuarina_Tree"
      },
      {
        "id": "dunbar-we-wear-the-mask",
        "title": "We Wear the Mask",
        "source": "Paul Laurence Dunbar, Lyrics of Lowly Life, 1896 (first and last stanzas)",
        "text": "We wear the mask that grins and lies, It hides our cheeks and shades our eyes,— This debt we pay to human guile; With torn and bleeding hearts we smile, And mouth with myriad subtleties. ... We smile, but, O great Christ, our cries To thee from tortured souls arise. We sing, but oh the clay is vile Beneath our feet, and long the mile; But let the world dream otherwise, We wear the mask!",
        "url": "https://www.gutenberg.org/ebooks/18338"
      },
      {
        "id": "dickinson-hope",
        "title": "Hope Is the Thing with Feathers",
        "source": "Emily Dickinson, Poems, Second Series, 1891",
        "text": "Hope is the thing with feathers That perches in the soul, And sings the tune without the words, And never stops at all, And sweetest in the gale is heard; And sore must be the storm That could abash the little bird That kept so many warm. I've heard it in the chillest land, And on the strangest sea; Yet, never, in extremity, It asked a crumb of me.",
        "url": "https://www.gutenberg.org/ebooks/12242"
      }
    ]
  },
  {
    "id": "city",
    "name": "Rights and the city",
    "blurb": "Housing, water, transport and the street, in the words of courts and of people who argued about cities. Judgments keep their own spelling.",
    "kind": "quote",
    "genre": "argument",
    "passages": [
      {
        "id": "olga-tellis-livelihood",
        "title": "Livelihood Is Life",
        "source": "Olga Tellis v. Bombay Municipal Corporation, Supreme Court of India, 1985 ([1985] Supp. 2 SCR 51 at 80)",
        "text": "That, which alone makes it possible to live, leave aside what makes life livable, must be deemed to be an integral component of the right to life. Deprive a person of his right to livelihood and you shall have deprived him of his life. Indeed, that explains the massive migration of the rural population to big cities. They migrate because they have no means of livelihood in the villages.",
        "url": "https://api.sci.gov.in/jonew/judis/9246.pdf"
      },
      {
        "id": "chameli-singh-shelter",
        "title": "More Than a Roof",
        "source": "Chameli Singh v. State of U.P., Supreme Court of India, 1995 ([1995] Supp. 6 SCR 827 at 834; (1996) 2 SCC 549, para 8)",
        "text": "Shelter for a human being, therefore, is not a mere protection of his life and limb. It is home where he has opportunities to grow physically, mentally, intellectually and spiritually. ... The right to shelter, therefore, does not mean a mere right to a roof over one's head but right to all the infrastructure necessary to enable them to live and develop as a human being.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1995/english/S_1995_6_827_842_EN.pdf"
      },
      {
        "id": "nawab-khan-duty-to-shelter",
        "title": "No Right to the Footpath, a Duty to Shelter",
        "source": "Ahmedabad Municipal Corporation v. Nawab Khan Gulab Khan, Supreme Court of India, 1996 ([1996] Supp. 7 SCR 548 at 564)",
        "text": "It would, therefore, be clear that though no person has a right to encroach and erect structures or otherwise on footpath, pavement or public streets or any other place reserved or earmarked for a public purpose, the State has the Constitutional duty to provide adequate facilities and opportunities by distributing its wealth and resources for settlement of life and erection of shelter over their heads to make the right to life meaningful, effective and fruitful.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1996/english/S_1996_7_548_577_EN.pdf"
      },
      {
        "id": "sodan-singh-hawkers",
        "title": "Hawkers Cannot Be Stopped",
        "source": "Sodan Singh v. New Delhi Municipal Committee, Supreme Court of India, 1989, Kuldip Singh J. concurring ([1989] 3 SCR 1038 at 1062)",
        "text": "Nothing much has been achieved. An alarming percentage of population in India is still living below poverty-line. There are millions of registered unemployed. The Government, in spite of constitutional mandate is unable to provide them with employment. But when, by gathering meagre resources, they try to employ themselves as hawkers or street-traders, they cannot be stopped on the pretext that they have no right, rather the Government should render all help to rehabilitate them.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1989/english/1989_3_1038_1064_EN.pdf"
      },
      {
        "id": "subhash-kumar-water-air",
        "title": "Pollution-free Water and Air",
        "source": "Subhash Kumar v. State of Bihar, Supreme Court of India, 1991 ([1991] 1 SCR 5 at 13)",
        "text": "Right to live is a fundamental right under Art 21 of the Constitution and it includes the right of enjoyment of pollution free water and air for full enjoyment of life. If anything endangers or impairs that quality of life in derogation of laws, a citizen has right to have recourse to Art. 32 of the Constitution for removing the pollution of water or air which may be detrimental to the quality of life.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=1991/english/1991_1_5_14_EN.pdf"
      },
      {
        "id": "ap-pollution-board-drinking-water",
        "title": "Drinking Water Is Fundamental to Life",
        "source": "A.P. Pollution Control Board II v. Prof. M.V. Nayudu, Supreme Court of India, 2000 ([2000] Supp. 5 SCR 249 at 255)",
        "text": "In fact, India is a party to the Resolution of the UNO passed during the United Nations Water Conference in 1977 as under: \"All people, whatever their stage of development and their social and economic conditions, have the right to have access to drinking water in quantum and of a quality equal to their basic needs.\" Thus, the right to access to drinking water is fundamental to life and there is a duty on the State under Article 21 to provide clean drinking water to its citizens.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=2000/english/S_2000_5_249_275_EN.pdf"
      },
      {
        "id": "mc-mehta-balance-sheet",
        "title": "Public Health, Not the Balance Sheet",
        "source": "M.C. Mehta v. Union of India (Delhi CNG buses), Supreme Court of India, 5 April 2002 ([2002] 2 SCR 963 at 970)",
        "text": "If there is a short supply of an essential commodity, then the priority must be of public health, as opposed to the health of the balance sheet of a private company. To enable industries to cut their losses, or make more profit at the cost of public health, is not a sign of good governance, and this is contrary to the constitutional mandate of Article 39(e), 47 and 48A.",
        "url": "https://indian-supreme-court-judgments.s3.amazonaws.com/data/pdf/year=2002/english/2002_2_963_982_EN.pdf"
      },
      {
        "id": "sudama-singh-not-worse-off",
        "title": "Not Secondary Citizens",
        "source": "Sudama Singh v. Government of Delhi, Delhi High Court, 11 February 2010, para 57",
        "text": "This Court would like to emphasise that the context of the MPD, jhuggi dwellers are not to be treated as 'secondary' citizens. They are entitled to no less an access to basic survival needs as any other citizen. It is the State's constitutional and statutory obligation to ensure that if the jhuggi dweller is forcibly evicted and relocated, such jhuggi dweller is not worse off. The relocation has to be a meaningful exercise consistent with the rights to life, livelihood and dignity of such jhuggi dweller.",
        "url": "https://web.archive.org/web/20170329084959id_/http://lobis.nic.in:80/ddir/dhc/APS/judgement/11-02-2010/APS11022010CW89042009.pdf"
      },
      {
        "id": "ambedkar-village",
        "title": "A Sink of Localism",
        "source": "B.R. Ambedkar, Constituent Assembly, 4 November 1948 (Writings and Speeches, Vol. 13, p. 62)",
        "text": "I hold that these village republics have been the ruination of India. I am therefore surprised that those who condemn Provincialism and communalism should come forward as champions of the village. What is the village but a sink of localism, a den of ignorance, narrow-mindedness and communalism? I am glad that the Draft Constitution has discarded the village and adopted the individual as its unit.",
        "url": "https://archive.org/details/volume-13_20250810/Volume_13.pdf"
      },
      {
        "id": "riis-other-half",
        "title": "How the Other Half Lives",
        "source": "Jacob A. Riis, How the Other Half Lives, 1890, Introduction",
        "text": "Long ago it was said that \"one half of the world does not know how the other half lives.\" That was true then. It did not know because it did not care. The half that was on top cared little for the struggles, and less for the fate of those who were underneath, so long as it was able to hold them there and keep its own seat.",
        "url": "https://www.gutenberg.org/ebooks/45502"
      }
    ]
  },
  {
    "id": "science",
    "name": "Science and evidence",
    "blurb": "How we come to know, and how we doubt: classic public-domain writing on method and evidence.",
    "kind": "quote",
    "genre": "argument",
    "passages": [
      {
        "id": "darwin-grandeur",
        "title": "Grandeur in This View of Life",
        "source": "Charles Darwin, On the Origin of Species, 1859, last paragraph",
        "text": "There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one; and that, whilst this planet has gone cycling on according to the fixed law of gravity, from so simple a beginning endless forms most beautiful and most wonderful have been, and are being, evolved.",
        "url": "https://www.gutenberg.org/ebooks/1228"
      },
      {
        "id": "darwin-give-up-hypothesis",
        "title": "However Much Beloved",
        "source": "Charles Darwin, Autobiography, written 1876, published 1887",
        "text": "I have steadily endeavoured to keep my mind free so as to give up any hypothesis, however much beloved (and I cannot resist forming one on every subject), as soon as facts are shown to be opposed to it. Indeed, I have had no choice but to act in this manner, for with the exception of the Coral Reefs, I cannot remember a single first-formed hypothesis which had not after a time to be given up or greatly modified.",
        "url": "https://www.gutenberg.org/ebooks/2010"
      },
      {
        "id": "mill-own-side",
        "title": "He Who Knows Only His Own Side",
        "source": "John Stuart Mill, On Liberty, 1859, chapter II",
        "text": "He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion. The rational position for him would be suspension of judgment,",
        "url": "https://www.gutenberg.org/ebooks/34901"
      },
      {
        "id": "bacon-first-conclusions",
        "title": "The Authority of First Conclusions",
        "source": "Francis Bacon, Novum Organum, 1620, Book I, aphorism XLVI (ed. Joseph Devey, 1902)",
        "text": "The human understanding, when any proposition has been once laid down (either from general admission and belief, or from the pleasure it affords), forces everything else to add fresh support and confirmation; and although most cogent and abundant instances may exist to the contrary, yet either does not observe or despises them, or gets rid of and rejects them by some distinction, with violent and injurious prejudice, rather than sacrifice the authority of its first conclusions.",
        "url": "https://www.gutenberg.org/ebooks/45988"
      },
      {
        "id": "snow-broad-street",
        "title": "The Pump in Broad Street",
        "source": "John Snow, On the Mode of Communication of Cholera, 2nd edition, 1855",
        "text": "On proceeding to the spot, I found that nearly all the deaths had taken place within a short distance of the pump. There were only ten deaths in houses situated decidedly nearer to another street pump. In five of these cases the families of the deceased persons informed me that they always sent to the pump in Broad Street, as they preferred the water to that of the pump which was nearer.",
        "url": "https://www.gutenberg.org/ebooks/72894"
      },
      {
        "id": "peirce-doubt",
        "title": "Doubt and Belief",
        "source": "Charles S. Peirce, \"The Fixation of Belief\", 1877 (in Chance, Love, and Logic, 1923)",
        "text": "Doubt is an uneasy and dissatisfied state from which we struggle to free ourselves and pass into the state of belief; while the latter is a calm and satisfactory state which we do not wish to avoid, or to change to a belief in anything else. On the contrary, we cling tenaciously, not merely to believing, but to believing just what we do believe.",
        "url": "https://www.gutenberg.org/ebooks/65274"
      },
      {
        "id": "curie-way-of-progress",
        "title": "Neither Swift Nor Easy",
        "source": "Marie Curie, Autobiographical Notes, in Pierre Curie, tr. Charlotte and Vernon Kellogg, 1923",
        "text": "But on the whole, though I was taught that the way of progress is neither swift nor easy, this first trial confirmed in me the taste for experimental research in the fields of physics and chemistry. Other means of instruction came to me through my being one of an enthusiastic group of young men and women of Warsaw, who united in a common desire to study, and whose activities were at the same time social and patriotic.",
        "url": "https://www.gutenberg.org/ebooks/69617"
      },
      {
        "id": "nightingale-nursing",
        "title": "What Nursing Ought to Do",
        "source": "Florence Nightingale, Notes on Nursing, 1860",
        "text": "I use the word nursing for want of a better. It has been limited to signify little more than the administration of medicines and the application of poultices. It ought to signify the proper use of fresh air, light, warmth, cleanliness, quiet, and the proper selection and administration of diet—all at the least expense of vital power to the patient.",
        "url": "https://www.gutenberg.org/ebooks/12439"
      },
      {
        "id": "ramanujan-letter",
        "title": "A New Path for Myself",
        "source": "Srinivasa Ramanujan, letter to G.H. Hardy, 16 January 1913 (in Collected Papers of Srinivasa Ramanujan, 1927)",
        "text": "I have had no University education but I have undergone the ordinary school course. After leaving school I have been employing the spare time at my disposal to work at Mathematics. I have not trodden through the conventional regular course which is followed in a University course, but I am striking out a new path for myself. I have made a special investigation of divergent series in general and the results I get are termed by the local mathematicians as \"startling\".",
        "url": "https://archive.org/details/pli.kerala.rare.28155"
      }
    ]
  }
];
