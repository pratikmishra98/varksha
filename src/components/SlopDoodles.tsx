"use client";

import { Gochi_Hand } from "next/font/google";
import { useEffect, useRef } from "react";
import { startSlopPhysics } from "./slopPhysics";

const hand = Gochi_Hand({ subsets: ["latin"], weight: "400" });

/* The tell-tale signs of a site churned out by AI, drawn in marker. The rising work section
   scoops them into a heap and throws them out. */
export default function SlopDoodles() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => (layer.current ? startSlopPhysics(layer.current) : undefined), []);

  return (
    <div className={`doodles ${hand.className}`} ref={layer} aria-hidden="true">
      <div className="slop lock">
        <svg viewBox="0 0 220 210">
          {/* A padlock hanging open. */}
          <path d="M70 84 C66 30 84 12 110 12 C136 12 150 30 150 50" />
          <path className="slop-alert" d="M52 86 C92 82 134 82 170 86 C176 110 176 138 168 160 C132 166 90 166 54 160 C46 136 46 108 52 86Z" />
          <path d="M111 114 a9 9 0 1 0 1 0 M111 132 V146" />
          <text x="110" y="198" textAnchor="middle">no security patches</text>
        </svg>
      </div>

      <div className="slop key">
        <svg viewBox="0 0 240 150">
          <path className="slop-fill" d="M48 30 C76 28 92 48 90 66 C88 90 66 100 46 96 C22 92 12 72 16 56 C20 40 32 31 48 30Z" />
          <path d="M48 54 a10 10 0 1 0 1 0 M90 62 L214 60 L224 72 L212 84 L198 72 L184 84 L172 68 L92 76" />
          <text x="120" y="136" textAnchor="middle">API key left in the code</text>
        </svg>
      </div>

      <div className="slop bug">
        <svg viewBox="0 0 200 190">
          <path className="slop-fill" d="M100 48 C134 48 146 78 142 106 C138 136 120 150 100 150 C80 150 62 136 58 106 C54 78 66 48 100 48Z" />
          <path d="M82 52 C82 30 118 30 118 52 M100 72 V148 M62 80 L34 64 M58 108 H24 M66 132 L40 152 M138 80 L166 64 M142 108 H176 M134 132 L160 152 M88 34 L74 14 M112 34 L126 14" />
          <text x="100" y="184" textAnchor="middle">shipped untested</text>
        </svg>
      </div>

      <div className="slop crash">
        <svg viewBox="0 0 240 190">
          {/* An app that has fallen over. */}
          <path className="slop-skin" d="M14 14 C80 8 160 8 226 12 C230 56 230 100 224 146 C156 150 84 150 16 146 C10 102 10 58 14 14Z" />
          <path d="M14 40 C84 36 160 36 226 38 M28 27 h2 M40 27 h2 M52 27 h2 M84 74 l16 16 M100 74 l-16 16 M140 74 l16 16 M156 74 l-16 16 M88 124 C104 104 138 104 152 124" />
          <text x="120" y="182" textAnchor="middle">crashed on launch</text>
        </svg>
      </div>

      {/* Extras for wide screens, where there is room for them. */}
      <div className="slop wide database">
        <svg viewBox="0 0 220 200">
          <path className="slop-fill" d="M62 36 C62 10 158 10 158 36 V132 C158 158 62 158 62 132 Z" />
          <path d="M62 36 C62 60 158 60 158 36 M62 70 C62 94 158 94 158 70 M62 102 C62 126 158 126 158 102" />
          <text x="110" y="188" textAnchor="middle">database left public</text>
        </svg>
      </div>

      <div className="slop wide password">
        <svg viewBox="0 0 220 130">
          <path className="slop-skin" d="M16 20 C76 14 146 14 206 18 C214 34 214 62 204 78 C140 84 78 84 18 80 C8 64 8 36 16 20Z" />
          <text x="110" y="60" textAnchor="middle">admin / 1234</text>
          <text x="110" y="116" textAnchor="middle">default password</text>
        </svg>
      </div>

      <div className="slop wide links">
        <svg viewBox="0 0 220 140">
          <path d="M92 32 H54 C24 32 24 78 54 78 H92 M128 32 H166 C196 32 196 78 166 78 H128" />
          <path d="M106 22 L100 6 M114 22 L122 6 M106 88 L100 104 M114 88 L122 104" />
          <text x="110" y="132" textAnchor="middle">broken links</text>
        </svg>
      </div>

      <div className="slop wide backup">
        <svg viewBox="0 0 220 180">
          <path className="slop-alert" d="M110 16 C130 44 172 108 182 130 C150 138 72 138 38 130 C50 106 90 44 110 16Z" />
          <path d="M110 56 V96 M110 112 v2" />
          <text x="110" y="168" textAnchor="middle">no backups</text>
        </svg>
      </div>

      <span className="slop slop-label">AI slop</span>
    </div>
  );
}
