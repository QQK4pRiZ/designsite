"use client";

/**
 * ProgettiSpread — Paginated project index, editorial monograph style.
 *
 * - PROJECTS_PER_PAGE = 6  → just add to PROJECTS[] to grow the archive
 * - Left  : 3×2 thumbnail grid for current page + page-flip controls
 * - Right : numbered index for the same 6 projects + pagination indicator
 * - Hover : full-bleed cover preview behind the grid, pure GSAP (no re-render)
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

// ─── Data ─────────────────────────────────────────────────────────────────────
// To add a project: push a new object here. Pagination is automatic.

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  category: string;
  pages: string;
  thumb: string;
  cover: string;
}

const PROJECTS: Project[] = [
  {
    id: "villa-acqua",
    number: "01",
    title: "Villa Acqua",
    subtitle: "Residenza privata a lago",
    location: "Como, Italia",
    year: "2024",
    category: "Residenziale",
    pages: "14 — 27",
    thumb: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "torre-cristallo",
    number: "02",
    title: "Torre Cristallo",
    subtitle: "Torre uffici",
    location: "Milano, Italia",
    year: "2023",
    category: "Commerciale",
    pages: "28 — 41",
    thumb: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "museo-della-luce",
    number: "03",
    title: "Museo della Luce",
    subtitle: "Concorso internazionale",
    location: "Venezia, Italia",
    year: "2023",
    category: "Cultura",
    pages: "42 — 57",
    thumb: "https://images.unsplash.com/photo-1554435493-93422e8d1f42?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1554435493-93422e8d1f42?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "giardino-sospeso",
    number: "04",
    title: "Giardino Sospeso",
    subtitle: "Resort costiero",
    location: "Costiera Amalfitana",
    year: "2022",
    category: "Hospitality",
    pages: "58 — 71",
    thumb: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "archivio-minerale",
    number: "05",
    title: "Archivio Minerale",
    subtitle: "Biblioteca pubblica",
    location: "Torino, Italia",
    year: "2022",
    category: "Cultura",
    pages: "72 — 85",
    thumb: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "casa-del-vento",
    number: "06",
    title: "Casa del Vento",
    subtitle: "Villa panoramica",
    location: "Sardegna, Italia",
    year: "2021",
    category: "Residenziale",
    pages: "86 — 99",
    thumb: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "palazzo-silenzio",
    number: "07",
    title: "Palazzo Silenzio",
    subtitle: "Residenza urbana",
    location: "Roma, Italia",
    year: "2021",
    category: "Residenziale",
    pages: "100 — 113",
    thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "teatro-delle-acque",
    number: "08",
    title: "Teatro delle Acque",
    subtitle: "Spazio performativo",
    location: "Napoli, Italia",
    year: "2020",
    category: "Cultura",
    pages: "114 — 127",
    thumb: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "rifugio-alpino",
    number: "09",
    title: "Rifugio Alpino",
    subtitle: "Lodge montano",
    location: "Alto Adige, Italia",
    year: "2020",
    category: "Hospitality",
    pages: "128 — 141",
    thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "centro-benessere",
    number: "10",
    title: "Centro Benessere",
    subtitle: "Spa termale",
    location: "Toscana, Italia",
    year: "2019",
    category: "Hospitality",
    pages: "142 — 155",
    thumb: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "ponte-galleggiante",
    number: "11",
    title: "Ponte Galleggiante",
    subtitle: "Installazione urbana",
    location: "Lago di Como, Italia",
    year: "2019",
    category: "Paesaggio",
    pages: "156 — 169",
    thumb: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "ex-macello",
    number: "12",
    title: "Ex Macello",
    subtitle: "Riconversione industriale",
    location: "Bologna, Italia",
    year: "2018",
    category: "Commerciale",
    pages: "170 — 183",
    thumb: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=75&auto=format&fit=crop&grayscale",
    cover: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop",
  },
  // ↓ Add more projects here — they appear on the next page automatically
];

const PER_PAGE = 6;

// ─── Component ────────────────────────────────────────────────────────────────

interface ProgettiSpreadProps {
  onOpenProject: (id: string) => void;
}

export default function ProgettiSpread({ onOpenProject }: ProgettiSpreadProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef    = useRef<HTMLHeadingElement>(null);
  const listRef     = useRef<HTMLUListElement>(null);
  const gridRef     = useRef<HTMLDivElement>(null);

  // Pure-DOM hover preview — zero setState
  const previewBgRef    = useRef<HTMLDivElement>(null);
  const previewInfoRef  = useRef<HTMLDivElement>(null);
  const previewTitleRef = useRef<HTMLParagraphElement>(null);
  const previewSubRef   = useRef<HTMLParagraphElement>(null);
  const activeThumbRef  = useRef<HTMLDivElement | null>(null);

  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = Math.ceil(PROJECTS.length / PER_PAGE);
  const visibleProjects = PROJECTS.slice(pageIndex * PER_PAGE, (pageIndex + 1) * PER_PAGE);

  // ── Entry animation ────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const items  = listRef.current?.querySelectorAll<HTMLLIElement>("li") ?? [];
      const thumbImgs = gridRef.current?.querySelectorAll<HTMLImageElement>("img") ?? [];
      gsap.set([...items], { opacity: 0, y: 14 });
      gsap.set([...thumbImgs], { opacity: 0, y: 10 });

      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(titleRef.current, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal })
        .to(thumbImgs, { y: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.07 }, "-=0.9")
        .to(items,  { y: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.06 }, "-=0.85");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // ── Page-change animation (re-runs grid + list) ───────────────────
  const animatePage = useCallback(() => {
    requestAnimationFrame(() => {
      const items    = listRef.current?.querySelectorAll<HTMLLIElement>("li") ?? [];
      const thumbImgs = gridRef.current?.querySelectorAll<HTMLImageElement>("img") ?? [];
      gsap.fromTo([...thumbImgs], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.055 });
      gsap.fromTo([...items],     { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.05, delay: 0.05 });
    });
  }, []);

  const goPage = useCallback((dir: 1 | -1) => {
    setPageIndex((prev) => {
      const next = prev + dir;
      if (next < 0 || next >= totalPages) return prev;
      return next;
    });
  }, [totalPages]);

  const goDot = useCallback((i: number) => {
    setPageIndex(i);
  }, []);

  useEffect(() => {
    // Fire page animation whenever pageIndex changes (skip mount — entry anim handles it)
    animatePage();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex]);

  // ── Hover — pure GSAP, zero setState ─────────────────────────────
  const handleEnter = (project: Project, thumbEl: HTMLDivElement) => {
    if (previewBgRef.current) {
      previewBgRef.current.style.backgroundImage = `url(${project.cover})`;
      gsap.to(previewBgRef.current, { opacity: 1, duration: 0.65, ease: EASINGS.fade });
    }
    if (previewTitleRef.current) previewTitleRef.current.textContent = project.title;
    if (previewSubRef.current)
      previewSubRef.current.textContent = `${project.category}  ·  ${project.location}  ·  ${project.year}`;
    if (previewInfoRef.current)
      gsap.to(previewInfoRef.current, { opacity: 1, y: 0, duration: 0.45, ease: EASINGS.reveal });

    if (activeThumbRef.current && activeThumbRef.current !== thumbEl)
      gsap.to(activeThumbRef.current, { scale: 1, filter: "grayscale(100%)", duration: 0.3 });
    activeThumbRef.current = thumbEl;
    gsap.to(thumbEl, { scale: 1.05, filter: "grayscale(0%)", duration: 0.4, ease: EASINGS.reveal });
  };

  const handleLeave = () => {
    if (previewBgRef.current)
      gsap.to(previewBgRef.current, { opacity: 0, duration: 0.45, ease: EASINGS.fade });
    if (previewInfoRef.current)
      gsap.to(previewInfoRef.current, { opacity: 0, y: 8, duration: 0.3, ease: EASINGS.fade });
    if (activeThumbRef.current) {
      gsap.to(activeThumbRef.current, { scale: 1, filter: "grayscale(100%)", duration: 0.35 });
      activeThumbRef.current = null;
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div ref={containerRef} className="contents">

      {/* ── LEFT — thumbnail row (bottom-aligned) + page controls ── */}
      <div
        className="spread-left"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "clamp(3.5rem,6vw,6rem) clamp(2rem,4vw,4rem) clamp(3rem,5vw,5rem)",
          backgroundColor: "var(--paper)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Hover preview backdrop */}
        <div ref={previewBgRef} style={{ position: "absolute", inset: 0, backgroundSize: "cover", backgroundPosition: "center", opacity: 0, pointerEvents: "none", zIndex: 0, transition: "background-image 0s" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(245,240,232,0.95) 0%, rgba(245,240,232,0.55) 40%, rgba(245,240,232,0.1) 100%)", pointerEvents: "none", zIndex: 1 }} />

        {/* Ghost chapter watermark */}
        <span style={{ position: "absolute", top: "clamp(2.5rem,5vw,5rem)", left: "clamp(2rem,4vw,4rem)", fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(8rem,18vw,18rem)", lineHeight: 1, fontWeight: 300, letterSpacing: "-0.06em", color: "rgba(26,26,24,0.04)", userSelect: "none", zIndex: 1, pointerEvents: "none" }}>
          III
        </span>

        {/* Hover title preview */}
        <div ref={previewInfoRef} style={{ position: "relative", zIndex: 2, opacity: 0, marginBottom: "1rem" }}>
          <p ref={previewTitleRef} style={{ fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(1.4rem,2.2vw,2rem)", fontWeight: 300, fontStyle: "italic", color: "var(--ink)", lineHeight: 1.1, marginBottom: "0.35rem" }} />
          <p ref={previewSubRef} style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-muted)" }} />
        </div>

        {/* Page controls — in flow, ABOVE thumbnails */}
        <div style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pointerEvents: "auto",
          marginBottom: "clamp(1rem,1.8vw,1.6rem)",
        }}>
          {/* Prev page */}
          <button
            onClick={() => goPage(-1)}
            data-cursor
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              pointerEvents: "auto",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.52rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: pageIndex === 0 ? "var(--ink-muted)" : "var(--ink)",
              opacity: pageIndex === 0 ? 0.3 : 1,
              transition: "opacity 0.25s",
              padding: "0.75rem 0.5rem",
              margin: "-0.75rem -0.5rem",
            }}
          >
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1">
              <line x1="14" y1="4" x2="0" y2="4" />
              <polyline points="4,1 0,4 4,7" />
            </svg>
            Prev
          </button>

          {/* Page dots */}
          <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                data-cursor
                onClick={() => goDot(i)}
                style={{
                  width: i === pageIndex ? "1.4rem" : "0.35rem",
                  height: "0.35rem",
                  borderRadius: "2px",
                  background: i === pageIndex ? "var(--ink)" : "rgba(26,26,24,0.22)",
                  border: "none",
                  cursor: "pointer",
                  pointerEvents: "auto",
                  padding: "0.6rem 0.4rem",
                  margin: "-0.6rem -0.4rem",
                  transition: "width 0.3s ease, background 0.3s ease",
                  boxSizing: "content-box",
                }}
              />
            ))}
          </div>

          {/* Next page */}
          <button
            onClick={() => goPage(1)}
            data-cursor
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              pointerEvents: "auto",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.52rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: pageIndex === totalPages - 1 ? "var(--ink-muted)" : "var(--ink)",
              opacity: pageIndex === totalPages - 1 ? 0.3 : 1,
              transition: "opacity 0.25s",
              padding: "0.75rem 0.5rem",
              margin: "-0.75rem -0.5rem",
            }}
          >
            Next
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1">
              <line x1="0" y1="4" x2="14" y2="4" />
              <polyline points="10,1 14,4 10,7" />
            </svg>
          </button>
        </div>

        {/* Thumbnail row — below controls, at bottom */}
        <div
          ref={gridRef}
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            gap: "clamp(0.5rem,1vw,1rem)",
            alignItems: "flex-end",
          }}
        >
          {visibleProjects.map((p) => (
            <div
              key={p.id}
              data-thumb
              style={{ width: "clamp(68px,10.5vw,112px)", aspectRatio: "3/4", overflow: "hidden", flexShrink: 0, filter: "grayscale(100%)", cursor: "pointer", boxShadow: "0 1px 8px rgba(0,0,0,0.10)" }}
              onMouseEnter={(e) => handleEnter(p, e.currentTarget as HTMLDivElement)}
              onMouseLeave={handleLeave}
              onClick={() => onOpenProject(p.id)}
              data-cursor
            >
              <img
                src={p.thumb}
                alt={p.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <span className="page-number" style={{ left: "clamp(1.5rem,4vw,3.5rem)" }}>8</span>
      </div>

      {/* ── RIGHT — editorial index ─────────────────────────────────── */}
      <div
        className="spread-right"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "clamp(1.4rem,2.8vw,2.8rem)",
          padding: "clamp(3.5rem,6vw,6rem) clamp(2.5rem,5vw,5rem)",
          backgroundColor: "var(--paper)",
        }}
      >
        {/* Chapter header */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "0.56rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--ink-muted)" }}>
              Capitolo III
            </span>
            {/* Page counter — top right */}
            <span style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "0.52rem", letterSpacing: "0.16em", color: "var(--ink-muted)" }}>
              {pageIndex + 1} / {totalPages}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "1rem" }}>
            <span style={{ fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(4rem, 7vw, 7rem)", lineHeight: 1, fontWeight: 300, letterSpacing: "-0.04em", color: "var(--ink)" }}>
              III.
            </span>
            <h2
              ref={titleRef}
              style={{ fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(1.8rem, 3vw, 3.5rem)", lineHeight: 1.0, letterSpacing: "-0.01em", fontWeight: 300, color: "var(--ink)", opacity: 0 }}
            >
              Progetti
            </h2>
          </div>
          <div style={{ height: "1px", backgroundColor: "rgba(26,26,24,0.15)", marginTop: "0.3rem" }} />
        </div>

        {/* Index list — current page */}
        <ul ref={listRef} key={pageIndex} className="list-none" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {visibleProjects.map((p, localIdx) => (
            <li
              key={p.id}
              onMouseEnter={() => {
                const thumb = gridRef.current?.querySelectorAll<HTMLDivElement>("[data-thumb]")[localIdx];
                if (thumb) handleEnter(p, thumb);
              }}
              onMouseLeave={handleLeave}
              style={{ opacity: 0 }}
            >
              <button
                onClick={() => onOpenProject(p.id)}
                data-cursor
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid rgba(26,26,24,0.07)",
                  padding: "clamp(0.7rem,1.2vw,1.1rem) 0",
                  cursor: "none",
                  display: "grid",
                  gridTemplateColumns: "2.5rem 1fr auto",
                  alignItems: "baseline",
                  gap: "clamp(0.75rem,1.5vw,1.5rem)",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => gsap.to(e.currentTarget.querySelector<HTMLElement>(".proj-title"), { x: 6, duration: 0.3, ease: EASINGS.micro })}
                onMouseLeave={(e) => gsap.to(e.currentTarget.querySelector<HTMLElement>(".proj-title"), { x: 0, duration: 0.3, ease: EASINGS.micro })}
              >
                <span style={{ fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(0.7rem,0.95vw,0.85rem)", letterSpacing: "0.1em", color: "var(--ink-muted)", fontStyle: "italic" }}>
                  {p.number}
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "0.18rem" }}>
                  <span className="proj-title" style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(0.78rem,1.05vw,0.92rem)", fontWeight: 400, letterSpacing: "0.01em", color: "var(--ink)", display: "block" }}>
                    {p.title}
                  </span>
                  <span style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(0.58rem,0.75vw,0.66rem)", letterSpacing: "0.08em", color: "var(--ink-muted)", display: "block" }}>
                    {p.location}  ·  {p.year}
                  </span>
                </span>
                <span style={{ fontFamily: "var(--font-cormorant), sans-serif", fontSize: "clamp(0.6rem,0.8vw,0.7rem)", letterSpacing: "0.08em", color: "var(--ink-muted)", fontStyle: "italic", whiteSpace: "nowrap" }}>
                  {p.pages}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <span className="page-number" style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}>9</span>
      </div>
    </div>
  );
}

