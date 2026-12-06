// Quotes shown on the Articles page. To add a person, add a new entry with their name and quotes.
export const quotePeople: { author: string; quotes: string[] }[] = [
  {
    author: "Michelle Obama",
    quotes: [
      "Success isn't about how much money you make; it's about the difference you make in people's lives.",
      "There is no limit to what we, as women, can accomplish.",
    ],
  },
  {
    author: "Warren Buffett",
    quotes: [
      "The more you learn, the more you'll earn.",
      "Someone's sitting in the shade today because someone planted a tree a long time ago.",
    ],
  },
  {
    author: "Sheryl Sandberg",
    quotes: ["Done is better than perfect.", "What would you do if you weren't afraid?"],
  },
  {
    author: "Roger Federer",
    quotes: [
      "There is no way around hard work. Embrace it.",
      "I fear no one, but respect everyone.",
    ],
  },
  {
    author: "Oprah Winfrey",
    quotes: [
      "The biggest adventure you can take is to live the life of your dreams.",
      "Turn your wounds into wisdom.",
    ],
  },
  {
    author: "Emma Watson",
    quotes: [
      "If not me, who? If not now, when?",
      "Don't feel stupid if you don't like what everyone else pretends to love.",
    ],
  },
];

export const allQuotes = quotePeople.flatMap((p) =>
  p.quotes.map((quote) => ({ quote, author: p.author })),
);

let previousIndex = -1;
const LAST_INDEX_KEY = "last-quote-index";

// Remembers the quote across reloads so a fresh load never repeats the one just shown.
function readPreviousIndex(count: number): number {
  if (typeof sessionStorage === "undefined") return previousIndex;
  try {
    const value = sessionStorage.getItem(LAST_INDEX_KEY);
    if (value === null) return previousIndex;
    const stored = Number(value);
    return Number.isInteger(stored) && stored >= 0 && stored < count ? stored : previousIndex;
  } catch {
    return previousIndex;
  }
}

function rememberIndex(i: number) {
  previousIndex = i;
  try {
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(LAST_INDEX_KEY, String(i));
  } catch {
    // Private browsing can disable storage; in-memory rotation still works.
  }
}

// Picks the quote to show: one at random, never the same one twice in a row.
export function nextQuoteIndex(): number {
  const count = allQuotes.length;
  if (count === 0) return -1;
  if (count === 1) return 0;
  let i = Math.floor(Math.random() * count);
  if (i === readPreviousIndex(count)) i = (i + 1) % count;
  rememberIndex(i);
  return i;
}
