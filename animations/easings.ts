// animations/easings.ts
// Custom GSAP-compatible easing functions for cinematic motion

export const EASINGS = {
  /** Slow cinematic reveal — use for text and image entrances */
  reveal: "power4.out",
  /** Page-flip physical feel */
  bookFlip: "power3.inOut",
  /** Icon / cursor micro-interactions */
  micro: "power2.out",
  /** Stagger text — elegant breathing rhythm */
  stagger: "power3.out",
  /** Luxury fade — ultra-slow opacity */
  fade: "sine.inOut",
  /** Cover open — dramatic */
  coverOpen: "expo.out",
} as const;

export const DURATIONS = {
  instant: 0.15,
  fast: 0.35,
  normal: 0.65,
  slow: 1.1,
  cinema: 1.6,
  breath: 2.4,
} as const;

export const STAGGER = {
  title: 0.06,
  list: 0.09,
  grid: 0.12,
} as const;
