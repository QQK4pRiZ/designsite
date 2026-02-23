"use client";

/**
 * StudioSpread
 * Left  : full-bleed architettonico
 * Right : layout editoriale con numero capitolo grande, testo a colonna stretta
 *         ispirato al reference "THE BATTLE / DRAWN TO THE LIGHT"
 */

import React, { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

const RENDER_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85&auto=format&fit=crop";

export default function StudioSpread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([titleRef.current, bodyRef.current], { opacity: 0 });
      gsap.set(line1Ref.current, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(
        imageRef.current,
        { scale: 1.06, opacity: 0 },
        { scale: 1, opacity: 1, duration: DURATIONS.breath, ease: EASINGS.reveal }
      )
        .to(
          line1Ref.current,
          { scaleX: 1, duration: DURATIONS.cinema, ease: EASINGS.stagger },
          "-=1.2"
        )
        .to(
          titleRef.current,
          { opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal },
          "-=0.9"
        )
        .to(
          bodyRef.current,
          { opacity: 1, duration: DURATIONS.slow, ease: EASINGS.fade },
          "-=0.7"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="contents">
      {/* ─── LEFT — contained render image ───────────────────── */}
      <div
        className="spread-left"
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
            backgroundImage: `url(${RENDER_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0,
          }}
          aria-label="Render architettonico AQUA"
        />
        {/* subtle gradient bottom for depth */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.35) 100%)",
            pointerEvents: "none",
          }}
        />
        <span
          className="page-number"
          style={{ left: "clamp(1.5rem,4vw,3.5rem)", color: "rgba(255,255,255,0.5)" }}
        >
          4 /
        </span>
      </div>

      {/* ─── RIGHT — editorial ──────────────────────────────────── */}
      <div
        className="spread-right"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          padding: "clamp(3.5rem,6vw,6rem) clamp(2.5rem,5vw,5rem) clamp(2.5rem,4vw,4rem)",
          backgroundColor: "var(--paper)",
          gap: "clamp(1.8rem,3.5vw,3rem)",
        }}
      >
        {/* Top: chapter label + horizontal rule */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          <span
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "0.58rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
            }}
          >
            Capitolo I
          </span>
          <span ref={line1Ref} className="editorial-line" />
        </div>

        {/* Middle: big number + title */}
        <div ref={titleRef} style={{ opacity: 0, display: "flex", flexDirection: "column", gap: "0.8rem", marginTop: "0" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "1.2rem" }}>
            <span
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(5rem, 9vw, 9rem)",
                lineHeight: 1,
                letterSpacing: "-0.04em",
                fontWeight: 300,
                color: "var(--ink)",
              }}
            >
              I.
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--ink-muted)",
                }}
              >
                Studio
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "clamp(1.6rem, 2.8vw, 3.2rem)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.01em",
                  fontWeight: 300,
                  color: "var(--ink)",
                }}
              >
                LO STUDIO
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)",
                  letterSpacing: "0.06em",
                  fontStyle: "italic",
                  color: "var(--ink-muted)",
                }}
              >
                Un approccio visivo allo spazio
              </p>
            </div>
          </div>

          {/* Metadata table */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "max-content 1fr",
              columnGap: "1.5rem",
              rowGap: "0.4rem",
              marginTop: "0.8rem",
              padding: "1.2rem 0",
              borderTop: "1px solid rgba(26,26,24,0.1)",
              borderBottom: "1px solid rgba(26,26,24,0.1)",
            }}
          >
            {[
              ["Fondato", "2019"],
              ["Specializzazione", "Visualizzazione 3D"],
              ["Sede", "Milano, Italia"],
              ["Mercati", "Residenziale · Commerciale · Cultura"],
            ].map(([label, value]) => (
              <React.Fragment key={label}>
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.08em",
                    color: "var(--ink-muted)",
                    lineHeight: 1.8,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.04em",
                    color: "var(--ink-light)",
                    lineHeight: 1.8,
                  }}
                >
                  {value}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Body text in two columns */}
        <div
          ref={bodyRef}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.8rem",
            opacity: 0,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(0.68rem, 0.9vw, 0.78rem)",
              lineHeight: 1.9,
              color: "var(--ink-light)",
            }}
          >
            AQUA Design Thinking nasce dalla convergenza tra rigore
            architettonico e linguaggio visivo contemporaneo. Ogni progetto
            è un atto di traduzione: dallo spazio pensato allo spazio
            percepito.
          </p>
          <p
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(0.68rem, 0.9vw, 0.78rem)",
              lineHeight: 1.9,
              color: "var(--ink-light)",
            }}
          >
            Il nostro lavoro abita la soglia tra tecnica e poesia visiva,
            restituendo all&apos;architettura la sua dimensione sensoriale
            prima ancora che costruita.
          </p>
        </div>

        <span className="page-number" style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}>
          / 5
        </span>
      </div>
    </div>
  );
}

