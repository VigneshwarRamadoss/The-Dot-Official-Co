"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import type { WorkProject } from "./WorkCard";

interface WorkStackProps {
  projects: WorkProject[];
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Scroll Cards interaction inspired by excited-badge-047946.framer.app.
 * - Desktop (>=1024px, motion enabled): pinned 100svh sticky stage inside a
 *   multi-viewport scroll track driven by the active `[data-scene-scroll]`
 *   container, smoothly advancing and reversing through all six projects with
 *   image parallax and subtle depth transitions.
 * - Tablet/Mobile & prefers-reduced-motion: natural vertical stacked cards
 *   with image above project copy and zero desktop pinning.
 */
export function WorkStack({ projects }: WorkStackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backdropRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stackCardRefs = useRef<(HTMLElement | null)[]>([]);

  const lastActiveRef = useRef(0);
  const smoothedProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [usePinnedStage, setUsePinnedStage] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  /* =======================================================
     MEDIA QUERIES: DESKTOP PINNED VS STACKED FALLBACK
     ======================================================= */
  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMode = () => {
      const reduced = reducedMq.matches;
      setReducedMotion(reduced);
      setUsePinnedStage(desktopMq.matches && !reduced);
    };

    syncMode();
    desktopMq.addEventListener("change", syncMode);
    reducedMq.addEventListener("change", syncMode);

    return () => {
      desktopMq.removeEventListener("change", syncMode);
      reducedMq.removeEventListener("change", syncMode);
    };
  }, []);

  /* =======================================================
     DESKTOP PINNED SCROLL-DRIVEN CARD ENGINE
     ======================================================= */
  useEffect(() => {
    if (!usePinnedStage) return;

    const track = trackRef.current;
    if (!track) return;

    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const totalSteps = Math.max(1, projects.length - 1);

    const getScroller = () =>
      track.closest<HTMLElement>("[data-scene-scroll]") ?? null;

    const readRawProgress = () => {
      const scroller = getScroller();
      if (scroller && scroller.dataset.active !== "true") {
        return targetProgressRef.current;
      }

      const trackRect = track.getBoundingClientRect();
      const scrollerTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const viewportHeight = scroller
        ? scroller.clientHeight
        : window.innerHeight;
      const scrollableDistance = Math.max(
        1,
        track.offsetHeight - viewportHeight
      );
      const scrolledIntoTrack = scrollerTop - trackRect.top;
      const ratio = clamp(scrolledIntoTrack / scrollableDistance, 0, 1);
      return ratio * totalSteps;
    };

    const paintProgress = (progress: number) => {
      for (let i = 0; i < projects.length; i += 1) {
        const delta = i - progress;
        const absDelta = Math.abs(delta);
        const card = cardRefs.current[i];
        const parallax = parallaxRefs.current[i];
        const backdrop = backdropRefs.current[i];

        if (backdrop) {
          backdrop.style.opacity = clamp(1 - absDelta, 0, 1).toFixed(3);
        }

        if (!card) continue;

        if (absDelta > 1.15) {
          card.style.opacity = "0";
          card.style.visibility = "hidden";
          card.style.pointerEvents = "none";
          card.style.zIndex = String(i);
          continue;
        }

        const scale = 0.97 + 0.03 * (1 - clamp(absDelta, 0, 1));
        const translateYPercent = delta >= 0 ? delta * 98 : delta * 12;
        // Keep the sliding card 100% opaque across its central takeover
        // while fading out the receding behind card so text never bleeds through.
        const opacity =
          delta >= 0
            ? clamp((1.05 - delta) * 5, 0, 1)
            : clamp(1 + delta * 1.9, 0, 1);
        const blurPx =
          !coarsePointer && delta < -0.08
            ? Math.min(3, Math.abs(delta) * 3)
            : 0;

        card.style.visibility = "visible";
        card.style.opacity = opacity.toFixed(3);
        card.style.pointerEvents = absDelta < 0.45 ? "auto" : "none";
        card.style.zIndex = String(20 + i);
        card.style.transform = `translate3d(0, ${translateYPercent.toFixed(
          2
        )}%, 0) scale(${scale.toFixed(4)})`;
        card.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "";

        if (parallax) {
          const parallaxY = clamp(-delta * 28, -28, 28);
          parallax.style.transform = `translate3d(0, ${parallaxY.toFixed(
            2
          )}px, 0)`;
        }
      }
    };

    // Initialize immediately at current position
    const initial = readRawProgress();
    targetProgressRef.current = initial;
    smoothedProgressRef.current = initial;
    lastActiveRef.current = clamp(Math.round(initial), 0, totalSteps);
    paintProgress(initial);

    const onScroll = () => {
      targetProgressRef.current = readRawProgress();
    };

    const onSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ section?: string }>).detail;
      if (detail?.section === "work") {
        window.requestAnimationFrame(() => {
          const fresh = readRawProgress();
          targetProgressRef.current = fresh;
          smoothedProgressRef.current = fresh;
          const idx = clamp(Math.round(fresh), 0, totalSteps);
          lastActiveRef.current = idx;
          setActiveIndex(idx);
          paintProgress(fresh);
        });
      }
    };

    const scroller = getScroller();
    const scrollTarget: HTMLElement | Window = scroller ?? window;
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("dot:section-change", onSectionChange);

    const tick = () => {
      const activeScroller = getScroller();
      if (activeScroller && activeScroller.dataset.active !== "true") {
        return;
      }

      const target = targetProgressRef.current;
      const current = smoothedProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0008 && current !== target) {
        smoothedProgressRef.current = target;
        paintProgress(target);
      } else if (Math.abs(diff) >= 0.0008) {
        const next = current + diff * 0.18;
        smoothedProgressRef.current = next;
        paintProgress(next);
      }

      const nearest = clamp(
        Math.round(smoothedProgressRef.current),
        0,
        totalSteps
      );
      if (nearest !== lastActiveRef.current) {
        lastActiveRef.current = nearest;
        setActiveIndex(nearest);
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      scrollTarget.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("dot:section-change", onSectionChange);
    };
  }, [projects.length, usePinnedStage]);

  /* =======================================================
     STACKED MODE (MOBILE / TABLET / REDUCED MOTION)
     ======================================================= */
  useEffect(() => {
    if (usePinnedStage) return;

    const track = trackRef.current;
    const scroller = track?.closest<HTMLElement>("[data-scene-scroll]") ?? null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute("data-project-index");
          const idx = idxAttr ? Number(idxAttr) : NaN;
          if (!Number.isNaN(idx) && idx !== lastActiveRef.current) {
            lastActiveRef.current = idx;
            setActiveIndex(idx);
          }
        }
      },
      {
        root: scroller,
        threshold: 0.5,
      }
    );

    stackCardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => {
      observer.disconnect();
    };
  }, [projects.length, usePinnedStage]);

  const scrollToProject = (index: number) => {
    const track = trackRef.current;
    if (!track) return;

    if (!usePinnedStage) {
      stackCardRefs.current[index]?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
      return;
    }

    const scroller = track.closest<HTMLElement>("[data-scene-scroll]") ?? null;
    const viewportHeight = scroller
      ? scroller.clientHeight
      : window.innerHeight;
    const scrollableDistance = Math.max(
      1,
      track.offsetHeight - viewportHeight
    );
    const totalSteps = Math.max(1, projects.length - 1);
    const ratio = index / totalSteps;

    const trackTop = scroller
      ? track.offsetTop
      : window.scrollY + track.getBoundingClientRect().top;
    const targetTop = trackTop + ratio * scrollableDistance;

    if (scroller) {
      scroller.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });
    }
  };

  /* =======================================================
     PINNED DESKTOP SCROLL STAGE
     ======================================================= */
  if (usePinnedStage) {
    const totalSteps = Math.max(1, projects.length - 1);

    return (
      <div
        ref={trackRef}
        style={{
          height: `calc(100svh + ${totalSteps * 78}svh)`,
        }}
        className="relative w-full"
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden bg-white px-4 pb-8 pt-[76px] md:px-8 md:pb-10 lg:pt-[80px]">
          {/* LAYER 1 & LAYER 2: Bounded crossfading project background + uniform translucent light veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white"
          >
            {projects.map((project, index) => (
              <div
                key={`bg-${project.slug}`}
                ref={(el) => {
                  backdropRefs.current[index] = el;
                }}
                style={{
                  opacity: index === 0 ? 1 : 0,
                }}
                className="absolute inset-0 will-change-[opacity]"
              >
                <Image
                  src={project.image}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="100vw"
                  priority
                  className="h-full w-full scale-[1.02] object-cover"
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-white/[0.84]" />
          </div>

          {/* LAYER 3: CENTERED HEADER + PROGRESS CONTROLS */}
          <div className="relative z-20 mx-auto w-full max-w-[1440px] shrink-0 px-4 pb-4 md:px-28">
            <div className="mx-auto max-w-[1000px] text-center">
              <h2 className="font-sora text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.0] tracking-[-0.05em] text-[#181818]">
                Selected{" "}
                <span className="font-editorial font-normal italic tracking-[-0.03em]">
                  Work
                </span>
              </h2>
            </div>

            <div className="mt-2 flex items-center justify-center gap-3 md:mt-0 md:flex-col md:items-end md:gap-2 md:absolute md:right-28 md:top-1/2 md:-translate-y-1/2 lg:right-32">
              <span className="font-sora text-[11px] font-semibold tabular-nums tracking-[0.18em] text-black/50">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>

              <div
                role="tablist"
                aria-label="Jump to project"
                className="flex items-center gap-1.5"
              >
                {projects.map((project, index) => {
                  const current = index === activeIndex;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={current}
                      aria-label={`Project ${project.number}: ${project.title}`}
                      onClick={() => scrollToProject(index)}
                      className={[
                        "h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181818]",
                        current
                          ? "w-7 bg-[#181818]"
                          : "w-2 bg-black/20 hover:bg-black/45",
                      ].join(" ")}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTERED SPLIT CARD DECK */}
          <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1060px] flex-1 items-center justify-center py-2">
            <div className="relative h-[min(510px,64svh)] w-full">
              {projects.map((project, index) => {
                const isReversed = index % 2 === 1;

                return (
                  <article
                    key={project.slug}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    aria-hidden={index !== activeIndex}
                    style={{
                      visibility: index === 0 ? "visible" : "hidden",
                      opacity: index === 0 ? 1 : 0,
                    }}
                    className={[
                      "absolute inset-0 flex w-full overflow-hidden rounded-[26px]",
                      "border border-black/[0.08] bg-[#F7F6F2]",
                      "shadow-[0_26px_70px_rgba(0,0,0,0.08)]",
                      "will-change-transform origin-center",
                      isReversed ? "flex-row-reverse" : "flex-row",
                    ].join(" ")}
                  >
                    {/* Media Pane with Reference Inset Parallax */}
                    <div className="relative h-full w-[47%] shrink-0 p-3.5">
                      <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-[#EAE7E1]">
                        <div
                          ref={(el) => {
                            parallaxRefs.current[index] = el;
                          }}
                          className="absolute -inset-[28px] will-change-transform"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 92vw, 500px"
                            priority={index < 2}
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Content Pane */}
                    <div className="flex flex-1 flex-col justify-between p-8 lg:p-10">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-sora text-[11px] font-semibold uppercase tracking-[0.2em] text-black/48 tabular-nums">
                            {project.number}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-black/[0.14]"
                          />
                          <span className="font-sora text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40">
                            {project.client}
                          </span>
                        </div>

                        <h3 className="mt-5 font-sora text-[30px] font-bold leading-[1.02] tracking-[-0.04em] text-[#181818] xl:text-[34px]">
                          {project.title}
                        </h3>

                        {project.summary && (
                          <p className="mt-4 font-sora text-[13.5px] leading-[1.62] text-black/68 xl:text-[14px]">
                            {project.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-black/[0.08] bg-white px-3 py-1.5 font-sora text-[10px] font-semibold uppercase tracking-[0.08em] text-black/58"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* BOTTOM HINT */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] shrink-0 items-center justify-between pt-2">
            <span className="font-sora text-[9px] font-semibold uppercase tracking-[0.22em] text-black/32">
              {activeIndex < projects.length - 1
                ? "Scroll to explore projects"
                : "All six case highlights explored"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* =======================================================
     TABLET / MOBILE / REDUCED-MOTION STACKED CARDS
     ======================================================= */
  return (
    <div ref={trackRef} className="relative w-full bg-white">
      {/* LAYER 1 & LAYER 2: Sticky bounded active-project background for stacked view */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-[100svh] w-full overflow-hidden bg-white"
      >
        {projects.map((project, index) => (
          <div
            key={`stack-bg-${project.slug}`}
            className={[
              "absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
              index === activeIndex ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <Image
              src={project.image}
              alt=""
              width={1600}
              height={1000}
              sizes="100vw"
              priority
              className="h-full w-full scale-[1.02] object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-white/[0.84]" />
      </div>

      {/* LAYER 3: FOREGROUND CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-16 pt-[68px] sm:px-6 md:px-8 md:pb-24 md:pt-24">
        {/* HEADER */}
        <div className="flex items-center justify-center pb-6 text-center md:px-24 md:pb-8">
          <h2 className="font-sora text-[clamp(28px,7vw,36px)] font-bold leading-[1.02] tracking-[-0.05em] text-[#181818] md:text-[clamp(34px,4.5vw,56px)]">
            Selected{" "}
            <span className="font-editorial font-normal italic tracking-[-0.03em]">
              Work
            </span>
          </h2>
        </div>

      {/* VERTICAL STACKED PROJECT CARDS */}
      <div className="flex flex-col gap-5 md:gap-6">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            data-project-index={index}
            ref={(el) => {
              stackCardRefs.current[index] = el;
            }}
            className="flex flex-col overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#FAFAF8] shadow-[0_14px_36px_rgba(0,0,0,0.05)] md:rounded-[22px] lg:flex-row"
          >
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#EAE7E1] lg:aspect-auto lg:min-h-[320px] lg:w-[44%]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                priority={index < 2}
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-sora text-[11px] font-semibold uppercase tracking-[0.2em] text-black/48 tabular-nums">
                    {project.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-black/[0.14]"
                  />
                  <span className="font-sora text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40">
                    {project.client}
                  </span>
                </div>

                <h3 className="mt-3.5 font-sora text-[23px] font-bold leading-[1.06] tracking-[-0.04em] text-[#181818] min-[360px]:text-[25px] md:mt-4 md:text-[30px]">
                  {project.title}
                </h3>

                {project.summary && (
                  <p className="mt-2.5 font-sora text-[13.5px] leading-[1.6] text-black/68 md:mt-3">
                    {project.summary}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/[0.08] bg-white px-2.5 py-1 font-sora text-[10px] font-semibold uppercase tracking-[0.08em] text-black/58"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      </div>
    </div>
  );
}
