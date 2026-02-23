"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { EASINGS, DURATIONS, STAGGER } from "@/animations/easings";

const SERVICES = [
  {
    number: "01",
    title: "Visualizzazioni architettoniche",
    desc: "Immagini fotorealistiche che interpretano il progetto con luce naturale e materiali.",
  },
  {
    number: "02",
    title: "Rendering per real estate",
    desc: "Comunicazione visiva per il mercato immobiliare di alto profilo.",
  },
  {
    number: "03",
    title: "Animazioni cinematiche",
    desc: "Sequenze video che narrano l'architettura attraverso il movimento.",
  },
  {
    number: "04",
    title: "Immagini per concorsi",
    desc: "Tavole di concorso con impatto visivo e chiarezza compositiva.",
  },
  {
    number: "05",
    title: "Product CGI",
    desc: "Visualizzazione di prodotto e design industriale ad alta fedeltà.",
  },
];

const RIGHT_IMAGE =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80&auto=format&fit=crop";

export default function ServiziSpread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll("li") ?? [];

      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(titleRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal })
        .fromTo(items, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: STAGGER.list }, "-=0.8")
        .fromTo(imageRef.current, { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: DURATIONS.breath, ease: EASINGS.reveal }, "<0.3");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="contents">
      {/* LEFT — services list */}
      <div
        className="spread-left"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "clamp(3.5rem,6vw,6rem) clamp(2.5rem,5vw,5rem) clamp(2.5rem,4vw,4rem)",
          backgroundColor: "var(--paper)",
        }}
      >
        {/* Chapter heading block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Capitolo II
          </span>
          <div style={{ display: "flex", alignItems: "baseline", gap: "1rem" }}>
            <span
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(4rem, 7vw, 7rem)",
                lineHeight: 1,
                fontWeight: 300,
                letterSpacing: "-0.04em",
                color: "var(--ink)",
              }}
            >
              II.
            </span>
            <h2
              ref={titleRef}
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(1.6rem, 2.8vw, 3.2rem)",
                lineHeight: 1.0,
                letterSpacing: "-0.01em",
                fontWeight: 300,
                color: "var(--ink)",
                opacity: 0,
              }}
            >
              I nostri<br />Servizi
            </h2>
          </div>
          <div style={{ height: "1px", backgroundColor: "rgba(26,26,24,0.15)", marginTop: "0.4rem" }} />
        </div>

        <ul ref={listRef} className="flex flex-col gap-0 list-none" style={{ flex: 1, justifyContent: "center", display: "flex", flexDirection: "column" }}>
          {SERVICES.map((s) => (
            <li
              key={s.number}
              style={{
                display: "grid",
                gridTemplateColumns: "2.5rem 1fr",
                gap: "1rem",
                alignItems: "start",
                padding: "1rem 0",
                borderBottom: "1px solid rgba(26,26,24,0.08)",
                opacity: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  color: "var(--ink-muted)",
                  fontStyle: "italic",
                  paddingTop: "0.15rem",
                }}
              >
                {s.number}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(0.78rem, 1.1vw, 0.92rem)",
                    letterSpacing: "0.01em",
                    color: "var(--ink)",
                    fontWeight: 500,
                  }}
                >
                  {s.title}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(0.68rem, 0.9vw, 0.76rem)",
                    lineHeight: 1.7,
                    color: "var(--ink-muted)",
                  }}
                >
                  {s.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <span className="page-number" style={{ left: "clamp(1.5rem,4vw,3.5rem)" }}>
          6
        </span>
      </div>

      {/* RIGHT — full-bleed image */}
      <div
        className="spread-right"
        style={{
          padding: 0,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "var(--ink)",
        }}
      >
        <div
          ref={imageRef}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${RIGHT_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0,
          }}
          aria-label="Studio di rendering architettonico"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.3) 100%)",
            pointerEvents: "none",
          }}
        />
        <span
          className="page-number"
          style={{ right: "clamp(1.5rem,4vw,3.5rem)", color: "rgba(255,255,255,0.5)" }}
        >
          7
        </span>
      </div>
    </div>
  );
}
