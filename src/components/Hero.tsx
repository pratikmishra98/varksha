"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import ButtonWithIcon from "@/components/ui/button-with-icon";
import CodeFactory from "@/components/CodeFactory";
import SlopDoodles from "@/components/SlopDoodles";
import TowRope from "@/components/TowRope";
import { createJelly } from "@/components/jelly";
import { createPop } from "@/components/popSound";
import { playWordIntro } from "@/components/wordIntro";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

// "found." is a window onto the client work. Scrolling flies through the letter "u" into it.

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const between = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
// Browsers stop painting enormous letters, so the word only grows this far. A plain
// rectangle inside the stem of the "u" then opens the rest of the way.
const ZOOM = 10;
// How long the page has to be left alone before the hero finishes the move (long, so it never
// fights a scroll in progress), and where, as a share of the hero's scroll, "found." is fully
// open with the hand waiting in the middle.
const SETTLE_AFTER = 2000;
const OPEN = 0.45;
export default function Hero() {
  const track = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const word = useRef<SVGTextElement>(null);
  const ruler = useRef<SVGTextElement>(null);
  const glass = useRef<SVGGElement>(null);
  // True while the browser is holding the pops back, which offers a button to hear them.
  const [muted, setMuted] = useState(false);
  const replay = useRef<() => void>(() => {});
  const jelly = useRef<ReturnType<typeof createJelly> | null>(null);
  // The word's transform has two parts: where scrolling has flown to, and how stretched it is.
  const shape = useRef({ fly: "", stretch: 0 });
  const layout = useRef({ x: 0, y: 0, cx: 0, cy: 0, base: 0 });
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  // Every letter grows taller and slightly narrower by the same amount, standing on the baseline.
  const shapeWord = useCallback(() => {
    const { cx, base } = layout.current;
    const { fly, stretch } = shape.current;
    const transform = `${fly} translate(${cx} ${base}) scale(${1 - 0.05 * stretch} ${1 + 0.2 * stretch}) translate(${-cx} ${-base})`;
    word.current?.setAttribute("transform", transform);
    glass.current?.setAttribute("transform", transform);
  }, []);

  const draw = useCallback(
    (progress: number) => {
      const root = view.current;
      const text = word.current;
      if (!root || !text) return;
      // The timings below were set over 240svh of scrolling; the hero now has 190svh, and this
      // keeps the word opening at the same speed while the rope pull comes much sooner.
      const p = reduce ? 0 : progress * (190 / 240);
      const { x, y, cx, cy } = layout.current;
      const zoom = between(p, 0.02, 0.3);
      // Exponential growth reads as a steady flight. The target point drifts to the middle of the screen.
      const scale = Math.pow(ZOOM, zoom * zoom * (3 - 2 * zoom));
      const drift = clamp(zoom * 2);
      shape.current.fly = `translate(${x + (cx - x) * drift} ${y + (cy - y) * drift}) scale(${scale}) translate(${-x} ${-y})`;
      shapeWord();
      // The glass follows the word, and is gone before the letters get large.
      const shine = glass.current!;
      const clear = 1 - between(p, 0.02, 0.09);
      shine.style.display = clear > 0 ? "" : "none";
      shine.style.setProperty("--clear", String(clear));

      jelly.current?.set(reduce ? 0 : between(p, 0.015, 0.11));

      root.style.setProperty("--fly", String(between(p, 0, 0.17)));
      root.style.setProperty("--copy", String(1 - between(p, 0, 0.08)));
      root.style.setProperty("--sheet", String(1 - between(p, 0.16, 0.28)));
      root.dataset.stage = p > 0.33 ? "end" : p > 0.05 ? "flying" : "start";
    },
    [reduce, shapeWord],
  );

  useMotionValueEvent(scrollYProgress, "change", draw);

  // The hero never rests half-way. It has three resting places: the opening screen, "found."
  // fully open, and the work section. A scroll that stops between two of them glides to the
  // nearer one: past half-way goes on, short of it goes back. It applies however the page was scrolled, except after a click, so links are left alone.
  const lenis = useLenis();
  useEffect(() => {
    if (reduce) return;
    let gesture = true;
    let touching = false;
    let idle: ReturnType<typeof setTimeout>;

    const settle = () => {
      const hero = track.current;
      const work = document.getElementById("work");
      if (!gesture || touching || !hero || !work) return;
      const travel = hero.offsetHeight - window.innerHeight;
      const end = work.getBoundingClientRect().top + window.scrollY - 96;
      const stops = [0, hero.offsetTop + travel * OPEN, end];
      const y = window.scrollY;
      const next = stops.findIndex((stop) => stop > y + 4);
      if (next < 1 || Math.abs(y - stops[next - 1]) <= 4) return;
      const from = stops[next - 1];
      const done = (y - from) / (stops[next] - from);
      const target = done > 0.5 ? stops[next] : from;
      gesture = false;
      // A slow glide that eases away and eases in, longer the further it has to go.
      const duration = 1.2 + Math.min(1.2, (Math.abs(target - y) / window.innerHeight) * 2);
      if (lenis) lenis.scrollTo(target, { duration, easing: (t) => -(Math.cos(Math.PI * t) - 1) / 2 });
      else window.scrollTo({ top: target, behavior: "smooth" });
    };
    const wait = () => {
      clearTimeout(idle);
      idle = setTimeout(settle, SETTLE_AFTER);
    };
    const onScroll = () => {
      wait();
    };
    // Wheel, keys, and a press on the scrollbar all count as the visitor scrolling.
    const onWheel = () => {
      gesture = true;
      wait();
    };
    const onTouchStart = () => {
      touching = true;
      gesture = true;
      clearTimeout(idle);
    };
    const onTouchEnd = () => {
      touching = false;
      wait();
    };
    const onClick = () => {
      gesture = false;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onWheel);
    window.addEventListener("pointerdown", onWheel);
    window.addEventListener("click", onClick);
    // A reload part-way down the hero settles too.
    wait();
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onWheel);
      window.removeEventListener("pointerdown", onWheel);
      window.removeEventListener("click", onClick);
    };
  }, [lenis, reduce]);

  useEffect(() => {
    const root = view.current;
    const text = word.current;
    if (!root || !text) return;
    let cancelled = false;
    let stopIntro = () => {};
    const pop = createPop("/sounds/pop.mp3");
    const intro = () => {
      stopIntro();
      stopIntro = playWordIntro(text, ruler.current!, glass.current!, pop.play);
    };
    replay.current = () => {
      pop.unlock().then(() => {
        setMuted(false);
        intro();
      });
    };
    jelly.current = createJelly((stretch) => {
      shape.current.stretch = stretch;
      shapeWord();
    });

    // Put the SVG word exactly where the page layout left room for it.
    const place = () => {
      if (cancelled || !slot.current) return;
      const box = root.getBoundingClientRect();
      const room = slot.current.getBoundingClientRect();
      const size = Math.min(box.width * 0.28, room.height * 1.2);
      const centre = room.top - box.top + room.height / 2;
      const baseline = centre + size * 0.34;
      text.removeAttribute("transform");
      text.style.fontSize = `${size}px`;
      text.setAttribute("x", String(box.width / 2));
      text.setAttribute("y", String(baseline));
      for (const pane of glass.current!.querySelectorAll<SVGTextElement>(".pane")) {
        pane.setAttribute("x", String(box.width / 2));
        pane.setAttribute("y", String(baseline));
        pane.style.fontSize = text.style.fontSize;
      }
      glass.current!.removeAttribute("transform");
      // Letters inside a mask cannot be measured, so an unseen twin is measured instead.
      const twin = ruler.current!;
      for (const name of ["x", "y"]) twin.setAttribute(name, text.getAttribute(name)!);
      twin.style.fontSize = text.style.fontSize;
      const u = twin.getExtentOfChar(2);
      layout.current = { x: u.x + u.width * 0.22, y: baseline - size * 0.25, cx: box.width / 2, cy: box.height / 2, base: baseline };
      setReady(true);
      draw(scrollYProgress.get());
    };

    document.fonts.ready.then(() => {
      place();
      if (cancelled) return;
      intro();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still && window.scrollY <= 4) setMuted(!pop.audible());
    });
    const resize = new ResizeObserver(place);
    resize.observe(root);
    return () => {
      cancelled = true;
      stopIntro();
      pop.close();
      jelly.current?.stop();
      resize.disconnect();
    };
  }, [draw, scrollYProgress, shapeWord]);

  return (
    <section className="hero" aria-labelledby="hero-heading" ref={track}>
      <div className={ready ? "hero-view ready" : "hero-view"} ref={view} data-stage="start">

        {/* Before the blue cover, so at first they are seen only through the letters. */}
        <SlopDoodles />

        <svg className="sheet" aria-hidden="true">
          <mask id="cut">
            <rect width="100%" height="100%" fill="white" />
            <text ref={word} fill="black" textAnchor="middle">
              {/* One tspan a letter, so the loading animation can reveal them one by one. */}
              {Array.from("found.", (letter) => (
                <tspan key={letter} fillOpacity="0">
                  {letter}
                </tspan>
              ))}
            </text>
          </mask>
          <rect className="cover" width="100%" height="100%" mask="url(#cut)" />
          {/* Liquid glass: a bright bevelled rim, a soft shadow and a sheen over the letters. */}
          <defs>
            <filter id="liquid" x="-40%" y="-20%" width="180%" height="150%" colorInterpolationFilters="sRGB">
              <feOffset in="SourceAlpha" dx="5" dy="7" result="down" />
              <feGaussianBlur in="down" stdDeviation="3" result="downSoft" />
              <feComposite in="SourceAlpha" in2="downSoft" operator="out" result="topRim" />
              <feFlood floodColor="#ffffff" floodOpacity="0.65" />
              <feComposite in2="topRim" operator="in" result="topLight" />
              <feOffset in="SourceAlpha" dx="-4" dy="-6" result="up" />
              <feGaussianBlur in="up" stdDeviation="4" result="upSoft" />
              <feComposite in="SourceAlpha" in2="upSoft" operator="out" result="lowRim" />
              <feFlood floodColor="#ffffff" floodOpacity="0.4" />
              <feComposite in2="lowRim" operator="in" result="lowLight" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1.5" result="inner" />
              <feComposite in="SourceAlpha" in2="inner" operator="out" result="edge" />
              <feFlood floodColor="#ffffff" floodOpacity="0.55" />
              <feComposite in2="edge" operator="in" result="outline" />
              <feOffset in="SourceAlpha" dy="14" result="drop" />
              <feGaussianBlur in="drop" stdDeviation="12" result="dropSoft" />
              <feComposite in="dropSoft" in2="SourceAlpha" operator="out" result="cast" />
              <feFlood floodColor="#070d55" floodOpacity="0.3" />
              <feComposite in2="cast" operator="in" result="shadow" />
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="lowLight" />
                <feMergeNode in="topLight" />
                <feMergeNode in="outline" />
              </feMerge>
            </filter>
            <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
              <stop offset="0.42" stopColor="#fff" stopOpacity="0.05" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#bcd4ff" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <g className="glass" ref={glass}>
            <g style={{ opacity: "var(--clear, 1)" }}>
              <text className="pane" textAnchor="middle" fill="url(#sheen)">
                {Array.from("found.", (letter) => (
                  <tspan key={letter} fillOpacity="0">
                    {letter}
                  </tspan>
                ))}
              </text>
              <text className="pane" textAnchor="middle" fill="#000" filter="url(#liquid)">
                {Array.from("found.", (letter) => (
                  <tspan key={letter} fillOpacity="0">
                    {letter}
                  </tspan>
                ))}
              </text>
            </g>
          </g>
          <text ref={ruler} textAnchor="middle" visibility="hidden">
            found.
          </text>
        </svg>

        {muted && (
          <button type="button" className="sound" onClick={() => replay.current()}>
            <Volume2 size={16} aria-hidden="true" />
            Play with sound
          </button>
        )}
        <div className="hero-copy">
          <h1 id="hero-heading">
            <span className="lead">We build websites that get</span>{" "}
            <span className="slot" ref={slot}>
              found.
            </span>
          </h1>
          <div className="hero-foot">
            <p>Websites and apps, tuned for search and AI answers.</p>
            <ButtonWithIcon href="#contact">Start a project</ButtonWithIcon>
            <CodeFactory />
          </div>
        </div>
      </div>
      <TowRope />
    </section>
  );
}
