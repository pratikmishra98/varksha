// An outline that sketches itself as the page loads: code, then a secured check, then a live site.
// Each stroke starts after `at` seconds. Decorative.
const Line = ({ d, at, className }: { d: string; at: number; className?: string }) => (
  <path
    className={className}
    d={d}
    pathLength={1}
    // The gradient is referenced here: a url(#...) in the stylesheet would look for it in the CSS file.
    style={{ animationDelay: `${at}s`, stroke: className ? undefined : "url(#shine)" }}
  />
);

const SHIELD = "M230 18 L260 29 V54 C260 74 247 87 230 95 C213 87 200 74 200 54 V29 Z";

export default function CodeFactory() {
  return (
    <svg className="pipeline" viewBox="0 0 460 128" aria-hidden="true">
      <defs>
        <linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="90" y2="50">
          <stop offset="0" stopColor="#b7c0ff" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b7c0ff" />
          <animateTransform attributeName="gradientTransform" type="translate" values="-160 0; 540 0; 540 0" keyTimes="0; 0.6; 1" dur="2.4s" repeatCount="indefinite" />
        </linearGradient>
        <linearGradient id="tail" x1="0" x2="1">
          <stop offset="0" stopColor="#ffd45c" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd45c" />
        </linearGradient>
      </defs>
      <Line at={0.18} d="M14 8 H106 Q116 8 116 18 V86 Q116 96 106 96 H14 Q4 96 4 86 V18 Q4 8 14 8 Z" />
      <Line at={0.41} d="M4 28 H116" />
      <Line at={0.5} d="M45 48 L31 62 L45 76" />
      <Line at={0.56} d="M67 44 L53 80" />
      <Line at={0.63} d="M75 48 L89 62 L75 76" />

      <Line at={0.72} d="M124 52 H188" />

      <Line at={0.85} d="M230 18 L260 29 V54 C260 74 247 87 230 95 C213 87 200 74 200 54 V29 Z" />
      <Line at={1.12} className="accent" d="M217 55 L227 65 L245 44" />

      <Line at={1.22} d="M272 52 H336" />

      <Line at={1.35} d="M354 8 H446 Q456 8 456 18 V86 Q456 96 446 96 H354 Q344 96 344 86 V18 Q344 8 354 8 Z" />
      <Line at={1.57} d="M344 28 H456" />
      <Line at={1.67} className="accent" d="M358 40 H442 V58 H358 Z" />
      <Line at={1.75} d="M358 68 H394 V84 H358 Z" />
      <Line at={1.8} d="M406 68 H442 V84 H406 Z" />

      {/* Once drawn, a comet keeps shooting from code, through the scan, to launch. */}
      {[
        { leg: "first", from: 118 },
        { leg: "second", from: 266 },
      ].map(({ leg, from }) => (
        <g key={leg} clipPath={`url(#leg-${leg})`}>
          <clipPath id={`leg-${leg}`}>
            <rect x={from} y="30" width="76" height="44" />
          </clipPath>
          <g className={`comet ${leg}`}>
            <path d={`M${from} 52 L${from - 58} 52 L${from} 47 Z`} fill="url(#tail)" />
            <path d={`M${from} 52 L${from - 58} 52 L${from} 57 Z`} fill="url(#tail)" />
            <circle cx={from} cy="52" r="5" />
          </g>
        </g>
      ))}
      {/* While the dot is inside, a white shimmer crosses the shield outline, top left to bottom right. */}
      <clipPath id="shield-wipe">
        <path className="wipe" d="M196 8 H218 L154 112 H132 Z" />
      </clipPath>
      <g className="shimmer">
        <g clipPath="url(#shield-wipe)">
          <path className="lit" d={SHIELD} />
        </g>
      </g>
      <path className="sparks" d="M462 6 L472 -4 M466 30 H478 M440 0 V-12" />
      {[
        [126, 6],
        [334, 100],
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className="twinkle" d="M0 -9 Q1.5 -1.5 9 0 Q1.5 1.5 0 9 Q-1.5 1.5 -9 0 Q-1.5 -1.5 0 -9 Z" style={{ animationDelay: `${2.1 + i * 1.1}s` }} />
        </g>
      ))}

      <text x="60" y="120" style={{ animationDelay: "0.68s" }}>
        Code
      </text>
      <text x="230" y="120" style={{ animationDelay: "1.22s" }}>
        Test and secure
      </text>
      <text x="400" y="120" style={{ animationDelay: "1.84s" }}>
        Launch
      </text>
    </svg>
  );
}
