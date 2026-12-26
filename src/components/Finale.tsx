"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import CopyEmail from "@/components/CopyEmail";
import { WhatsAppIcon } from "@/components/WhatsApp";
import { EMAIL, whatsappLink } from "@/lib/content";

const examples = [
  "a website for my café",
  "an online store for my label",
  "an app for my business",
  "to show up in AI answers",
];
const chips = [
  ["New website", "A new website for my business"],
  ["Online store", "An online store for my products"],
  ["An app", "An app for my business"],
  ["Get found", "Help getting found on search and AI"],
];

/* The last word of the page: the hero's promise again, and a box that writes the email, and WhatsApp. */
export default function Finale() {
  const section = useRef<HTMLElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [idea, setIdea] = useState("");
  const [hint, setHint] = useState(examples[0]);

  // The dot drops onto "found" the first time the section is seen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("arrived");
        watcher.disconnect();
      },
      { threshold: 0.35 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  // The box types out what people might ask for.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let letters = 0;
    let step = 1;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      letters += step;
      setHint(examples[word].slice(0, letters));
      let wait = step > 0 ? 75 : 32;
      if (letters >= examples[word].length) {
        step = -1;
        wait = 1600;
      } else if (letters <= 0) {
        step = 1;
        word = (word + 1) % examples.length;
        wait = 300;
      }
      timer = setTimeout(type, wait);
    };
    timer = setTimeout(type, 400);
    return () => clearTimeout(timer);
  }, []);

  // Opens the visitor's own mail app with the message ready; nothing is sent from the page.
  function send(event: FormEvent) {
    event.preventDefault();
    const body = `Hi Varksha,\n\nI need ${idea.trim() || "..."}\n\nRough timeline:\nBudget:\n`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("New project")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="finale" aria-labelledby="contact-heading" ref={section}>
      <div className="wrap finale-inner">
        <Image className="finale-mark" src="/logo-transparent.png" alt="" width={329} height={306} sizes="90px" />
        <h2 id="contact-heading">
          Let’s get you{" "}
          <span className="finale-found">
            found<i aria-hidden="true">.</i>
          </span>
        </h2>
        <p>Tell us what you want to build, with your rough timeline and budget.</p>

        <form className="ask" onSubmit={send}>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M21 9 a13 13 0 1 0 1 0 M31 31 L42 42" />
          </svg>
          <label htmlFor="idea" className="sr-only">
            What do you need?
          </label>
          <input id="idea" name="idea" ref={field} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder={`I need ${hint}`} autoComplete="off" />
          <button type="submit">
            Email us <span aria-hidden="true">→</span>
          </button>
        </form>

        <div className="ask-chips">
          {chips.map(([label, text]) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setIdea(text.charAt(0).toLowerCase() + text.slice(1));
                field.current?.focus();
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="finale-mail">
          <span>Or write to us</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail />
          <a className="wa-pill" href={whatsappLink("Hi Varksha, I'd like to talk about a project.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp us
          </a>
        </div>
        <p className="finale-legal" suppressHydrationWarning>
          © {new Date().getFullYear()} <span translate="no">Varksha</span>
        </p>
      </div>

      <svg className="finale-hand" viewBox="-60 -90 130 200" aria-hidden="true">
        <rect className="sleeve-yellow" x="-27" y="10" width="54" height="120" />
        <rect className="cuff" x="-34" y="0" width="68" height="28" rx="8" />
        <path className="glove" d="M-28 2 C-44 -14 -42 -40 -34 -46 C-28 -50 -22 -44 -22 -36 L-24 -62 C-24 -74 -8 -74 -8 -62 L-6 -40 L-4 -72 C-4 -84 13 -84 13 -72 L12 -40 L18 -64 C21 -75 36 -71 33 -60 L28 -34 C34 -44 46 -40 42 -30 L32 -4 C30 1 28 2 24 2 Z" />
        <path className="creases" d="M-8 -40 V-30 M10 -40 V-30 M-14 14 H14" />
      </svg>
    </section>
  );
}
