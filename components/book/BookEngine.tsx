"use client";

// Book engine backed by Three.js for realistic page curvature + lighting.
// Dynamically imported (no SSR) to avoid server-side issues.

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { gsap } from "@/animations/gsap";
import { DURATIONS, EASINGS } from "@/animations/easings";

export interface BookEngineHandle {
  turnForward: (onComplete?: () => void) => void;
  turnBackward: (onComplete?: () => void) => void;
}

interface BookEngineProps {
  children: React.ReactNode;
}

// We render children as DOM pages and use GSAP + CSS 3D for the flip.
// Three.js is used for the ambient paper shader on the canvas beneath.
const BookEngine = forwardRef<BookEngineHandle, BookEngineProps>(
  function BookEngine({ children }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isFlipping = useRef(false);

    // Three.js ambient paper scene
    useEffect(() => {
      let animId: number;
      let THREE: typeof import("three") | null = null;
      let renderer: import("three").WebGLRenderer | null = null;
      let scene: import("three").Scene | null = null;
      let camera: import("three").PerspectiveCamera | null = null;
      let planeMesh: import("three").Mesh | null = null;

      async function init() {
        THREE = await import("three");
        if (!canvasRef.current || !THREE) return;

        renderer = new THREE.WebGLRenderer({
          canvas: canvasRef.current,
          alpha: true,
          antialias: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(
          30,
          window.innerWidth / window.innerHeight,
          0.1,
          100
        );
        camera.position.z = 5;

        // Caustic-light plane
        const geo = new THREE.PlaneGeometry(12, 8, 32, 32);
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(0xf5f0e8),
          roughness: 0.9,
          metalness: 0.0,
          transparent: true,
          opacity: 0.08,
        });
        planeMesh = new THREE.Mesh(geo, mat);
        scene.add(planeMesh);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xa8c5c8, 0.6);
        dirLight.position.set(2, 4, 3);
        scene.add(dirLight);

        const clock = new THREE.Clock();

        function animate() {
          animId = requestAnimationFrame(animate);
          const t = clock.getElapsedTime();

          if (planeMesh) {
            // Subtle vertex-wave for paper breathing
            const pos = (geo.attributes.position as import("three").BufferAttribute);
            const count = pos.count;
            for (let i = 0; i < count; i++) {
              const x = pos.getX(i);
              const y = pos.getY(i);
              const wave = Math.sin(x * 0.5 + t * 0.3) * Math.cos(y * 0.4 + t * 0.2) * 0.02;
              pos.setZ(i, wave);
            }
            pos.needsUpdate = true;
            geo.computeVertexNormals();

            // Drift light
            dirLight.position.x = 2 + Math.sin(t * 0.2) * 0.5;
            dirLight.position.y = 4 + Math.cos(t * 0.15) * 0.3;
          }

          renderer!.render(scene!, camera!);
        }

        animate();

        const handleResize = () => {
          if (!renderer || !camera) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);
      }

      init();

      return () => {
        cancelAnimationFrame(animId);
        renderer?.dispose();
        window.removeEventListener("resize", () => {});
      };
    }, []);

    useImperativeHandle(ref, () => ({
      turnForward(onComplete) {
        if (isFlipping.current || !containerRef.current) return;
        isFlipping.current = true;
        const pages = containerRef.current.querySelectorAll<HTMLElement>("[data-page]");
        const activePage = [...pages].find((p) => p.dataset.active === "true");
        const nextPage = activePage?.nextElementSibling as HTMLElement | null;

        if (!activePage || !nextPage) {
          isFlipping.current = false;
          onComplete?.();
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            isFlipping.current = false;
            onComplete?.();
          },
        });

        tl.to(activePage, {
          rotateY: -180,
          transformOrigin: "right center",
          duration: DURATIONS.breath,
          ease: EASINGS.bookFlip,
        })
          .set(activePage, { "data-active": "false" })
          .set(nextPage, { "data-active": "true" })
          .fromTo(
            nextPage,
            { rotateY: 180, transformOrigin: "left center" },
            {
              rotateY: 0,
              duration: DURATIONS.breath,
              ease: EASINGS.bookFlip,
            },
            "<0.1"
          );
      },

      turnBackward(onComplete) {
        if (isFlipping.current || !containerRef.current) return;
        isFlipping.current = true;
        const pages = containerRef.current.querySelectorAll<HTMLElement>("[data-page]");
        const activePage = [...pages].find((p) => p.dataset.active === "true");
        const prevPage = activePage?.previousElementSibling as HTMLElement | null;

        if (!activePage || !prevPage) {
          isFlipping.current = false;
          onComplete?.();
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            isFlipping.current = false;
            onComplete?.();
          },
        });

        tl.to(activePage, {
          rotateY: 180,
          transformOrigin: "left center",
          duration: DURATIONS.breath,
          ease: EASINGS.bookFlip,
        })
          .set(activePage, { "data-active": "false" })
          .set(prevPage, { "data-active": "true" })
          .fromTo(
            prevPage,
            { rotateY: -180, transformOrigin: "right center" },
            {
              rotateY: 0,
              duration: DURATIONS.breath,
              ease: EASINGS.bookFlip,
            },
            "<0.1"
          );
      },
    }));

    return (
      <div
        ref={containerRef}
        className="relative w-full min-h-screen"
        style={{ perspective: "1200px" }}
      >
        {/* Three.js ambient canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-0"
          style={{ opacity: 0.6 }}
        />

        {/* Book spine shadow */}
        <div className="book-spine" aria-hidden />

        {/* Pages */}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

export default BookEngine;
