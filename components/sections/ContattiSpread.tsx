"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";
import { motion } from "framer-motion";

const CONTATTI_IMAGE =
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=85&auto=format&fit=crop";

export default function ContattiSpread() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(imageRef.current, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: DURATIONS.breath, ease: EASINGS.reveal })
        .fromTo(titleRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.cinema, ease: EASINGS.reveal }, "-=1.2")
        .fromTo(infoRef.current?.querySelectorAll("[data-info]") ?? [], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.stagger, stagger: 0.1 }, "-=0.8")
        .fromTo(formRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: DURATIONS.slow, ease: EASINGS.fade }, "-=0.6");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const fd = new FormData(e.currentTarget);
    const payload = {
      nome: fd.get("nome") as string,
      email: fd.get("email") as string,
      progetto: fd.get("progetto") as string,
      messaggio: fd.get("messaggio") as string,
    };

    try {
      const res = await fetch("/api/contatti", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Errore durante l'invio.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Errore durante l'invio. Riprova.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="contents">
      {/* LEFT — full-bleed image + info overlay */}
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
            backgroundImage: `url(${CONTATTI_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0,
          }}
          aria-label="Studio AQUA Design Thinking"
        />
        {/* dark gradient for info readability */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.72) 100%)",
            pointerEvents: "none",
          }}
        />
        {/* Contact info overlaid at bottom */}
        <div
          ref={infoRef}
          style={{
            position: "absolute",
            bottom: "clamp(3.5rem,5vw,5.5rem)",
            left: "clamp(2rem,4vw,4rem)",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          <div data-info style={{ opacity: 0 }}>
            <span
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.55rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: "0.3rem",
              }}
            >
              Studio
            </span>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(0.78rem, 1vw, 0.9rem)",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              Via della Moscova, 18<br />20121 Milano, Italia
            </p>
          </div>
          <div data-info style={{ opacity: 0 }}>
            <span
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.55rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                display: "block",
                marginBottom: "0.3rem",
              }}
            >
              Contatto
            </span>
            <a
              href="mailto:studio@aquadt.com"
              data-cursor
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(0.78rem, 1vw, 0.9rem)",
                color: "rgba(255,255,255,0.88)",
                textDecoration: "none",
              }}
            >
              studio@aquadt.com
            </a>
          </div>
          <div data-info style={{ display: "flex", gap: "1.2rem", opacity: 0 }}>
            {["Instagram", "LinkedIn", "Behance"].map((s) => (
              <a
                key={s}
                href="#"
                data-cursor
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.58rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.9)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)")
                }
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <span
          className="page-number"
          style={{ left: "clamp(1.5rem,4vw,3.5rem)", color: "rgba(255,255,255,0.4)" }}
        >
          12
        </span>
      </div>

      {/* RIGHT — form or confirmation */}
      <div className="spread-right flex flex-col justify-center gap-8">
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
            Capitolo V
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
              V.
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
              Inizia<br />un progetto
            </h2>
          </div>
          <div style={{ height: "1px", backgroundColor: "rgba(26,26,24,0.15)", marginTop: "0.4rem" }} />
        </div>

        {!submitted ? (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 max-w-xs"
            style={{ opacity: 0 }}
          >
            {[
              { label: "Nome e cognome", name: "nome", type: "text", placeholder: "Mario Rossi" },
              { label: "Email", name: "email", type: "email", placeholder: "mario@studio.it" },
              { label: "Tipologia progetto", name: "progetto", type: "text", placeholder: "Residenziale, commerciale…" },
            ].map((field) => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "0.6rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--ink-muted)",
                  }}
                >
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  required
                  disabled={loading}
                  style={{
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid rgba(26,26,24,0.25)",
                    padding: "0.5rem 0",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(0.78rem, 1vw, 0.88rem)",
                    color: "var(--ink)",
                    outline: "none",
                    width: "100%",
                    transition: "border-color 0.3s ease",
                    opacity: loading ? 0.5 : 1,
                  }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--ink)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "rgba(26,26,24,0.25)")}
                />
              </div>
            ))}

            {/* Message textarea */}
            <div className="flex flex-col gap-1.5">
              <label
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--ink-muted)",
                }}
              >
                Messaggio (opzionale)
              </label>
              <textarea
                name="messaggio"
                placeholder="Descrivi brevemente il progetto…"
                rows={3}
                disabled={loading}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid rgba(26,26,24,0.25)",
                  padding: "0.5rem 0",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "clamp(0.78rem, 1vw, 0.88rem)",
                  color: "var(--ink)",
                  outline: "none",
                  width: "100%",
                  resize: "none",
                  transition: "border-color 0.3s ease",
                  opacity: loading ? 0.5 : 1,
                }}
                onFocus={(e) => (e.target.style.borderBottomColor = "var(--ink)")}
                onBlur={(e) => (e.target.style.borderBottomColor = "rgba(26,26,24,0.25)")}
              />
            </div>

            {/* Error message */}
            {error && (
              <p style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.65rem",
                color: "#b94040",
                letterSpacing: "0.04em",
              }}>
                {error}
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={loading ? {} : { letterSpacing: "0.24em" }}
              transition={{ duration: 0.35 }}
              data-cursor
              disabled={loading}
              style={{
                marginTop: "1rem",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--ink)",
                padding: "0.6rem 0",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--ink)",
                cursor: loading ? "default" : "pointer",
                textAlign: "left",
                opacity: loading ? 0.5 : 1,
                transition: "opacity 0.3s ease",
              }}
            >
              {loading ? "Invio in corso…" : "Invia il progetto →"}
            </motion.button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-4 max-w-xs"
          >
            <span
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                fontStyle: "italic",
                color: "var(--ink)",
              }}
            >
              Grazie.
            </span>
            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(0.78rem, 1vw, 0.88rem)",
                lineHeight: 1.7,
                color: "var(--ink-muted)",
              }}
            >
              La tua richiesta è stata ricevuta.
              Ti risponderemo entro 48 ore.
            </p>
          </motion.div>
        )}

        <span className="page-number" style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}>
          13
        </span>
      </div>
    </div>
  );
}
