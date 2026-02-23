"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

const STEPS = [
  {
    num: "I",
    title: "Ascolto",
    desc: "Ogni progetto inizia con una conversazione profonda. Ascoltiamo l'architetto, il paesaggio, la luce.",
  },
  {
    num: "II",
    title: "Ricerca",
    desc: "Studiamo il contesto, i materiali, l'atmosfera. La ricerca visiva guida ogni decisione.",
  },
  {
    num: "III",
    title: "Costruzione",
    desc: "Modelliamo lo spazio in tre dimensioni con la stessa cura con cui si costruisce il reale.",
  },
  {
    num: "IV",
    title: "Luce",
    desc: "Simuliamo la luce naturale con algoritmi di raytracing fisicamente accurati.",
  },
  {
    num: "V",
    title: "Raffinamento",
    desc: "Il post-produzione è sempre editoriale: piacere della materia, non effetto speciale.",
  },
];

const METODO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80&auto=format&fit=crop";

export default function MetodoSpread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = stepsRef.current?.querySelectorAll("li") ?? [];
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(imageRef.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: DURATIONS.breath, ease: EASINGS.reveal })
        .fromTo(titleRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal }, "-=1.2")
        .fromTo(items, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.1 }, "-=0.7");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="contents">
      {/* LEFT — full-bleed image + quote overlay */}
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
            backgroundImage: `url(${METODO_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0,
          }}
          aria-label="Processo di lavoro AQUA"
        />
        {/* subtle vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35) 100%)",
            pointerEvents: "none",
          }}
        />
        <span
          className="page-number"
          style={{ left: "clamp(1.5rem,4vw,3.5rem)", color: "rgba(255,255,255,0.5)" }}
        >
          10
        </span>
      </div>

      {/* RIGHT — methodology steps */}
      <div
        className="spread-right"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "clamp(3.5rem,6vw,6rem) clamp(2.5rem,5vw,5rem) clamp(2.5rem,4vw,4rem)",
          backgroundColor: "var(--paper)",
        }}
      >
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
            Capitolo IV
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
              IV.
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
              Il<br />Metodo
            </h2>
          </div>
          <div style={{ height: "1px", backgroundColor: "rgba(26,26,24,0.15)", marginTop: "0.4rem" }} />
        </div>

        <ol ref={stepsRef} className="flex flex-col gap-0 list-none" style={{ flex: 1, justifyContent: "center", display: "flex", flexDirection: "column" }}>
          {STEPS.map((step) => (
            <li
              key={step.num}
              style={{
                display: "grid",
                gridTemplateColumns: "1.8rem 1fr",
                gap: "1rem",
                padding: "1rem 0",
                borderBottom: "1px solid rgba(26,26,24,0.08)",
                opacity: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.08em",
                  color: "var(--aqua-deep)",
                  fontStyle: "italic",
                  paddingTop: "0.1rem",
                }}
              >
                {step.num}
              </span>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(0.78rem, 1vw, 0.9rem)",
                    color: "var(--ink)",
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                    marginBottom: "0.3rem",
                  }}
                >
                  {step.title}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(0.68rem, 0.9vw, 0.76rem)",
                    lineHeight: 1.75,
                    color: "var(--ink-muted)",
                  }}
                >
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <span className="page-number" style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}>
          11
        </span>
      </div>
    </div>
  );
}
