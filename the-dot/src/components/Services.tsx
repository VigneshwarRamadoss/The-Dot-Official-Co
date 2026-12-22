"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";

import { ServiceCard, type ServiceArtworkType } from "./ServiceCard";

interface ServiceItem {
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  artworkType: ServiceArtworkType;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Web & App Development",
    shortTitle: "Web & App",
    description:
      "Digital experiences designed to perform. We build responsive websites, e-commerce platforms and mobile applications tailored to your business.",
    items: [
      "Website Design",
      "Web Development",
      "E-commerce",
      "Mobile Applications",
    ],
    artworkType: "experience",
  },
  {
    title: "Custom Software Solutions",
    shortTitle: "Software",
    description:
      "We simplify complex business operations through technology. From custom platforms to workflow automation, we build solutions around the way you work.",
    items: [
      "Custom Software",
      "SaaS",
      "Business Automation",
      "Integrations",
    ],
    artworkType: "product",
  },
  {
    title: "Content Creation & Production",
    shortTitle: "Content",
    description:
      "Content that captures attention and communicates your brand. We plan, shoot and produce content that gives your business a distinct voice.",
    items: [
      "Reels",
      "Photography",
      "Videography",
      "Creative Campaigns",
    ],
    artworkType: "brand",
  },
  {
    title: "Social Media & Digital Marketing",
    shortTitle: "Marketing",
    description:
      "We help brands build visibility, connect with audiences and grow their digital presence through strategic content and marketing.",
    items: [
      "Social Media Management",
      "SEO",
      "Digital Marketing",
      "Brand Strategy",
    ],
    artworkType: "growth",
  },
];

// Bounded 5-slot virtual window around the centered card:
//   -1 (left preview), 0 (active center), +1 (right preview), and -2 / +2 offscreen buffers.
const VIRTUAL_OFFSETS = [-2, -1, 0, 1, 2] as const;

// Initial logical index 1 -> Container 02 centered (01 <- [02] -> 03).
const INITIAL_VIRTUAL_INDEX = 1;

const WHEEL_THRESHOLD = 48;
const STEP_COOLDOWN_MS = 460;
const WHEEL_IDLE_RESET_MS = 140;

