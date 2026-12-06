import Lenis from "lenis";

let lenisInstance = null;
let rafId = null;

export function startSmoothScroll() {
  if (lenisInstance) return () => {};

  lenisInstance = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  function raf(time) {
    lenisInstance?.raf(time);
    rafId = requestAnimationFrame(raf);
  }

  rafId = requestAnimationFrame(raf);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    lenisInstance?.destroy();
    lenisInstance = null;
    rafId = null;
  };
}
