// cards.ts — the critic. Fixed, handwritten prompts; no AI.
// Seven suits, each asking for one kind of thinking move. Draws rotate across suits
// so no single move dominates, and the book records which suits were answered.

export type Suit = "steelman" | "falsify" | "sowhat" | "example" | "define" | "connect" | "ask";

export interface Card {
  id: string;
  suit: Suit;
  text: string;
}

export const SUITS: { id: Suit; name: string; move: string }[] = [
  { id: "steelman", name: "Steelman", move: "argue the other side at its strongest" },
  { id: "falsify", name: "Falsify", move: "say what would prove it wrong" },
  { id: "sowhat", name: "So what", move: "follow it to the people it touches" },
  { id: "example", name: "Example", move: "make it concrete" },
  { id: "define", name: "Define", move: "pin down the words doing the work" },
  { id: "connect", name: "Connect", move: "tie it to something else you know" },
  { id: "ask", name: "Ask", move: "end on the question that is left" },
];

const RAW: Record<Suit, string[]> = {
  steelman: [
    "Write the strongest case against what this passage claims.",
    "Who would disagree with this most, and what is their best reason?",
    "Argue the opposite for one paragraph, as if you believed it.",
    "Where is this passage most likely to be wrong?",
    "What would a careful critic say the author left out?",
    "Take your first reaction and argue against it.",
  ],
  falsify: [
    "What would you have to see to change your mind about this?",
    "What evidence would show this passage is wrong?",
    "If this were false, what would the world look like instead?",
    "Which part of your view rests on a guess? Name the guess.",
    "How could you test this within a week, with what you have?",
    "What is the strongest fact you know that cuts against your view?",
  ],
  sowhat: [
    "Who is affected if this is true, and how?",
    "If everyone acted on this tomorrow, what would change first?",
    "Why does this matter now, and not only when it was written?",
    "What would you do differently this week because of it?",
    "Who pays the cost if this is ignored?",
    "What decision does this help someone make?",
  ],
  example: [
    "Give one concrete case from your city or your work.",
    "Describe a time you saw this happen, or saw it fail.",
    "Find a person, a place and a date that make this real.",
    "Tell it as one small scene, with what was said.",
    "Give an example that fits, and one that almost fits but does not.",
    "Put a number on it: how many, how much, how often?",
  ],
  define: [
    "Which word here is doing the most work? Pin it down.",
    "Explain the main idea in one sentence a twelve-year-old would follow.",
    "What does the author mean that a reader could easily mistake?",
    "Where does this idea stop applying? Draw the edge.",
    "Replace the abstract word with what you would actually see.",
    "Two people could read this differently. Write both readings.",
  ],
  connect: [
    "Which earlier page of yours does this agree or argue with?",
    "What have you read in another field that says the same thing?",
    "How would someone from a hundred years ago read this?",
    "What does this have to do with something you are working on?",
    "Which of your ideas does this make stronger, and which weaker?",
    "Who else should read this, and what would you tell them about it?",
  ],
  ask: [
    "End with the question you cannot answer yet.",
    "What would you ask the author if they sat across from you?",
    "Write three questions this raises, then answer the hardest one.",
    "What do you not know that you would need to know?",
    "What is the question behind the question here?",
    "What would you look up next, and why?",
  ],
};

export const DECK: Card[] = (Object.keys(RAW) as Suit[]).flatMap((suit) =>
  RAW[suit].map((text, i) => ({ id: `${suit}-${i + 1}`, suit, text })),
);

export function getCard(id: string): Card | undefined {
  return DECK.find((c) => c.id === id);
}

/** What kind of text a passage is. Shapes which moves make sense: a poem is not falsified. */
export type Genre = "argument" | "law" | "story" | "poem";

export const SUITS_FOR: Record<Genre, Suit[]> = {
  argument: ["steelman", "falsify", "sowhat", "example", "define", "connect", "ask"],
  law: ["steelman", "sowhat", "example", "define", "connect", "ask"],
  story: ["sowhat", "example", "define", "connect", "ask"],
  poem: ["sowhat", "example", "define", "connect", "ask"],
};

export function suitName(s: Suit): string {
  return SUITS.find((x) => x.id === s)?.name ?? s;
}

/**
 * Draw the next card.
 * - Never the same suit as any of the last three draws.
 * - Prefer the suit drawn least often in the history.
 * - Within a suit, prefer a card not seen recently.
 * - With a genre, only the moves that suit it (no falsifying a poem).
 * `history` is the list of card ids drawn so far, oldest first.
 */
export function drawCard(
  history: string[],
  rng: () => number = Math.random,
  deck: Card[] = DECK,
  genre: Genre | null = null,
): Card {
  if (genre) deck = deck.filter((c) => SUITS_FOR[genre].includes(c.suit));
  const recent = history.slice(-3).map((id) => deck.find((c) => c.id === id)?.suit);
  const suits = Array.from(new Set(deck.map((c) => c.suit)));
  const counts = new Map<Suit, number>(suits.map((s) => [s, 0]));
  for (const id of history) {
    const s = deck.find((c) => c.id === id)?.suit;
    if (s) counts.set(s, (counts.get(s) ?? 0) + 1);
  }
  let allowed = suits.filter((s) => !recent.includes(s));
  if (!allowed.length) allowed = suits;
  const least = Math.min(...allowed.map((s) => counts.get(s) ?? 0));
  const candidates = allowed.filter((s) => (counts.get(s) ?? 0) === least);
  const suit = candidates[Math.floor(rng() * candidates.length) % candidates.length];
  const inSuit = deck.filter((c) => c.suit === suit);
  const seen = new Set(history.slice(-inSuit.length * suits.length));
  const fresh = inSuit.filter((c) => !seen.has(c.id));
  const pool = fresh.length ? fresh : inSuit;
  return pool[Math.floor(rng() * pool.length) % pool.length];
}
