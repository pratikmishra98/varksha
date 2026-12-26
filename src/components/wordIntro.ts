/* The loading animation: the full stop of "found." drops in and hops along the word, and each
   glass letter springs up where it lands. The dot is glass too, and comes to rest after the "d". */

const DROP = 320;
const HOP = 260;
const SETTLE = 620;
const MELT = 450;
const SVG = "http://www.w3.org/2000/svg";

// A stiff spring from `from` to 1: a quick overshoot that dies down fast. `ms` is time since release.
const spring = (ms: number, from: number) => 1 - (1 - from) * Math.exp(-ms / 95) * Math.cos(ms / 42);

export function playWordIntro(word: SVGTextElement, ruler: SVGTextElement, glass: SVGGElement, onLand: (i: number) => void) {
  const letters = Array.from(word.querySelectorAll("tspan"));
  const panes = Array.from(glass.querySelectorAll<SVGTextElement>(".pane"));
  // Stand-ins: a hole in the blue for each letter, and its glass on a layer of its own.
  let holes: SVGTextElement[] = [];
  let layers: SVGSVGElement[] = [];
  let dot: SVGSVGElement | undefined;
  let melting: ReturnType<typeof setTimeout>;

  const clear = () => {
    [...holes, ...layers, ...(dot ? [dot] : [])].forEach((el) => el.remove());
    holes = [];
    layers = [];
    dot = undefined;
  };
  const showAll = () => {
    clear();
    glass.classList.remove("waiting");
    [...letters, ...glass.querySelectorAll("tspan")].forEach((letter) => (letter.style.fillOpacity = "1"));
  };

  // No animation for anyone who asked for less motion, or who has already scrolled on.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 4) {
    showAll();
    return () => {};
  }

  // Start from nothing, also when this is a replay.
  [...letters, ...glass.querySelectorAll("tspan")].forEach((letter) => {
    letter.style.transition = "";
    letter.style.fillOpacity = "0";
  });

  const size = parseFloat(word.style.fontSize);
  const baseline = Number(word.getAttribute("y"));
  const r = size * 0.11;
  const last = letters.length - 1;
  const boxes = letters.map((_, i) => ruler.getExtentOfChar(i));
  // Where the ball touches down: on top of each letter, then on the baseline as the full stop.
  const spots = boxes.map((box, i) => {
    const top = i === 0 || i === 4 ? 0.76 : i === last ? 0 : 0.56;
    return { x: box.x + box.width / 2, y: baseline - size * top - r };
  });
  const from = { x: spots[0].x - size * 0.25, y: spots[0].y - size * 0.7 };
  const landing = (i: number) => DROP + HOP * i;

  const letter = (parent: Element, source: Element, i: number) => {
    const el = source.cloneNode(false) as SVGTextElement;
    el.textContent = letters[i].textContent;
    el.removeAttribute("class");
    el.setAttribute("x", String(ruler.getStartPositionOfChar(i).x));
    el.setAttribute("y", String(baseline));
    el.setAttribute("text-anchor", "start");
    el.style.fontSize = word.style.fontSize;
    parent.appendChild(el);
    return el;
  };

  // The real glass stays away until the end: redrawing it on every frame is what made this stutter.
  glass.classList.add("waiting");
  const sheet = word.ownerSVGElement!;
  const view = sheet.parentNode!;
  // A layer covering one piece of glass, positioned in the same coordinates as the word.
  const sheetLayer = (x: number, y: number, width: number, height: number) => {
    const layer = document.createElementNS(SVG, "svg");
    // "sheet" gives the copies the same font as the word.
    layer.setAttribute("class", "sheet glass-letter");
    layer.setAttribute("aria-hidden", "true");
    layer.setAttribute("viewBox", `${x} ${y} ${width} ${height}`);
    Object.assign(layer.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px`, visibility: "hidden" });
    view.insertBefore(layer, view.querySelector(".hero-copy"));
    return layer;
  };

  layers = boxes.map((box, i) => {
    const pad = size * 0.3;
    const layer = sheetLayer(box.x - pad, box.y - pad, box.width + pad * 2, box.height + pad * 2);
    layer.style.transformOrigin = `${spots[i].x - box.x + pad}px ${baseline - box.y + pad}px`;
    panes.forEach((pane) => letter(layer, pane, i));
    return layer;
  });

  // The dot, in the same glass as the letters. It starts centred on (0, 0) and is moved from there.
  const edge = r * 2.5;
  dot = sheetLayer(-edge, -edge, edge * 2, edge * 2);
  dot.style.transformOrigin = `${edge}px ${edge}px`;
  panes.forEach((pane) => {
    const circle = document.createElementNS(SVG, "circle");
    circle.setAttribute("r", String(r));
    for (const name of ["fill", "stroke", "stroke-width"]) {
      const value = pane.getAttribute(name);
      if (value) circle.setAttribute(name, value);
    }
    dot!.appendChild(circle);
  });
  holes = letters.slice(0, last).map((_, i) => {
    const hole = letter(word.parentNode as Element, word, i);
    hole.removeAttribute("transform");
    hole.setAttribute("fill", "black");
    hole.style.visibility = "hidden";
    return hole;
  });

  let frame = 0;
  let start = 0;
  let landed = 0;
  const step = (now: number) => {
    start ||= now;
    const time = now - start;
    if (window.scrollY > 4) {
      showAll();
      return;
    }
    while (landed <= last && time >= landing(landed)) onLand(landed++);
    if (time >= landing(last) + SETTLE) {
      // The dot gives way to the glass full stop, then the real glass takes over.
      letters[last].style.transition = `fill-opacity ${MELT}ms ease`;
      letters[last].style.fillOpacity = "1";
      layers[last].style.visibility = "visible";
      layers[last].animate([{ opacity: 0 }, { opacity: 1 }], { duration: MELT, fill: "both" });
      dot!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MELT, fill: "both" });
      melting = setTimeout(showAll, MELT + 30);
      return;
    }

    holes.forEach((hole, i) => {
      const since = time - landing(i);
      // Once a letter's spring has died down it is left alone.
      if (since < 0 || hole.dataset.still) return;
      // Squat and wide on impact, then up past full height and back.
      const done = since > 480;
      if (done) hole.dataset.still = "1";
      const sy = done ? 1 : spring(since, 0.35);
      const sx = 1 - (sy - 1) * 0.4;
      const x = spots[i].x;
      hole.style.visibility = "visible";
      hole.setAttribute("transform", `translate(${x} ${baseline}) scale(${sx} ${sy}) translate(${-x} ${-baseline})`);
      layers[i].style.visibility = "visible";
      layers[i].style.transform = `scale(${sx}, ${sy})`;
    });

    let x = spots[last].x;
    let y = spots[last].y;
    let squash = 0;
    let stretch = 0;
    if (time < DROP) {
      const t = time / DROP;
      x = from.x + (spots[0].x - from.x) * t;
      y = from.y + (spots[0].y - from.y) * t * t;
      stretch = t;
    } else if (time < landing(last)) {
      const hop = Math.floor((time - DROP) / HOP);
      const t = ((time - DROP) % HOP) / HOP;
      const a = spots[hop];
      const b = spots[hop + 1];
      x = a.x + (b.x - a.x) * t;
      y = a.y + (b.y - a.y) * t - size * 0.42 * 4 * t * (1 - t);
      // Round at the top of the arc, long on the way, flat on contact.
      stretch = Math.abs(1 - 2 * t);
      squash = Math.max(0, 1 - Math.min(t, 1 - t) / 0.14);
    } else {
      // Two shrinking rebounds before it comes to rest.
      const since = time - landing(last);
      const [begin, length, height] = since < 300 ? [0, 300, 0.3] : [300, 200, 0.1];
      const t = Math.min(1, (since - begin) / length);
      y -= size * height * 4 * t * (1 - t);
      squash = t < 1 ? Math.max(0, 1 - Math.min(t, 1 - t) / 0.14) * (height / 0.3) : 0;
      stretch = Math.abs(1 - 2 * t) * (height / 0.3) * (t < 1 ? 1 : 0);
    }

    const tall = 1 + 0.18 * stretch * (1 - squash) - 0.4 * squash;
    // Squashing shrinks it towards its base, so the bottom stays where it touches.
    dot!.style.visibility = "visible";
    dot!.style.transform = `translate(${x}px, ${y + r - r * tall}px) scale(${1 / Math.sqrt(tall)}, ${tall})`;
    frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(melting);
    clear();
    glass.classList.remove("waiting");
  };
}
