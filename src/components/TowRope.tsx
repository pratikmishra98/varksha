"use client";

import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/* A gloved hand that hauls the work section up by a rope. The section itself moves with the
   scroll; this draws the rope to its top edge on every frame, so the two stay tied together. */
export default function TowRope() {
  const layer = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = layer.current;
    if (!svg) return;
    const ropes = svg.querySelectorAll<SVGPathElement>(".rope path");
    const twist = svg.querySelector<SVGPathElement>(".rope-twist")!;
    const hand = svg.querySelector<SVGGElement>(".hand")!;
    const knot = svg.querySelector<SVGGElement>(".knot")!;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const hero = svg.closest<HTMLElement>(".hero");
      const work = document.getElementById("work");
      if (!hero || !work) return;
      const progress = -hero.getBoundingClientRect().top / (hero.offsetHeight - window.innerHeight);
      // The glove is already there when the yellow appears, and climbs as you scroll.
      const show = clamp((progress - 0.25) / 0.09);
      // 56px is how far the section's rounded sheet reaches above the section itself.
      const end = work.getBoundingClientRect().top - 56;
      const x = window.innerWidth / 2;
      // One tug for every 220px scrolled: the hand dips, then heaves up.
      const tug = Math.sin(((window.scrollY % 220) / 220) * Math.PI);
      const climb = clamp((progress - 0.49) / 0.51);
      const grip = Math.min(window.innerHeight * (0.5 - 0.3 * climb) + tug * 30, end - 110);
      const sway = (1 - tug) * 14 * clamp((end - grip) / 400);

      svg.style.visibility = show > 0 && end > 40 ? "visible" : "hidden";
      svg.style.opacity = String(show);
      if (svg.style.visibility === "hidden") return;
      const line = `M ${x} ${grip} Q ${x + sway} ${(grip + end) / 2} ${x} ${end}`;
      ropes.forEach((rope) => rope.setAttribute("d", line));
      // The twist runs upward as the rope is taken in.
      twist.style.strokeDashoffset = `${window.scrollY * 0.6}`;
      hand.setAttribute("transform", `translate(${x} ${grip}) scale(${window.innerWidth < 900 ? 1 : 1.3})`);
      knot.setAttribute("transform", `translate(${x} ${end})`);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <svg className="tow" ref={layer} aria-hidden="true">
      <g className="rope">
        <path className="rope-edge" />
        <path className="rope-core" />
        <path className="rope-twist" />
      </g>
      <g className="knot">
        <circle r="17" cy="6" />
        <circle r="9" cy="-12" />
      </g>
      <g className="hand">
        <rect className="sleeve" x="-27" y="-1400" width="54" height="1340" />
        <rect className="cuff" x="-34" y="-72" width="68" height="28" rx="8" />
        <path className="glove" d="M-30 -46 H30 C40 -30 40 4 28 18 C18 30 -20 30 -30 16 C-40 2 -40 -28 -30 -46 Z" />
        <path className="glove" d="M26 -32 C48 -30 52 -4 34 6 C24 11 14 4 18 -4 C22 -11 34 -8 32 -18 C31 -23 26 -23 22 -22 Z" />
        <path className="creases" d="M-34 -14 H6 M-35 0 H6 M-31 13 H4 M-10 -46 V-32 M8 -46 V-32" />
      </g>
    </svg>
  );
}
