/* A very small physics world for the AI-slop drawings. The top of the work section is a floor that
   rises with the scroll: it scoops the drawings up, they knock into each other and pile on it, and
   near the top of the screen the whole heap is thrown out. Scrolling back brings them home. */
import { createPop } from "./popSound";

type Body = {
  el: HTMLElement;
  x: number; // offset from where the drawing was laid out
  y: number;
  vx: number;
  vy: number;
  spin: number;
  turn: number;
  loose: boolean;
  thrown: boolean;
  touching: boolean; // resting on the floor since the last frame
};

const GRAVITY = 0.9;
const BOUNCE = 0.35;

export function startSlopPhysics(root: HTMLElement) {
  const bodies: Body[] = [...root.querySelectorAll<HTMLElement>(".slop")].map((el) => ({
    el, x: 0, y: 0, vx: 0, vy: 0, spin: 0, turn: 0, loose: false, thrown: false, touching: false,
  }));
  const tap = createPop("/sounds/tap.mp3");
  let tapped = 0; // when the last tap played, so a heap landing does not become a rattle
  const home = (b: Body) => ({
    x: b.el.offsetLeft + b.el.offsetWidth / 2,
    y: b.el.offsetTop + b.el.offsetHeight / 2,
    r: (b.el.offsetWidth + b.el.offsetHeight) * 0.21,
  });
  let lastFloor = Infinity;
  let frame = 0;
  let stirred = performance.now(); // the last scroll or resize

  // Measuring and moving every frame costs phones dearly, so it runs only around a scroll.
  const step = () => {
    frame = performance.now() - stirred < 2500 ? requestAnimationFrame(step) : 0;
    const work = document.getElementById("work");
    const hero = root.closest<HTMLElement>(".hero");
    if (!work || !hero || hero.getBoundingClientRect().bottom < 0) return;

    const width = root.clientWidth;
    const height = root.clientHeight;
    const floor = work.getBoundingClientRect().top - 56;
    const lift = Math.max(-40, Math.min(0, floor - lastFloor)); // how fast the floor is rising
    lastFloor = floor;
    const throwing = floor < height * 0.34;
    const spots = bodies.map(home);
    // The ones that wait behind the word. Wide-screen extras stay where they were laid out.
    const shown = bodies.filter((b) => b.el.offsetWidth > 0 && !b.el.classList.contains("wide"));

    bodies.forEach((b, i) => {
      const spot = spots[i];
      if (!spot.r) return;
      if (!b.loose && floor < spot.y + spot.r) b.loose = true;
      if (b.loose && throwing && !b.thrown) {
        b.thrown = true;
        b.vy = -26 - (i % 3) * 5;
        b.vx = (spot.x + b.x - width / 2) * 0.012 + ((i % 2) * 2 - 1) * 3;
        b.turn = ((i % 2) * 2 - 1) * 9;
      }
      // Scrolled back down: let go, and drift home.
      if (b.loose && floor > height * 0.9) b.loose = false;
      if (b.thrown && floor > height * 0.45) b.thrown = b.loose = false;

      if (b.thrown) {
        b.vy -= 0.6;
      } else if (b.loose) {
        b.vy += GRAVITY;
        b.vx += (width / 2 - (spot.x + b.x)) * 0.0009; // gather towards the middle
        b.vx *= 0.97;
      } else {
        b.vx = (b.vx - b.x * 0.02) * 0.86;
        b.vy = (b.vy - b.y * 0.02) * 0.86;
        b.turn = (b.turn - b.spin * 0.02) * 0.86;
      }

      b.x += b.vx;
      b.y += b.vy;
      b.spin += b.turn;

      const touches = b.loose && !b.thrown && spot.y + b.y + spot.r > floor;
      if (touches && !b.touching && performance.now() - tapped > 70) {
        tapped = performance.now();
        // A harder knock is louder, and each drawing has its own pitch.
        tap.play(i % 5, Math.min(0.6, 0.25 + Math.abs(b.vy - lift) * 0.03));
      }
      b.touching = touches;
      if (touches) {
        b.y = floor - spot.r - spot.y;
        b.vy = b.vy > 3 ? -b.vy * BOUNCE : lift;
        b.turn = b.turn * 0.8 + b.vx * 0.12;
      }
    });

    // Knock loose drawings apart where they overlap.
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        if (!spots[i].r || !spots[j].r || !(a.loose || b.loose) || a.thrown || b.thrown) continue;
        const dx = spots[j].x + b.x - (spots[i].x + a.x);
        const dy = spots[j].y + b.y - (spots[i].y + a.y);
        const distance = Math.hypot(dx, dy) || 1;
        const overlap = spots[i].r + spots[j].r - distance;
        if (overlap <= 0) continue;
        const nx = dx / distance;
        const ny = dy / distance;
        const hit = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        const push = overlap * 0.5 - Math.min(0, hit) * 0.6;
        a.loose = b.loose = true;
        a.x -= nx * overlap * 0.5;
        a.y -= ny * overlap * 0.5;
        b.x += nx * overlap * 0.5;
        b.y += ny * overlap * 0.5;
        a.vx -= nx * push * 0.3;
        a.vy -= ny * push * 0.3;
        b.vx += nx * push * 0.3;
        b.vy += ny * push * 0.3;
        a.turn -= nx * 0.4;
        b.turn += nx * 0.4;
      }
    }

    // At the start the drawings wait behind "found.", then spread to their places as it opens.
    const progress = -hero.getBoundingClientRect().top / (hero.offsetHeight - window.innerHeight);
    const open = Math.min(1, Math.max(0, (progress * (190 / 240) - 0.04) / 0.24));
    const gathered = 1 - open * open * (3 - 2 * open);
    const word = hero.querySelector(".slot")?.getBoundingClientRect();
    const top = root.getBoundingClientRect().top;

    bodies.forEach((b, i) => {
      let gx = 0;
      let gy = 0;
      if (word && gathered > 0 && shown.includes(b)) {
        // Spread along the word, alternately a little high and low.
        const along = shown.indexOf(b) / (shown.length - 1) - 0.5;
        const wordWidth = Math.min(width * 0.6, word.height * 3.2);
        gx = (width / 2 + along * wordWidth - spots[i].x) * gathered;
        gy = (word.top - top + word.height * (0.45 + (i % 2) * 0.2) - spots[i].y) * gathered;
      }
      b.el.style.scale = `${shown.includes(b) ? 1 + gathered * 0.5 : 1}`;
      // Extras fade in as the word opens, so they never show through its letters at the start.
      b.el.style.opacity = shown.includes(b) ? "" : `${1 - gathered}`;
      b.el.style.translate = `${(b.x + gx).toFixed(1)}px ${(b.y + gy).toFixed(1)}px`;
      b.el.style.setProperty("--spin", `${b.spin.toFixed(1)}deg`);
    });
  };

  const wake = () => {
    stirred = performance.now();
    if (!frame) frame = requestAnimationFrame(step);
  };
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  document.fonts.ready.then(wake);
  wake();
  return () => {
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    cancelAnimationFrame(frame);
    tap.close();
  };
}
