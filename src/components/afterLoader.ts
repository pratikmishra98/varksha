/* Resolves once the opening loader has finished, or at once if there is none to wait for. */
export function afterLoader(): Promise<unknown> {
  const animations = document.querySelector(".loader")?.getAnimations({ subtree: true }) ?? [];
  return Promise.all(animations.map((animation) => animation.finished)).catch(() => {});
}
