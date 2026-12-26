"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Marks the list once it is on screen, so the line is drawn and the steps arrive one time only. */
export default function Steps({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ol.classList.add("waiting");
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        ol.classList.replace("waiting", "run");
        watcher.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    watcher.observe(ol);
    return () => {
      watcher.disconnect();
      ol.classList.remove("waiting", "run");
    };
  }, []);

  return (
    <ol className="steps" ref={list}>
      {children}
    </ol>
  );
}
