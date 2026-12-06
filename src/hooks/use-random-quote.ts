import { useEffect, useState } from "react";
import { allQuotes, nextQuoteIndex } from "@/lib/quotes";

/** Starts deterministically for SSR, then selects a nonrepeating quote after mount. */
export function useRandomQuote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(nextQuoteIndex());
  }, []);

  return allQuotes[index] ?? allQuotes[0];
}
