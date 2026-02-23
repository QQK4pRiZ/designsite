"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Ambient light drift
      gsap.to(lightRef.current, {
        x: "3%",
        y: "-2%",
        duration: 8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Title reveal
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 24, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: DURATIONS.breath,
          ease: EASINGS.reveal,
        }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: DURATIONS.cinema,
            ease: EASINGS.fade,
          },
          "-=1.4"
        )
        // CTA appears after 2.5 s total
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: DURATIONS.slow,
            ease: EASINGS.fade,
          },
          "+=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleOpen = () => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({ onComplete });

    tl.to(ctaRef.current, { opacity: 0, duration: 0.3 })
      .to(subtitleRef.current, { opacity: 0, y: -8, duration: 0.4 }, "<")
      .to(titleRef.current, { opacity: 0, y: -16, filter: "blur(6px)", duration: 0.7, ease: EASINGS.fade }, "-=0.2")
      .to(
        containerRef.current,
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: DURATIONS.breath,
          ease: EASINGS.bookFlip,
        },
        "-=0.3"
      );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ backgroundColor: "var(--paper)" }}
    >
      {/* Ambient light */}
      <div
        ref={lightRef}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(168,197,200,0.12) 0%, transparent 65%)",
        }}
      />

      {/* Grain */}
      <div className="grain-overlay" aria-hidden />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center px-8">
        <div ref={titleRef} style={{ opacity: 0 }}>
          <img
            src="/image/aqualogo.png"
            alt="AQUA Design Thinking"
            style={{
              height: "clamp(120px, 22vw, 320px)",
              width: "auto",
              objectFit: "contain",
              display: "block",
              margin: "0 auto",
            }}
          />
        </div>

        <div
          ref={subtitleRef}
          style={{ opacity: 0 }}
          className="flex flex-col items-center gap-3"
        >
          <span
            style={{
              display: "block",
              width: "2rem",
              height: "1px",
              backgroundColor: "var(--ink-muted)",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(0.6rem, 1vw, 0.75rem)",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Visual Architectural Research
          </p>
        </div>

        <motion.button
          ref={ctaRef as unknown as React.RefObject<HTMLButtonElement>}
          onClick={handleOpen}
          whileHover={{ letterSpacing: "0.28em" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            opacity: 0,
            marginTop: "3rem",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--ink)",
            background: "none",
            border: "none",
            cursor: "none",
            padding: "0.75rem 0",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
          data-cursor
        >
          <span
            style={{
              display: "block",
              width: "1.5rem",
              height: "1px",
              backgroundColor: "var(--ink)",
              flexShrink: 0,
            }}
          />
          Apri il volume
          <span
            style={{
              display: "block",
              width: "1.5rem",
              height: "1px",
              backgroundColor: "var(--ink)",
              flexShrink: 0,
            }}
          />
        </motion.button>
      </div>
    </div>
  );
}
