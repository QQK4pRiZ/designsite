// lib/lenis.ts
// Singleton Lenis smooth-scroll instance

import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function createLenis(): Lenis {
  if (typeof window === "undefined") throw new Error("Lenis must be created client-side.");

  lenisInstance = new Lenis({
    duration: 1.6,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.2,
  });

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function destroyLenis(): void {
  lenisInstance?.destroy();
  lenisInstance = null;
}
