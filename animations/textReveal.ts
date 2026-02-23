// animations/textReveal.ts
// Reusable GSAP text-reveal helpers

import { gsap } from "./gsap";
import { EASINGS, DURATIONS, STAGGER } from "./easings";

/**
 * Split text into lines, wrap each in a clip container,
 * then stagger-animate them upwards.
 */
export function revealLines(
  targets: gsap.TweenTarget,
  options: {
    delay?: number;
    duration?: number;
    stagger?: number;
    ease?: string;
  } = {}
) {
  const {
    delay = 0,
    duration = DURATIONS.cinema,
    stagger = STAGGER.title,
    ease = EASINGS.reveal,
  } = options;

  return gsap.fromTo(
    targets,
    { yPercent: 105, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      ease,
      stagger,
      delay,
    }
  );
}

/**
 * Fade in a character/word stagger from masked position.
 */
export function revealChars(
  targets: gsap.TweenTarget,
  options: { delay?: number; stagger?: number } = {}
) {
  const { delay = 0, stagger = 0.04 } = options;

  return gsap.fromTo(
    targets,
    { y: "0.3em", opacity: 0, rotateX: -15 },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: DURATIONS.slow,
      ease: EASINGS.stagger,
      stagger,
      delay,
    }
  );
}

/**
 * Scale + fade reveal for images.
 */
export function revealImage(
  container: gsap.TweenTarget,
  image: gsap.TweenTarget,
  options: { delay?: number } = {}
) {
  const { delay = 0 } = options;
  const tl = gsap.timeline({ delay });

  tl.fromTo(
    container,
    { scaleY: 1, transformOrigin: "top center" },
    {
      scaleY: 0,
      duration: DURATIONS.cinema,
      ease: EASINGS.reveal,
    }
  ).fromTo(
    image,
    { scale: 1.12 },
    {
      scale: 1,
      duration: DURATIONS.cinema + 0.2,
      ease: EASINGS.reveal,
    },
    "<0.1"
  );

  return tl;
}

/**
 * Horizontal line grow reveal.
 */
export function revealLine(target: gsap.TweenTarget, delay = 0) {
  return gsap.fromTo(
    target,
    { scaleX: 0, transformOrigin: "left center" },
    {
      scaleX: 1,
      duration: DURATIONS.cinema,
      ease: EASINGS.stagger,
      delay,
    }
  );
}
