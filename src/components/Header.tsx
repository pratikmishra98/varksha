"use client";
import { useEffect, useState, type PointerEvent } from "react";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import RandomLetterSwap from "@/components/ui/random-letter-swap";

const links = [
  { href: "#work", label: "Work", hint: "Sites we have built", fill: "M13 17 C22 15 32 16 38 17 L37 24 C28 25 20 23 12 25 Z", line: "M9 11 C19 9 31 12 40 9 C42 18 39 29 41 38 C30 40 19 37 8 39 C10 30 7 20 9 11 M8 17 C19 18 29 15 41 17 M14 28 C18 27 21 29 25 28 M14 33 C17 34 19 32 21 33 M31 26 C36 25 37 32 32 33 C27 34 26 27 31 26" },
  { href: "#services", label: "Services", hint: "Web, apps and search", fill: "M15 17 C24 14 32 18 33 24 C34 32 26 35 19 33 C11 30 10 20 15 17 Z", line: "M29 7 C23 9 21 15 24 20 C19 26 13 31 9 36 C7 40 11 43 15 40 C19 35 23 29 28 25 C34 27 41 23 40 15 L34 20 L28 18 L27 13 L33 8 C32 7 30 7 29 7 M13 37 L14 36 M37 31 L42 34 M34 36 L36 42" },
  { href: "#process", label: "Process", hint: "From first talk to launch", fill: "M31 8 L41 12 L32 17 Z", line: "M9 38 C8 34 15 34 14 38 C13 42 8 41 9 38 M15 37 C26 38 34 34 29 28 C25 24 14 27 14 21 C15 15 25 17 31 13 M31 20 C32 15 30 11 31 6 C35 9 39 9 43 12 C39 14 35 17 31 17" },
  { href: "#faq", label: "FAQ", hint: "Before you start", fill: "M12 14 C22 8 37 12 38 21 C39 30 28 35 19 32 C10 30 6 19 12 14 Z", line: "M9 13 C18 5 40 8 41 21 C42 33 28 38 19 35 C16 38 12 41 8 41 C11 38 12 35 11 31 C5 26 4 18 9 13 M19 17 C20 12 30 13 29 18 C28 22 23 21 24 26 M24 30 L24.5 31" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Slides the highlight under whichever link the pointer is on.
  const follow = (event: PointerEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    link.parentElement?.style.setProperty("--x", `${link.offsetLeft}px`);
    link.parentElement?.style.setProperty("--w", `${link.offsetWidth}px`);
  };

  return (
    <header className="header">
      {/* Phones only: dims the page behind the open menu, and a tap on it closes the menu. */}
      {open && <div className="scrim" aria-hidden="true" onClick={close} />}
      <div className="wrap header-inner">
        <a href="#top" className="brand" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-transparent.png" alt="" width={329} height={306} />
          <span>Varksha</span>
        </a>

        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close} onPointerEnter={follow}>
              <span className="nav-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path className="doodle-fill" d={link.fill} />
                  <path className="doodle-line" d={link.line} />
                </svg>
              </span>
              <span className="nav-text">
                <RandomLetterSwap label={link.label} />
                <span className="nav-hint">{link.hint}</span>
              </span>
              <ChevronRight className="nav-go" size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-cta" onClick={close}>
          Start a project
          <span aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.5} />
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
