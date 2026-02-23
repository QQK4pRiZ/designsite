"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";
import type { Chapter } from "@/hooks/useBookState";

interface PageTurnerProps {
  activeChapter: Chapter;
  chapters: Chapter[];
  onNext: () => void;
  onPrev: () => void;
  isVisible: boolean;
}

export default function PageTurner({
  activeChapter,
  chapters,
  onNext,
  onPrev,
  isVisible,
}: PageTurnerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const currentIndex = chapters.indexOf(activeChapter);
  const canGoNext = currentIndex < chapters.length - 1;
  const canGoPrev = currentIndex > 0;

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.to(containerRef.current, {
      opacity: isVisible ? 1 : 0,
      duration: DURATIONS.slow,
      ease: EASINGS.fade,
      pointerEvents: isVisible ? "auto" : "none",
    });
  }, [isVisible]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-center gap-8"
      style={{
        opacity: 0,
        paddingBottom: "2rem",
        paddingTop: "3rem",
        background: "linear-gradient(to top, rgba(245,240,232,0.96) 0%, rgba(245,240,232,0.62) 45%, transparent 100%)",
      }}
    >
      {/* Prev */}
      <button
        onClick={onPrev}
        disabled={!canGoPrev}
        data-cursor
        style={{
          background: "none",
          border: "none",
          cursor: canGoPrev ? "none" : "default",
          opacity: canGoPrev ? 1 : 0.2,
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.63rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--ink)",
          fontWeight: 500,
          transition: "opacity 0.3s ease",
        }}
      >
        <svg width="28" height="1" viewBox="0 0 28 1" fill="none">
          <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="currentColor" />
        </svg>
        Precedente
      </button>

      {/* Page dots */}
      <div className="flex items-center gap-2">
        {chapters.map((ch) => (
          <span
            key={ch}
            style={{
              display: "block",
              width: ch === activeChapter ? "1.4rem" : "0.35rem",
              height: "1px",
              backgroundColor: "var(--ink)",
              opacity: ch === activeChapter ? 1 : 0.25,
              transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        ))}
      </div>

      {/* Next */}
      <button
        onClick={onNext}
        disabled={!canGoNext}
        data-cursor
        style={{
          background: "none",
          border: "none",
          cursor: canGoNext ? "none" : "default",
          opacity: canGoNext ? 1 : 0.2,
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "0.63rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--ink)",
          fontWeight: 500,
          transition: "opacity 0.3s ease",
        }}
      >
        Successivo
        <svg width="28" height="1" viewBox="0 0 28 1" fill="none">
          <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="currentColor" />
        </svg>
      </button>
    </div>
  );
}
