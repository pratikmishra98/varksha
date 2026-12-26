import { Gochi_Hand } from "next/font/google";

const hand = Gochi_Hand({ subsets: ["latin"], weight: "400" });

/* The answer to the AI slop above: what a finished site has, in the same marker. */
const drawings = {
  secured: (
    <>
      <path d="M40 48 V34 C40 8 80 8 80 34 V48" />
      <path className="accent" d="M26 48 C50 45 76 45 95 48 C98 64 98 82 94 96 C72 100 48 100 27 96 C23 80 23 64 26 48Z" />
      <path d="M60 64 a6 6 0 1 0 1 0 M60 76 V86" />
    </>
  ),
  "found on search": (
    <>
      <circle className="accent" cx="52" cy="48" r="32" />
      <path d="M76 72 L102 98 M38 46 C40 36 46 32 54 32" />
    </>
  ),
  tested: (
    <>
      <path className="accent" d="M60 12 C86 10 104 30 102 56 C104 82 84 100 58 98 C34 100 16 80 18 54 C16 30 36 10 60 12Z" />
      <path d="M40 56 L54 70 L82 40" />
    </>
  ),
};

type Name = keyof typeof drawings;
const sets: Name[][] = [["found on search", "secured"], ["secured", "tested"], ["tested", "found on search"]];

export default function CardDoodles({ index }: { index: number }) {
  return (
    <span className={`card-doodles ${hand.className}`} aria-hidden="true">
      {sets[index % sets.length].map((name, i) => (
        <span key={name} className={i ? "card-doodle right" : "card-doodle left"}>
          <svg viewBox="0 0 120 108">{drawings[name]}</svg>
          {name}
        </span>
      ))}
    </span>
  );
}
