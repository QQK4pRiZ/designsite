"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";
import { motion, AnimatePresence } from "framer-motion";
import type { Chapter } from "@/hooks/useBookState";

interface NavigationProps {
  activeChapter: Chapter;
  onNavigate: (chapter: Chapter) => void;
  isVisible: boolean;
}

const CHAPTERS: { id: Chapter; label: string; number: string }[] = [
  { id: "studio", label: "Studio", number: "I" },
  { id: "servizi", label: "Servizi", number: "II" },
  { id: "progetti", label: "Progetti", number: "III" },
  { id: "metodo", label: "Metodo", number: "IV" },
  { id: "contatti", label: "Contatti", number: "V" },
];

export default function Navigation({ activeChapter, onNavigate, isVisible }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<Chapter | null>(null);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.to(navRef.current, {
      opacity: isVisible ? 1 : 0,
      y: isVisible ? 0 : -8,
      duration: DURATIONS.slow,
      ease: EASINGS.reveal,
      pointerEvents: isVisible ? "auto" : "none",
    });
  }, [isVisible]);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-[clamp(1.5rem,5vw,4rem)]"
      style={{
        opacity: 0,
        paddingTop: "1.4rem",
        paddingBottom: "2.4rem",
        background: "linear-gradient(to bottom, rgba(245,240,232,0.96) 0%, rgba(245,240,232,0.7) 45%, transparent 100%)",
      }}
    >
      {/* Logo */}
      <div style={{ lineHeight: 0 }}>
        <img
          src="/image/aqualogo.png"
          alt="AQUA Design Thinking"
          style={{
            height: "clamp(36px, 4vw, 58px)",
            width: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      {/* Chapter list */}
      <ul className="flex items-center gap-8 list-none">
        {CHAPTERS.map((ch) => (
          <li key={ch.id}>
            <button
              onClick={() => onNavigate(ch.id)}
              onMouseEnter={() => setHovered(ch.id)}
              onMouseLeave={() => setHovered(null)}
              data-cursor
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: activeChapter === ch.id ? "var(--ink)" : "var(--ink-light)",
                background: "none",
                border: "none",
                cursor: "none",
                padding: "0.25rem 0",
                position: "relative",
                transition: "color 0.4s ease",
              }}
            >
              {ch.label}
              {/* Active underline */}
              <span
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: activeChapter === ch.id || hovered === ch.id ? "100%" : "0%",
                  height: "1px",
                  backgroundColor: "var(--ink)",
                  transition: "width 0.4s cubic-bezier(0.16,1,0.3,1)",
                  display: "block",
                }}
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Chapter number indicator */}
      <div
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          color: "var(--ink-muted)",
          fontStyle: "italic",
        }}
      >
        {CHAPTERS.find((c) => c.id === activeChapter)?.number ?? ""}
      </div>
    </nav>
  );
}
