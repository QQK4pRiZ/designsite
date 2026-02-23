"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/animations/gsap";
import { EASINGS, DURATIONS } from "@/animations/easings";

interface BookSpreadProps {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  pageLeft?: number;
  pageRight?: number;
  isActive?: boolean;
}

export default function BookSpread({
  leftContent,
  rightContent,
  pageLeft,
  pageRight,
  isActive = false,
}: BookSpreadProps) {
  const spreadRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // Caustic hover effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const caustics = spreadRef.current?.querySelectorAll<HTMLElement>(".aqua-caustic");
    if (!caustics) return;

    const rect = spreadRef.current!.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    caustics.forEach((c) => {
      c.style.background = `radial-gradient(ellipse 50% 35% at ${x}% ${y}%, rgba(168,197,200,0.10) 0%, transparent 70%)`;
      gsap.to(c, { opacity: 1, duration: 0.6, ease: EASINGS.fade });
    });
  };

  const handleMouseLeave = () => {
    const caustics = spreadRef.current?.querySelectorAll<HTMLElement>(".aqua-caustic");
    caustics?.forEach((c) => {
      gsap.to(c, { opacity: 0, duration: 1.2, ease: EASINGS.fade });
    });
  };

  // Page corner lift
  useEffect(() => {
    const corners = spreadRef.current?.querySelectorAll<HTMLElement>("[data-corner]");
    if (!corners) return;

    corners.forEach((corner) => {
      const parent = corner.closest("[data-page-side]");
      parent?.addEventListener("mouseenter", () => {
        gsap.to(corner, { scale: 1.08, duration: 0.5, ease: EASINGS.micro });
      });
      parent?.addEventListener("mouseleave", () => {
        gsap.to(corner, { scale: 1, duration: 0.4, ease: EASINGS.micro });
      });
    });
  }, []);

  return (
    <div
      ref={spreadRef}
      data-page
      data-active={isActive ? "true" : "false"}
      className="spread-container will-change-transform backface-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: isActive ? "grid" : "none",
        transformStyle: "preserve-3d",
      }}
    >
      {/* LEFT PAGE */}
      <div ref={leftRef} className="spread-left" data-page-side="left">
        <div className="aqua-caustic" aria-hidden />
        {leftContent}
        {pageLeft && (
          <span className="page-number" style={{ left: "clamp(1.5rem,4vw,3.5rem)" }}>
            {pageLeft}
          </span>
        )}
        {/* Corner lift indicator */}
        <div
          data-corner
          className="absolute top-0 left-0 w-16 h-16 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,0,0,0.04) 0%, transparent 60%)",
            transformOrigin: "top left",
          }}
          aria-hidden
        />
      </div>

      {/* RIGHT PAGE */}
      <div ref={rightRef} className="spread-right" data-page-side="right">
        <div className="aqua-caustic" aria-hidden />
        {rightContent}
        {pageRight && (
          <span className="page-number" style={{ right: "clamp(1.5rem,4vw,3.5rem)" }}>
            {pageRight}
          </span>
        )}
        {/* Corner lift indicator */}
        <div
          data-corner
          className="absolute top-0 right-0 w-16 h-16 pointer-events-none"
          style={{
            background:
              "linear-gradient(-135deg, rgba(0,0,0,0.04) 0%, transparent 60%)",
            transformOrigin: "top right",
          }}
          aria-hidden
        />
      </div>
    </div>
  );
}