interface CarouselMetrics {
  viewportWidth: number;
  cardWidth: number;
  cardHeight: number;
  gap: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function modIndex(value: number, length: number) {
  return ((value % length) + length) % length;
}

function computeCarouselMetrics(
  viewportWidth: number,
  viewportHeight: number
): CarouselMetrics {
  const safeWidth = Math.max(320, Math.round(viewportWidth));
  const safeHeight = viewportHeight > 0 ? Math.round(viewportHeight) : 900;

  // Desktop (>= 960px): 100% centered folder + ~50% adjacent previews,
  // constrained gracefully so centered heading, logo, indicator, and cards fit in 100svh.
  if (safeWidth >= 960) {
    const gap = clamp(Math.round(safeWidth * 0.032), 20, 52);
    const idealWidth = Math.min(880, Math.round((safeWidth - 2 * gap) / 2));
    const idealHeight = Math.max(290, Math.round(idealWidth * 0.625));
    const availableHeight = Math.max(264, safeHeight - 310);
    const cardHeight = Math.min(idealHeight, availableHeight);
    const cardWidth =
      idealHeight > availableHeight
        ? clamp(Math.round(cardHeight / 0.625), 420, idealWidth)
        : idealWidth;

    return {
      viewportWidth: safeWidth,
      cardWidth,
      cardHeight,
      gap,
    };
  }

  // Tablet (620px..959px): readable landscape 16:10 central card with neighbouring previews
  if (safeWidth >= 620) {
    const gap = 18;
    const idealWidth = Math.round(clamp(safeWidth * 0.58, 390, 480));
    const idealHeight = Math.round(idealWidth * 0.625);
    const availableHeight = Math.max(260, safeHeight - 255);
    const cardHeight = Math.min(idealHeight, availableHeight);
    const cardWidth =
      idealHeight > availableHeight
        ? clamp(Math.round(cardHeight / 0.625), 350, idealWidth)
        : idealWidth;

    return {
      viewportWidth: safeWidth,
      cardWidth,
      cardHeight,
      gap,
    };
  }

  // Mobile (< 620px): readable horizontal carousel card with subtle edge previews
  const gap = 12;
  const cardWidth = Math.round(clamp(safeWidth - 52, 252, 336));
  const availableHeight = Math.max(236, safeHeight - 246);
  const cardHeight = Math.round(
    clamp(Math.max(238, cardWidth * 0.85), 236, availableHeight)
  );
  return {
    viewportWidth: safeWidth,
    cardWidth,
    cardHeight,
    gap,
  };
}

interface ServicesProps {
  asMainHeading?: boolean;
}

/**
 * Single-Viewport Infinite Circular Services Carousel.
 * Starts at Container 02 (`01 <- [02] -> 03`) and advances infinitely via
 * scoped vertical wheel/trackpad gestures, vertical touch swipe, arrow keys,
 * or adjacent-card clicks without moving the section vertically.
 */
export function Services({ asMainHeading = false }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [virtualIndex, setVirtualIndex] = useState(INITIAL_VIRTUAL_INDEX);
  const virtualIndexRef = useRef(INITIAL_VIRTUAL_INDEX);
  const trackX = useMotionValue(-INITIAL_VIRTUAL_INDEX * (674 + 46));
  const animControlsRef = useRef<{ stop: () => void } | null>(null);
  const lastStepTimeRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [hoveredSlotId, setHoveredSlotId] = useState<number | null>(null);
  const [focusedSlotId, setFocusedSlotId] = useState<number | null>(null);
  const [openedServiceIdx, setOpenedServiceIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [metrics, setMetrics] = useState<CarouselMetrics>(() =>
    computeCarouselMetrics(1440, 900)
  );

  const activeIndex = modIndex(virtualIndex, SERVICES.length);

  /* =======================================================
     REDUCED MOTION WATCHER
     ======================================================= */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
    };
  }, []);

  const metricsRef = useRef(metrics);

  /* =======================================================
     EDGE-TO-EDGE RESPONSIVE CAROUSEL MEASUREMENTS
     ======================================================= */
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const update = () => {
      const width = vp.clientWidth;
      const height = window.innerHeight;
      if (width > 0) {
        const next = computeCarouselMetrics(width, height);
        metricsRef.current = next;
        setMetrics(next);
        animControlsRef.current?.stop();
        trackX.set(-virtualIndexRef.current * (next.cardWidth + next.gap));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(vp);
    window.addEventListener("resize", update, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [trackX]);

  useLayoutEffect(() => {
    metricsRef.current = metrics;
  }, [metrics]);

  const stepBy = useCallback(
    (delta: number) => {
      if (delta === 0) return;
      const clampedStep = clamp(delta, -2, 2);
      const nextVirtual = virtualIndexRef.current + clampedStep;
      virtualIndexRef.current = nextVirtual;
      setVirtualIndex(nextVirtual);
      setHoveredSlotId(null);
      setFocusedSlotId(null);
      setOpenedServiceIdx(null);

      const currentMetrics = metricsRef.current;
      const step = currentMetrics.cardWidth + currentMetrics.gap;
      const targetX = -nextVirtual * step;

      animControlsRef.current?.stop();
      if (reducedMotion) {
        trackX.set(targetX);
        return;
      }
      animControlsRef.current = animate(trackX, targetX, {
        duration: 0.56,
        ease: [0.22, 1, 0.36, 1],
      });
    },
    [reducedMotion, trackX]
  );

  /* =======================================================
     SCOPED VERTICAL WHEEL + TOUCH GESTURE NAVIGATION
     ======================================================= */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const clearResetTimer = () => {
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
        wheelResetTimerRef.current = null;
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;

      const targetEl = event.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.closest("[aria-modal='true']") ||
          targetEl.matches("input, textarea, select"))
      ) {
        return;
      }

      const sceneContainer = section.closest<HTMLElement>("[data-scene-scroll]");
      const isSceneMode = Boolean(sceneContainer);

      if (sceneContainer && sceneContainer.dataset.active !== "true") {
        return;
      }

      // Convert wheel deltaMode into pixels
      const unitScale =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
          ? window.innerHeight
          : 1;
      const dy = event.deltaY * unitScale;
      const dx = event.deltaX * unitScale;

      if (Math.abs(dy) < 0.5 || Math.abs(dx) > Math.abs(dy) * 1.4) {
        return;
      }

      // On standalone `/services`, yield cleanly to browser scroll at carousel
      // boundaries or once scrolled down so users are never trapped above Footer.
      if (!isSceneMode) {
        const currentLogical = modIndex(
          virtualIndexRef.current,
          SERVICES.length
        );
        if (window.scrollY > 24) {
          return;
        }
        if (dy > 0 && currentLogical === SERVICES.length - 1) {
          return;
        }
        if (dy < 0 && currentLogical === 0) {
          return;
        }
      }

      event.preventDefault();

      const now = performance.now();
      clearResetTimer();
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, WHEEL_IDLE_RESET_MS);

      // Guard against trackpad momentum triggering multiple slides per flick
      if (now - lastStepTimeRef.current < STEP_COOLDOWN_MS) {
        return;
      }

      // Reset accumulator if direction reversed mid-gesture
      if (
        wheelAccumRef.current !== 0 &&
        Math.sign(dy) !== Math.sign(wheelAccumRef.current)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += dy;

      if (Math.abs(wheelAccumRef.current) >= WHEEL_THRESHOLD) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastStepTimeRef.current = now;
        stepBy(dir);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const touch = event.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || event.changedTouches.length === 0) return;

      const sceneContainer = section.closest<HTMLElement>("[data-scene-scroll]");
      if (sceneContainer && sceneContainer.dataset.active !== "true") {
        return;
      }

      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (Math.max(absX, absY) < 36) return;

      const now = performance.now();
      if (now - lastStepTimeRef.current < STEP_COOLDOWN_MS) return;

      const isSceneMode = Boolean(sceneContainer);

      if (absY >= absX) {
        // Swipe up advances next (+1), swipe down goes previous (-1)
        const dir = dy < 0 ? 1 : -1;
        if (!isSceneMode) {
          const currentLogical = modIndex(
            virtualIndexRef.current,
            SERVICES.length
          );
          if (
            window.scrollY > 24 ||
            (dir > 0 && currentLogical === SERVICES.length - 1) ||
            (dir < 0 && currentLogical === 0)
          ) {
            return;
          }
        }
        lastStepTimeRef.current = now;
        stepBy(dir);
      } else {
        // Horizontal touch swipe advances carousel
        const dir = dx < 0 ? 1 : -1;
        lastStepTimeRef.current = now;
        stepBy(dir);
      }
    };

    const onSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ section?: string }>).detail;
      if (detail?.section === "services") {
        window.requestAnimationFrame(() => {
          const vp = viewportRef.current;
          if (vp && vp.clientWidth > 0) {
            const next = computeCarouselMetrics(vp.clientWidth, window.innerHeight);
            metricsRef.current = next;
            setMetrics(next);
            animControlsRef.current?.stop();
            trackX.set(-virtualIndexRef.current * (next.cardWidth + next.gap));
          }
          setHoveredSlotId(null);
          setFocusedSlotId(null);
        });
      } else {
        setHoveredSlotId(null);
        setFocusedSlotId(null);
        setOpenedServiceIdx(null);
      }
    };

    section.addEventListener("wheel", handleWheel, { passive: false });
    section.addEventListener("touchstart", handleTouchStart, { passive: true });
    section.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("dot:section-change", onSectionChange);

    return () => {
      clearResetTimer();
      animControlsRef.current?.stop();
      section.removeEventListener("wheel", handleWheel);
      section.removeEventListener("touchstart", handleTouchStart);
      section.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("dot:section-change", onSectionChange);
    };
  }, [stepBy, trackX]);

  const slotStep = metrics.cardWidth + metrics.gap;
  const centerOffsetX = (metrics.viewportWidth - metrics.cardWidth) / 2;
  const HeadingTag = asMainHeading ? "h1" : "h2";

  return (
    <section
      ref={sectionRef}
      id="services"
      data-header-theme="light"
      className="relative flex min-h-[100svh] h-[100svh] max-h-[100svh] w-full flex-col justify-center overflow-hidden overscroll-contain bg-[#F8F7F4] pb-5 pt-[62px] sm:pt-[74px] md:pt-[82px] [@media(max-height:640px)]:h-auto [@media(max-height:640px)]:max-h-none"
    >
      {/* STATIONARY CENTERED HEADER + UPPER-RIGHT PROGRESS INDICATOR */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] shrink-0 px-4 sm:px-6 md:px-28">
        <div className="relative mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <HeadingTag className="max-w-[1000px] font-sora text-[clamp(24px,6.8vw,34px)] font-bold leading-[1.04] tracking-[-0.045em] text-[#171717] md:text-[clamp(30px,4vw,58px)] md:leading-[1.03]">
            Everything your business needs to{" "}
            <span className="font-editorial font-normal italic tracking-[-0.03em]">
              grow digitally.
            </span>
          </HeadingTag>

          <p className="mt-2 max-w-[680px] font-sora text-[13px] leading-[1.52] text-black/55 min-[360px]:text-[13.5px] sm:text-[15px] md:mt-3 md:text-[17px] md:leading-[1.58]">
            We combine creative thinking, technical expertise and strategic
            execution to deliver solutions that make an impact.
          </p>
        </div>

        {/* SINGLE UPPER-RIGHT PROGRESS INDICATOR */}
        <div
          role="status"
          aria-live="polite"
          aria-label={`Service ${activeIndex + 1} of ${SERVICES.length}: ${
            SERVICES[activeIndex].title
          }`}
          className="mt-3 flex shrink-0 items-center justify-center gap-2 md:mt-0 md:justify-end md:absolute md:right-28 md:-top-6 lg:right-32"
        >
          {SERVICES.map((service, index) => {
            const active = index === activeIndex;
            return (
              <span
                key={service.title}
                aria-hidden="true"
                className={[
                  "block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                  active ? "w-8 bg-[#171717]" : "w-2 bg-black/20",
                ].join(" ")}
              />
            );
          })}
        </div>
      </div>

      {/* EDGE-TO-EDGE INFINITE CIRCULAR CAROUSEL VIEWPORT */}
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Services showcase"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            stepBy(1);
          } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            stepBy(-1);
          }
        }}
        className="relative mt-2 w-full shrink-0 touch-pan-y overflow-hidden py-3 focus:outline-none sm:mt-3 sm:py-4 md:mt-5 md:py-5"
      >
        <motion.div
          style={{ height: `${metrics.cardHeight}px`, x: trackX }}
          className="relative w-full will-change-transform"
        >
          {VIRTUAL_OFFSETS.map((offset) => {
            const slotId = virtualIndex + offset;
            const serviceIndex = modIndex(slotId, SERVICES.length);
            const service = SERVICES[serviceIndex];
            const isActive = offset === 0;
            const isOffscreen = offset !== 0;

            const isSurfaceDark =
              hoveredSlotId === slotId || focusedSlotId === slotId;

            const isOpen =
              isSurfaceDark ||
              (isActive && openedServiceIdx === serviceIndex);

            const slotLeftX = centerOffsetX + slotId * slotStep;

            return (
              <div
                key={slotId}
                style={{
                  position: "absolute",
                  left: `${slotLeftX}px`,
                  top: 0,
                  width: `${metrics.cardWidth}px`,
                  height: `${metrics.cardHeight}px`,
                }}
              >
                <ServiceCard
                  index={serviceIndex}
                  title={service.title}
                  shortTitle={service.shortTitle}
                  description={service.description}
                  items={service.items}
                  artworkType={service.artworkType}
                  isDark={isSurfaceDark}
                  isOffscreen={isOffscreen}
                  isActive={isActive}
                  isOpen={isOpen}
                  width={metrics.cardWidth}
                  height={metrics.cardHeight}
                  onActivate={() => {
                    if (!isActive) {
                      stepBy(offset);
                      return;
                    }
                    setOpenedServiceIdx((prev) =>
                      prev === serviceIndex ? null : serviceIndex
                    );
                  }}
                  onPointerActivate={() => setHoveredSlotId(slotId)}
                  onPointerDeactivate={() =>
                    setHoveredSlotId((prev) => (prev === slotId ? null : prev))
                  }
                  onFocusActivate={(focusVisible) => {
                    if (isActive && focusVisible) {
                      setFocusedSlotId(slotId);
                    }
                  }}
                  onBlurDeactivate={() =>
                    setFocusedSlotId((prev) => (prev === slotId ? null : prev))
                  }
                />
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
