"use client";
import { useState } from "react";
import { EMAIL } from "@/lib/content";

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel("Copied");
    } catch {
      setLabel("Couldn't copy, select it above");
    }
    setTimeout(() => setLabel("Copy email address"), 2500);
  }

  return (
    <button type="button" className="button button-ghost" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
