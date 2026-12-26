"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* The mosaic is dealt like a hand of cards, once: the tiles gather as a small stack in the
   middle, fan out to their places with a springy landing, and a shine crosses each one. */
export default function DealIn({ className, children }: { className: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(ul.children) as HTMLElement[];
    // On a narrow screen the tiles are one tall column, so each is dealt as it is reached.
    const narrow = window.matchMedia("(max-width: 900px)").matches;
    cards.forEach((card) => card.classList.add("undealt"));

    const deal = (card: HTMLElement, i: number, dx: number, dy: number, delay: number) => {
      const turn = ((i % 2) * 2 - 1) * (7 + (i % 3) * 3);
      card.classList.remove("undealt");
      card.style.zIndex = String(cards.length - i);
      const flight = card.animate(
        [
          { translate: `${dx}px ${dy}px`, rotate: `${turn}deg`, scale: 0.55, opacity: 0 },
          { translate: `${dx}px ${dy}px`, rotate: `${turn}deg`, scale: 0.6, opacity: 1, offset: 0.2 },
          { translate: "0px 0px", rotate: "0deg", scale: 1, opacity: 1 },
        ],
        { duration: 950, delay, easing: "cubic-bezier(0.3, 1.25, 0.4, 1)", fill: "backwards" },
      );
      flight.onfinish = () => {
        card.style.zIndex = "";
        card.classList.add("dealt");
      };
    };

    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          watcher.unobserve(entry.target);
          if (narrow) {
            const i = cards.indexOf(entry.target as HTMLElement);
            deal(entry.target as HTMLElement, i, ((i % 2) * 2 - 1) * 90, 40, 0);
            return;
          }
          const box = ul.getBoundingClientRect();
          cards.forEach((card, i) => {
            const own = card.getBoundingClientRect();
            const dx = box.left + box.width / 2 - (own.left + own.width / 2);
            const dy = box.top + box.height / 2 - (own.top + own.height / 2);
            deal(card, i, dx, dy, i * 110);
          });
        });
      },
      // Wait until a good part of what is animating is on screen.
      { threshold: narrow ? 0.25 : Math.min(0.6, (window.innerHeight * 0.6) / ul.offsetHeight) },
    );
    (narrow ? cards : [ul]).forEach((el) => watcher.observe(el));

    return () => {
      watcher.disconnect();
      cards.forEach((card) => card.classList.remove("undealt", "dealt"));
    };
  }, []);

  return (
    <ul className={className} ref={list}>
      {children}
    </ul>
  );
}
