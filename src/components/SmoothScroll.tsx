"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Lenis eases mouse-wheel scrolling and stays off for people who ask for reduced motion.
export default function SmoothScroll() {
  return <ReactLenis root options={{ anchors: true, lerp: 0.1 }} />;
}
