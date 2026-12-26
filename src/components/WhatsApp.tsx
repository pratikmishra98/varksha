"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/content";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3.5A12.3 12.3 0 0 0 5.5 22.2L3.8 28.4 10.2 26.7A12.3 12.3 0 1 0 16 3.5Z" />
      <path d="M11.8 10.4c.5-.6 1.400-.7 1.7 0l1.5 3.400-1.2 1.6c1.100 2.3 2.8 3.900 5.1 4.900l1.400-1.500 3.3 1.600c.3 1.900-1.500 3.3-3.3 3.200-5.400-.5-10.100-5.200-10.400-9.400-.1-1.500.800-2.900 1.900-3.800Z" />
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
