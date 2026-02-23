"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useBookState, type Chapter } from "@/hooks/useBookState";
import { useLenis } from "@/hooks/useLenis";

// Dynamic imports for heavy components (no SSR)
const Cursor = dynamic(() => import("@/components/Cursor"), { ssr: false });
const Preloader = dynamic(() => import("@/components/Preloader"), { ssr: false });
const Navigation = dynamic(() => import("@/components/Navigation"), { ssr: false });
const PageTurner = dynamic(() => import("@/components/PageTurner"), { ssr: false });
const ProjectBook = dynamic(() => import("@/components/ProjectBook"), { ssr: false });

// Spread sections
import StudioSpread from "@/components/sections/StudioSpread";
import ServiziSpread from "@/components/sections/ServiziSpread";
import ProgettiSpread from "@/components/sections/ProgettiSpread";
import MetodoSpread from "@/components/sections/MetodoSpread";
import ContattiSpread from "@/components/sections/ContattiSpread";

const CHAPTER_ORDER: Chapter[] = ["studio", "servizi", "progetti", "metodo", "contatti"];

export default function AquaPage() {
  useLenis();

  const {
    isOpen,
    activeChapter,
    activeProjectId,
    openBook,
    goToChapter,
    openProject,
    closeProject,
  } = useBookState();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNextChapter = () => {
    const idx = CHAPTER_ORDER.indexOf(activeChapter);
    if (idx < CHAPTER_ORDER.length - 1) goToChapter(CHAPTER_ORDER[idx + 1]);
  };

  const handlePrevChapter = () => {
    const idx = CHAPTER_ORDER.indexOf(activeChapter);
    if (idx > 0) goToChapter(CHAPTER_ORDER[idx - 1]);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") handleNextChapter();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") handlePrevChapter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, activeChapter]);

  if (!mounted) return null;

  return (
    <>
      <Cursor />

      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden />

      {/* Preloader / Cover */}
      {!isOpen && <Preloader onComplete={openBook} />}

      {/* Main book */}
      {isOpen && (
        <>
          <Navigation
            activeChapter={activeChapter}
            onNavigate={goToChapter}
            isVisible={isOpen}
          />

          <main className="w-full" style={{ position: "relative", height: "100dvh" }}>
            {/* Studio */}
            <div
              className="spread-container"
              style={{
                position: "absolute", inset: 0,
                opacity: activeChapter === "studio" ? 1 : 0,
                pointerEvents: activeChapter === "studio" ? "auto" : "none",
                zIndex: activeChapter === "studio" ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <StudioSpread />
            </div>

            {/* Servizi */}
            <div
              className="spread-container"
              style={{
                position: "absolute", inset: 0,
                opacity: activeChapter === "servizi" ? 1 : 0,
                pointerEvents: activeChapter === "servizi" ? "auto" : "none",
                zIndex: activeChapter === "servizi" ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <ServiziSpread />
            </div>

            {/* Progetti */}
            <div
              className="spread-container"
              style={{
                position: "absolute", inset: 0,
                opacity: activeChapter === "progetti" ? 1 : 0,
                pointerEvents: activeChapter === "progetti" ? "auto" : "none",
                zIndex: activeChapter === "progetti" ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <ProgettiSpread onOpenProject={openProject} />
            </div>

            {/* Metodo */}
            <div
              className="spread-container"
              style={{
                position: "absolute", inset: 0,
                opacity: activeChapter === "metodo" ? 1 : 0,
                pointerEvents: activeChapter === "metodo" ? "auto" : "none",
                zIndex: activeChapter === "metodo" ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <MetodoSpread />
            </div>

            {/* Contatti */}
            <div
              className="spread-container"
              style={{
                position: "absolute", inset: 0,
                opacity: activeChapter === "contatti" ? 1 : 0,
                pointerEvents: activeChapter === "contatti" ? "auto" : "none",
                zIndex: activeChapter === "contatti" ? 1 : 0,
                transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1)",
              }}
            >
              <ContattiSpread />
            </div>
          </main>

          <PageTurner
            activeChapter={activeChapter}
            chapters={CHAPTER_ORDER}
            onNext={handleNextChapter}
            onPrev={handlePrevChapter}
            isVisible={isOpen}
          />

          {/* Project overlay */}
          {activeProjectId && (
            <ProjectBook projectId={activeProjectId} onClose={closeProject} />
          )}
        </>
      )}
    </>
  );
}

