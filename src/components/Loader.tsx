"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { afterLoader } from "@/components/afterLoader";

// The drawing is 640 by 300; the word stands on BASE. Each letter has its own place, so the
// dot knows exactly where to land.
const BASE = 196;
const R = 17;
const letters = [
  ["V", 78], ["a", 160], ["r", 224], ["k", 288], ["s", 361], ["h", 433], ["a", 511],
] as const;
const STOP = 574;
const TOTAL = 3.8; // seconds, including the opening

// Where the dot touches down and when, and how high it leaps to get there.
const hops: [time: number, x: number, y: number, leap: number][] = [
  [0, 30, -30, 0], // in from above
  [0.36, 78, 84, 0],
  ...letters.slice(1).map(([, x], i): [number, number, number, number] => [0.6 + i * 0.24, x, i === 2 || i === 4 ? 82 : 104, 56]),
  [2.3, 78, 84, 150], // one great leap back to the start
  [2.75, STOP, BASE - R, 170], // and another, to be the full stop
  [2.95, STOP, BASE - R, 46],
  [3.1, STOP, BASE - R, 14],
];

const at = (time: number) => `${((time / TOTAL) * 100).toFixed(2)}%`;
const UP = "cubic-bezier(0.33, 0.67, 0.67, 1)";
const DOWN = "cubic-bezier(0.33, 0, 0.67, 0.33)";

// Sideways runs at an even speed and height follows a thrown ball, which together draw arcs.
function flight() {
  const across: string[] = [];
  const height: string[] = [];
  const shape: string[] = [`0% { scale: 0.8 1.25; }`];
  hops.forEach(([time, x, y], i) => {
    const next = hops[i + 1];
    across.push(`${at(time)}${next ? "" : ", 100%"} { translate: ${x}px 0; }`);
    if (!next) {
      height.push(`${at(time)}, 100% { translate: 0 ${y}px; }`);
      return;
    }
    const [when, , landing, rise] = next;
    if (!rise) height.push(`${at(time)} { translate: 0 ${y}px; animation-timing-function: ${DOWN}; }`);
    else {
      const peak = Math.min(y, landing) - rise;
      height.push(`${at(time)} { translate: 0 ${y}px; animation-timing-function: ${UP}; }`);
      height.push(`${at((time + when) / 2)} { translate: 0 ${peak}px; animation-timing-function: ${DOWN}; }`);
    }
  });
  // Long in the air, flat on the ground.
  hops.slice(1).forEach(([time], i) => {
    const soft = i > 8 ? 0.5 : 1;
    shape.push(`${at(time - 0.07)} { scale: ${1 - 0.14 * soft} ${1 + 0.18 * soft}; }`);
    shape.push(`${at(time)} { scale: ${1 + 0.45 * soft} ${1 - 0.38 * soft}; }`);
    shape.push(`${at(time + 0.07)} { scale: ${1 - 0.12 * soft} ${1 + 0.16 * soft}; }`);
  });
  shape.push(`${at(3.2)}, 100% { scale: 1; }`);
  return `@keyframes dot-across { ${across.join(" ")} } @keyframes dot-height { ${height.join(" ")} } @keyframes dot-shape { ${shape.join(" ")} }`;
}

const keyframes = flight();

/* The opening: the yellow dot of "found." bounces the name into place, plays about, settles as
   its full stop and opens onto the site. It is all CSS, so it starts before the page is ready. */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // The page holds still underneath until the glass has opened.
  useEffect(() => {
    let live = true;
    lenis?.stop();
    afterLoader().then(() => {
      if (!live) return;
      root.current?.classList.add("done");
      lenis?.start();
    });
    return () => {
      live = false;
      lenis?.start();
    };
  }, [lenis]);

  // A tap jumps to the end.
  const skip = () => root.current?.getAnimations({ subtree: true }).forEach((animation) => animation.finish());

  return (
    <div className="loader" translate="no" ref={root} onClick={skip} aria-hidden="true">
      <style>{keyframes}</style>
      <svg viewBox="0 0 640 300">
        {letters.map(([letter, x], i) => (
          // The first letter gets a second bump when the dot comes back to it.
          <g key={i} className={i ? undefined : "loader-again"}>
            <text x={x} y={BASE} style={{ animationDelay: `${hops[i + 1][0]}s` }}>
              {letter}
            </text>
          </g>
        ))}
        {/* The dot, and two fainter copies a moment behind for a tail. */}
        {[2, 1, 0].map((lag) => (
          <g key={lag} className={lag ? "loader-across loader-tail" : "loader-across"} style={{ animationDelay: `${lag * 0.045}s`, opacity: 1 - lag * 0.34 }}>
            <g className="loader-height" style={{ animationDelay: `${lag * 0.045}s` }}>
              <circle className="loader-dot" r={R - lag * 4} style={{ animationDelay: `${lag * 0.045}s` }} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
