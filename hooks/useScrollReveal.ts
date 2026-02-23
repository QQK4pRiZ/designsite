// hooks/useScrollReveal.ts
"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

/**
 * Attach a ScrollTrigger reveal to a container ref.
 * Elements with [data-reveal] inside will animate in.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      targets.forEach((target) => {
        const type = (target as HTMLElement).dataset.reveal ?? "fade";

        const fromVars: gsap.TweenVars =
          type === "slide"
            ? { y: 40, opacity: 0 }
            : type === "scale"
            ? { scale: 0.96, opacity: 0 }
            : { opacity: 0 };

        const toVars: gsap.TweenVars = {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: DURATIONS.cinema,
          ease: EASINGS.reveal,
        };

        ScrollTrigger.create({
          trigger: target,
          start: "top 88%",
          once: true,
          onEnter: () => gsap.fromTo(target, fromVars, toVars),
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
