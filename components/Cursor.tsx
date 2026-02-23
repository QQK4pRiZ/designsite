"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useCursor } from "@/hooks/useCursor";

export default function Cursor() {
  const { dotRef, ringRef } = useCursor();

  return (
    <>
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-[9998]"
        style={{
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          marginLeft: -16,
          marginTop: -16,
          borderRadius: "50%",
          border: "1px solid rgba(26,26,24,0.5)",
          mixBlendMode: "multiply",
          willChange: "transform",
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-[9998]"
        style={{
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          marginLeft: -2.5,
          marginTop: -2.5,
          borderRadius: "50%",
          backgroundColor: "var(--ink)",
          willChange: "transform",
        }}
      />
    </>
  );
}
