// Hovering the link swaps each letter for a fresh copy rising from below, in a shuffled order.
// The idea follows @cnippet-dev's "Random Letter Swap" (21st.dev), written in plain CSS.

export default function RandomLetterSwap({ label }: { label: string }) {
  const letters = Array.from(label);
  // A fixed shuffle: it looks random, and is the same on the server and in the browser.
  const order = letters
    .map((_, i) => i)
    .sort((a, b) => ((a * 7 + 3) % 11) - ((b * 7 + 3) % 11));

  return (
    <>
      <span className="sr-only">{label}</span>
      <span className="swap" aria-hidden="true">
        {letters.map((letter, i) => (
          <span key={i} data-letter={letter} style={{ transitionDelay: `${order.indexOf(i) * 35}ms` }}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
    </>
  );
}
