"use client";

import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

import { Hero } from "./Hero";
import { HeroBand } from "./HeroBand";
import { About } from "./About";
import { TrustedClients } from "./TrustedClients";
import { WhyUs } from "./WhyUs";
import { Footer } from "./Footer";

interface HomeSceneProps {
  heroReady: boolean;
  onHeroMenuReady: () => void;
}

export function HomeScene({
  heroReady,
  onHeroMenuReady,
}: HomeSceneProps) {
  const whyWrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSafeReducedMotion();
  const [curveDepth, setCurveDepth] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const whyEl = whyWrapperRef.current;
    if (!whyEl) return;

    const scrollerEl = whyEl.closest<HTMLElement>("[data-scene-scroll]");
    let frame: number | null = null;

    const updateCurve = () => {
      frame = null;
      const rect = whyEl.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const maxDepth = window.innerWidth >= 768 ? 42 : 24;

      /* Morph from flat (0) into a slight downward curve as WhyUs lifts */
      const startBottom = viewportH + 80;
      const endBottom = viewportH * 0.55;
      const raw =
        (startBottom - rect.bottom) / Math.max(startBottom - endBottom, 1);
      const progress = Math.min(Math.max(raw, 0), 1);

      setCurveDepth(Math.round(progress * maxDepth));
    };

    const scheduleUpdate = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(updateCurve);
    };

    scheduleUpdate();

    scrollerEl?.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      scrollerEl?.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [reducedMotion]);

  const activeCurve = reducedMotion ? 32 : curveDepth;

  return (
    <div
      className="
        relative
        min-h-screen

        overflow-x-clip

        bg-black
        text-brand
      "
    >
      <div className="relative z-20 bg-white">
        <Hero
          isReady={
            heroReady
          }

          onMenuReady={
            onHeroMenuReady
          }
        />

        <HeroBand />

        <About />

        <TrustedClients />
      </div>

      {/* WhyUs forms a slight inverted curve at the bottom as it lifts over the black footer */}
      <div
        ref={whyWrapperRef}
        className="relative z-20 overflow-hidden bg-white"
        style={{
          borderBottomLeftRadius: `50% ${activeCurve}px`,
          borderBottomRightRadius: `50% ${activeCurve}px`,
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.28)",
        }}
      >
        <WhyUs />
      </div>

      <Footer parallaxReveal />
    </div>
  );
}
