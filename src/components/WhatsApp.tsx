"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/content";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {/* A speech bubble with its tail, and a solid handset inside. */}
      <path d="M3.2 20.8 4.6 16A9 9 0 1 1 8 19.4Z" />
      <path className="handset" d="M9.2 7.4c.4-.1.800 0 1 .4l.9 2.100c.1.300.1.500-.1.700l-.6.800c.800 1.500 2 2.600 3.500 3.300l.7-.9c.2-.2.4-.3.7-.2l2 1c.3.100.400.400.3.800-.3 1.100-1.400 1.800-2.500 1.700-3.800-.5-7.100-3.800-7.500-7.400 0-1 .6-1.900 1.600-2.300Z" />
    </svg>
  );
}

/* The floating button. It waits until the opening screen is past, and steps aside at the
   contact section, which has its own. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [document.querySelector(".hero"), document.getElementById("contact")];
    const inView = new Set<Element>();
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setShow(inView.size === 0);
    });
    targets.forEach((target) => target && watcher.observe(target));
    return () => watcher.disconnect();
  }, []);

  return (
    <a
      className={show ? "wa-float show" : "wa-float"}
      href={whatsappLink("Hi Varksha, I'd like to talk about a project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
