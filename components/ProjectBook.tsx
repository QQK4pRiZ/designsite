"use client";

/**
 * ProjectBook — Book-style project viewer.
 *
 * Layout mirrors the main spreads:
 *   LEFT  — full-bleed photo with prev/next arrows to flip through images
 *   RIGHT — project info (title, meta, description) with close button
 *
 * Navigation: arrow buttons on the photo panel + keyboard arrow keys.
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

// ─── Project data ─────────────────────────────────────────────────────────────

const PROJECT_DATA: Record<
  string,
  {
    title: string;
    number: string;
    year: string;
    category: string;
    location: string;
    description: string;
    images: string[];
  }
> = {
  "villa-acqua": {
    title: "Villa Acqua",
    number: "01",
    year: "2024",
    category: "Residenziale",
    location: "Como, Italia",
    description:
      "Una residenza privata si incontra con la superficie del lago. Il progetto esplora la dialettica tra architettura e riflesso, tra l'artificiale e la natura. Ogni prospettiva è studiata per rivelare il paesaggio lacustre come pittura vivente.",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "torre-cristallo": {
    title: "Torre Cristallo",
    number: "02",
    year: "2023",
    category: "Commerciale",
    location: "Milano, Italia",
    description:
      "Una torre per uffici che rifiuta la genericità del vetro speculare. La sua pelle è uno studio sulla trasparenza stratificata e sulla luce diffusa attraverso piani sovrapposti.",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "museo-della-luce": {
    title: "Museo della Luce",
    number: "03",
    year: "2023",
    category: "Cultura",
    location: "Venezia, Italia",
    description:
      "Un museo concepito come strumento ottico. La luce naturale è l'unico materiale di progetto: canali, filtri e rifrattori che trasformano ogni ora del giorno in un'esperienza diversa.",
    images: [
      "https://images.unsplash.com/photo-1554435493-93422e8d1f42?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "giardino-sospeso": {
    title: "Giardino Sospeso",
    number: "04",
    year: "2022",
    category: "Hospitality",
    location: "Costiera Amalfitana",
    description:
      "Un resort costiero dove terrazze scavate nella roccia diventano giardini pensili. Il progetto rifiuta la distinzione tra architettura costruita e paesaggio naturale.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "archivio-minerale": {
    title: "Archivio Minerale",
    number: "05",
    year: "2022",
    category: "Cultura",
    location: "Torino, Italia",
    description:
      "Una biblioteca pubblica che si ispira alla geologia urbana di Torino. Il sistema strutturale in pietra e cemento grezzo diventa catalogo visivo dei materiali della città.",
    images: [
      "https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "casa-del-vento": {
    title: "Casa del Vento",
    number: "06",
    year: "2021",
    category: "Residenziale",
    location: "Sardegna, Italia",
    description:
      "Una villa panoramica che dialoga con la forza del vento costiero. Le aperture sono studiate come strumenti di cattura e incanalamento dell'aria marina attraverso gli spazi interni.",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "palazzo-silenzio": {
    title: "Palazzo Silenzio",
    number: "07",
    year: "2021",
    category: "Residenziale",
    location: "Roma, Italia",
    description:
      "Un palazzo romano reinterpretato come residenza contemporanea. La stratificazione storica diventa risorsa progettuale: ogni strato temporale è leggibile nella sezione finale.",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493552879-0e7edd38a0ca?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "teatro-delle-acque": {
    title: "Teatro delle Acque",
    number: "08",
    year: "2020",
    category: "Cultura",
    location: "Napoli, Italia",
    description:
      "Uno spazio performativo che abbraccia la tradizione del teatro partenopeo. Il progetto lavora sull'acustica come architettura invisibile, modellando il suono prima dello spazio.",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "rifugio-alpino": {
    title: "Rifugio Alpino",
    number: "09",
    year: "2020",
    category: "Hospitality",
    location: "Alto Adige, Italia",
    description:
      "Un lodge montano che si mimetizza nel paesaggio alpino. Legno grezzo, pietra locale e vetro strutturale creano un dialogo continuo tra interno riscaldato e paesaggio glaciale.",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520962880247-cfaf541c8724?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "centro-benessere": {
    title: "Centro Benessere",
    number: "10",
    year: "2019",
    category: "Hospitality",
    location: "Toscana, Italia",
    description:
      "Una spa termale immersa nelle colline senesi. L'architettura è pensata come prolungamento del paesaggio: piscine infinity, vapori naturali e percorsi sensoriali guidati dalla luce.",
    images: [
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "ponte-galleggiante": {
    title: "Ponte Galleggiante",
    number: "11",
    year: "2019",
    category: "Paesaggio",
    location: "Lago di Como, Italia",
    description:
      "Un'installazione permanente che percorre tre chilometri sul lago. La struttura galleggiante in tessuto arancio crea un percorso pedonale sospeso tra lago e cielo, accessibile a tutti.",
    images: [
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1400&q=85&auto=format&fit=crop",
    ],
  },
  "ex-macello": {
    title: "Ex Macello",
    number: "12",
    year: "2018",
    category: "Commerciale",
    location: "Bologna, Italia",
    description:
      "La riconversione di un macello industriale in spazio culturale misto. La brutalità originale della struttura è preservata: travi esposte, cemento grezzo e acciaio Corten convivono con nuovi inserti leggeri.",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=1400&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1400&q=85&auto=format&fit=crop",
    ],
  },
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface ProjectBookProps {
  projectId: string | null;
  onClose: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProjectBook({ projectId, onClose }: ProjectBookProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const project = projectId ? PROJECT_DATA[projectId] : null;

  // Reset image index when project changes
  useEffect(() => {
    setImgIndex(0);
  }, [projectId]);

  // Entry animation
  useEffect(() => {
    if (!containerRef.current || !project) return;
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: EASINGS.fade })
      .fromTo(
        leftRef.current,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal },
        "-=0.2"
      )
      .fromTo(
        rightRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal },
        "-=0.9"
      );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.title]);

  // Image crossfade
  const goToImage = useCallback(
    (nextIndex: number) => {
      if (!project || isTransitioning || !imageRef.current) return;
      setIsTransitioning(true);
      gsap.to(imageRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: EASINGS.fade,
        onComplete: () => {
          setImgIndex(nextIndex);
          gsap.to(imageRef.current, {
            opacity: 1,
            duration: 0.45,
            ease: EASINGS.fade,
            onComplete: () => setIsTransitioning(false),
          });
        },
      });
    },
    [project, isTransitioning]
  );

  const handlePrev = useCallback(() => {
    if (!project) return;
    goToImage((imgIndex - 1 + project.images.length) % project.images.length);
  }, [project, imgIndex, goToImage]);

  const handleNext = useCallback(() => {
    if (!project) return;
    goToImage((imgIndex + 1) % project.images.length);
  }, [project, imgIndex, goToImage]);

  const handleClose = useCallback(() => {
    if (!containerRef.current) return;
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to([leftRef.current, rightRef.current], {
      y: 20,
      opacity: 0,
      duration: 0.45,
      ease: EASINGS.fade,
      stagger: 0.06,
    }).to(containerRef.current, { opacity: 0, duration: 0.3 }, "-=0.2");
  }, [onClose]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handlePrev, handleNext, handleClose]);

  if (!project) return null;

  const totalImages = project.images.length;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        backgroundColor: "var(--ink)",
        opacity: 0,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
      }}
    >
      <div className="grain-overlay" aria-hidden />

      {/* ── LEFT — photo panel ─────────────────────────────────── */}
      <div
        ref={leftRef}
        style={{ position: "relative", overflow: "hidden", opacity: 0 }}
      >
        {/* Full-bleed image */}
        <div
          ref={imageRef}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${project.images[imgIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Top + bottom gradients */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 25%, transparent 65%, rgba(0,0,0,0.55) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Image counter — top left */}
        <span
          style={{
            position: "absolute",
            top: "clamp(1.5rem,3vw,2.5rem)",
            left: "clamp(2rem,4vw,4rem)",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.58rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            zIndex: 2,
          }}
        >
          {String(imgIndex + 1).padStart(2, "0")} / {String(totalImages).padStart(2, "0")}
        </span>

        {/* Big watermark number — top right */}
        <span
          style={{
            position: "absolute",
            top: "clamp(0.5rem,1vw,1rem)",
            right: "clamp(1.5rem,3vw,3rem)",
            fontFamily: "var(--font-cormorant), sans-serif",
            fontSize: "clamp(5rem, 9vw, 10rem)",
            lineHeight: 1,
            fontWeight: 300,
            letterSpacing: "-0.04em",
            color: "rgba(255,255,255,0.07)",
            zIndex: 2,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {project.number}
        </span>

        {/* Prev / Next + dots */}
        {totalImages > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "clamp(2rem,3.5vw,3.5rem)",
              left: "clamp(2rem,4vw,4rem)",
              right: "clamp(2rem,4vw,4rem)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 3,
            }}
          >
            {/* ← Prev */}
            <button
              onClick={handlePrev}
              data-cursor
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                color: "rgba(255,255,255,0.85)",
                cursor: "none",
                padding: "0.6rem 1.1rem",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.52rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.16)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)")}
            >
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1">
                <line x1="14" y1="4" x2="0" y2="4" />
                <polyline points="4,1 0,4 4,7" />
              </svg>
              Prec
            </button>

            {/* Dot indicators */}
            <div style={{ display: "flex", gap: "0.45rem", alignItems: "center" }}>
              {project.images.map((_, i) => (
                <button
                  key={i}
                  data-cursor
                  onClick={() => goToImage(i)}
                  style={{
                    width: i === imgIndex ? "1.6rem" : "0.38rem",
                    height: "0.38rem",
                    borderRadius: "2px",
                    background: i === imgIndex ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.28)",
                    border: "none",
                    cursor: "none",
                    transition: "width 0.35s ease, background 0.35s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>

            {/* Next → */}
            <button
              onClick={handleNext}
              data-cursor
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                color: "rgba(255,255,255,0.85)",
                cursor: "none",
                padding: "0.6rem 1.1rem",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.52rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.16)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)")}
            >
              Succ
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1">
                <line x1="0" y1="4" x2="14" y2="4" />
                <polyline points="10,1 14,4 10,7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* ── RIGHT — info panel ─────────────────────────────────── */}
      <div
        ref={rightRef}
        style={{
          backgroundColor: "var(--paper)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(4rem,7vw,7rem) clamp(3rem,5vw,6rem)",
          position: "relative",
          opacity: 0,
          overflowY: "auto",
        }}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          data-cursor
          style={{
            position: "absolute",
            top: "clamp(1.5rem,3vw,2.5rem)",
            right: "clamp(2rem,4vw,4rem)",
            background: "none",
            border: "none",
            cursor: "none",
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.55rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--ink-muted)",
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
          }}
        >
          Chiudi
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="1" y1="1" x2="10" y2="10" />
            <line x1="10" y1="1" x2="1" y2="10" />
          </svg>
        </button>

        {/* Chapter label */}
        <span
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.55rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--ink-muted)",
            marginBottom: "0.8rem",
          }}
        >
          Capitolo III — Progetto {project.number}
        </span>

        {/* Title */}
        <h1
          style={{
            fontFamily: "var(--font-cormorant), sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.025em",
            fontWeight: 300,
            color: "var(--ink)",
            marginBottom: "0.8rem",
          }}
        >
          {project.title}
        </h1>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(26,26,24,0.15)",
            marginBottom: "clamp(1.5rem,3vw,2.5rem)",
          }}
        />

        {/* Meta grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.2rem clamp(1rem,2vw,2.5rem)",
            marginBottom: "clamp(2rem,4vw,3.5rem)",
          }}
        >
          {[
            { label: "Categoria", value: project.category },
            { label: "Anno", value: project.year },
            { label: "Localizzazione", value: project.location },
            { label: "Immagini", value: `${totalImages} render` },
          ].map(({ label, value }) => (
            <div key={label}>
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.52rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--ink-muted)",
                  display: "block",
                  marginBottom: "0.3rem",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "clamp(0.78rem, 1vw, 0.88rem)",
                  color: "var(--ink)",
                  display: "block",
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "clamp(0.82rem, 1.1vw, 0.95rem)",
            lineHeight: 1.78,
            color: "var(--ink-light)",
            maxWidth: "38ch",
          }}
        >
          {project.description}
        </p>

        {/* Page number */}
        <span
          className="page-number"
          style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}
        >
          {String(Number(project.number) * 14).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
