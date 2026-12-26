/* A loose spring for the stretch of "found.": it follows the scroll, and on the way home it
   overshoots and wobbles to rest like jelly. */

const STIFFNESS = 200;
const DAMPING = 7;

export function createJelly(paint: (stretch: number) => void) {
  let stretch = 0;
  let speed = 0;
  let target = 0;
  let frame = 0;
  let then = 0;

  const step = (now: number) => {
    const dt = Math.min(0.032, (now - then) / 1000 || 0.016);
    then = now;
    speed += ((target - stretch) * STIFFNESS - speed * DAMPING) * dt;
    stretch += speed * dt;
    const moving = Math.abs(speed) > 0.05 || Math.abs(target - stretch) > 0.005;
    if (!moving) stretch = target;
    paint(stretch);
    frame = moving ? requestAnimationFrame(step) : 0;
  };

  return {
    set(next: number) {
      if (next === target) return;
      // Arriving home gets an extra flick, so even a slow scroll back ends in a wobble.
      if (next === 0) speed -= 7;
      target = next;
      if (!frame) {
        then = performance.now();
        frame = requestAnimationFrame(step);
      }
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
