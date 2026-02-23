// animations/pageFlipAnimation.ts
// GSAP timeline for book cover open + chapter transition

import { gsap } from "./gsap";
import { EASINGS, DURATIONS } from "./easings";

/**
 * Animate the cover opening (CSS-based, pre-Three.js fallback).
 * coverEl  — the full-screen cover element
 * bookEl   — the book container that appears after
 */
export function animateCoverOpen(
  coverEl: HTMLElement,
  bookEl: HTMLElement,
  onComplete?: () => void
) {
  const tl = gsap.timeline({
    onComplete,
    defaults: { ease: EASINGS.coverOpen },
  });

  tl.to(coverEl, {
    rotateY: -180,
    transformOrigin: "right center",
    duration: DURATIONS.breath,
    ease: EASINGS.bookFlip,
  })
    .to(
      coverEl,
      {
        opacity: 0,
        duration: 0.4,
        ease: EASINGS.fade,
      },
      "-=0.3"
    )
    .fromTo(
      bookEl,
      { opacity: 0, scale: 0.97 },
      {
        opacity: 1,
        scale: 1,
        duration: DURATIONS.cinema,
        ease: EASINGS.reveal,
      },
      "-=0.2"
    );

  return tl;
}

/**
 * Page-turn between spreads (right → left).
 * currentPage  — element leaving
 * nextPage     — element entering
 */
export function animatePageTurn(
  currentPage: HTMLElement,
  nextPage: HTMLElement,
  direction: "forward" | "backward" = "forward",
  onComplete?: () => void
) {
  const sign = direction === "forward" ? -1 : 1;
  const tl = gsap.timeline({ onComplete });

  // Outgoing page folds away
  tl.to(currentPage, {
    rotateY: sign * 180,
    transformOrigin: direction === "forward" ? "right center" : "left center",
    duration: DURATIONS.breath,
    ease: EASINGS.bookFlip,
    opacity: 0,
  });

  // Incoming page unfolds
  tl.fromTo(
    nextPage,
    {
      rotateY: sign * -180,
      transformOrigin: direction === "forward" ? "left center" : "right center",
      opacity: 0,
    },
    {
      rotateY: 0,
      opacity: 1,
      duration: DURATIONS.breath,
      ease: EASINGS.bookFlip,
    },
    "-=1.6"
  );

  return tl;
}
