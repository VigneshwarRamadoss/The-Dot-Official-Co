"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

import { markSkipPreloader } from "@/lib/transition-state";
import { Button } from "./Button";

const SERVICE_LINKS = [
  "Web & App Development",
  "Custom Software Solutions",
  "Content Creation & Production",
  "Social Media & Digital Marketing",
] as const;

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/the_dot._official",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/thedot_official",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/the-dotco/",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "Mail",
    href: "mailto:thedotco.official@gmail.com",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
        <path d="M3.5 6.5 12 13l8.5-6.5" />
      </svg>
    ),
  },
] as const;

interface FooterProps {
  parallaxReveal?: boolean;
}

export function Footer({ parallaxReveal = false }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topBlockRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useSafeReducedMotion();

  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [topVisible, setTopVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [topStartShift, setTopStartShift] = useState(140);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const staticFooterLayout = reducedMotion || isMobileViewport;

  /* =========================================================
     TOP BLOCK FADE-IN AT THRESHOLD 0.25 (RUN ONCE)
     ========================================================= */
  useEffect(() => {
    if (parallaxReveal && !isMobileViewport) return;

    const footerEl = footerRef.current;
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTopVisible(true);
          observer.disconnect();
        }
      },
      { threshold: isMobileViewport ? 0.1 : 0.25 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [parallaxReveal, isMobileViewport]);

  /* =========================================================
     MEASURE CENTER-TO-DOCKED TOP BLOCK OFFSET
     ========================================================= */
  useEffect(() => {
    if (staticFooterLayout) return;

    const stageEl = stageRef.current;
    const topEl = topBlockRef.current;
    const panelEl = panelRef.current;
    if (!stageEl || !topEl || !panelEl) return;

    const measure = () => {
      const stageH = stageEl.clientHeight;
      const topH = topEl.offsetHeight;
      const panelH = panelEl.offsetHeight;
      const gap = window.innerWidth >= 768 ? 36 : 24;
      const bottomPad = window.innerWidth >= 768 ? 36 : 20;

      const centeredTop = (stageH - topH) / 2;
      const finalTop = stageH - bottomPad - panelH - gap - topH;

      setTopStartShift(Math.max(0, Math.round(centeredTop - finalTop)));
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(stageEl);
    resizeObserver.observe(topEl);
    resizeObserver.observe(panelEl);

    return () => resizeObserver.disconnect();
  }, [staticFooterLayout]);

  /* =========================================================
     SCROLL PROGRESS ACROSS 200VH FOOTER
     ========================================================= */
  useEffect(() => {
    if (staticFooterLayout) return;

    const footerEl = footerRef.current;
    if (!footerEl) return;

    const scrollerEl = footerEl.closest<HTMLElement>("[data-scene-scroll]");
    let frame: number | null = null;

    const updateProgress = () => {
      frame = null;
      const rect = footerEl.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const scrollable = Math.max(rect.height - viewportH, 1);

      if (parallaxReveal) {
        /* Uncovered once the deep curve opens over the center of the footer */
        if (rect.top <= -viewportH * 0.06) {
          setTopVisible(true);
        }

        const startTop = -viewportH * 0.25;
        const endTop = -scrollable * 0.88;
        const raw = (startTop - rect.top) / Math.max(startTop - endTop, 1);
        const clamped = Math.min(Math.max(raw, 0), 1);

        setScrollProgress(clamped);
        return;
      }

      const startTop = viewportH * 0.12;
      const endTop = -scrollable * 0.85;
      const raw = (startTop - rect.top) / Math.max(startTop - endTop, 1);
      const clamped = Math.min(Math.max(raw, 0), 1);

      setScrollProgress(clamped);
    };

    const scheduleUpdate = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(updateProgress);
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
  }, [staticFooterLayout, parallaxReveal]);

  const showTop = staticFooterLayout || topVisible;
  const effectiveProgress = staticFooterLayout ? 1 : scrollProgress;

  const handleSectionClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: "hero" | "work" | "team" | "services"
  ) => {
    event.preventDefault();

    if (pathname === "/") {
      window.dispatchEvent(
        new CustomEvent("dot:navigate-section", {
          detail: { id: sectionId },
        })
      );
      return;
    }

    const targetHref = sectionId === "hero" ? "/" : `/#${sectionId}`;
    markSkipPreloader();
    router.push(targetHref);
  };

  const handleRouteClick = (
    event: MouseEvent<HTMLElement>,
    href: string
  ) => {
    if (pathname === href) return;
    event.preventDefault();
    markSkipPreloader();
    router.push(href);
  };

  const getStaggerStyle = (delayMs: number) => ({
    opacity: showTop ? 1 : 0,
    transform: showTop ? "translateY(0px)" : "translateY(16px)",
    transition: reducedMotion
      ? "none"
      : `opacity 600ms ease-out ${delayMs}ms, transform 600ms ease-out ${delayMs}ms`,
  });

  return (
    <footer
      ref={footerRef}
      data-header-theme="dark"
      className={`relative w-full bg-black text-white ${
        parallaxReveal && !isMobileViewport ? "z-10" : "z-20"
      } ${
        staticFooterLayout
          ? "overflow-hidden px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-20"
          : parallaxReveal
          ? "-mt-[100svh] h-[250svh]"
          : "h-[200svh]"
      }`}
    >
      {/* =================================================
          STICKY PINNED STAGE (100VH)
         ================================================= */}
      <div
        ref={stageRef}
        className={
          staticFooterLayout
            ? "relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-8"
            : "sticky top-0 flex h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-black px-4 pb-5 pt-16 sm:px-6 sm:pb-6 md:px-10 md:pb-9"
        }
      >
        {/* =================================================
            TOP BLOCK — OUTSIDE & ABOVE GLASS PANEL
           ================================================= */}
        <div
          ref={topBlockRef}
          className="relative z-20 mx-auto mb-2 flex w-full max-w-[1280px] flex-col items-center text-center md:mb-9"
          style={
            staticFooterLayout
              ? undefined
              : {
                  transform: `translateY(${
                    (1 - effectiveProgress) * topStartShift
                  }px)`,
                  willChange: "transform",
                }
          }
        >
          {/* 1. LOGO (0ms) */}
          <div style={getStaggerStyle(0)}>
            <Link
              href="/"
              onClick={(event) => handleSectionClick(event, "hero")}
              className="
                inline-flex
                items-center
                gap-2
                font-sora
                text-[13px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-white
                transition-opacity
                duration-200
                hover:opacity-75
              "
            >
              <Image
                src="/brand/the-dot-mark.svg.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0 invert"
              />
              <span>THE DOT</span>
            </Link>
          </div>

          {/* 2. HEADING (100ms) */}
          <h2
            style={getStaggerStyle(100)}
            className="
              mt-5
              font-sora
              text-[32px]
              font-bold
              leading-[1.04]
              tracking-[-0.045em]
              text-white
              min-[360px]:text-[38px]
              sm:text-[52px]
              md:text-[64px]
              md:leading-[1.02]
            "
          >
            Let&apos;s build{" "}
            <span className="font-editorial font-normal italic tracking-[-0.025em]">
              what&apos;s next.
            </span>
          </h2>

          {/* 3. SENTENCE (200ms) */}
          <p
            style={getStaggerStyle(200)}
            className="
              mt-4
              max-w-[46ch]
              font-sora
              text-[15px]
              leading-[1.6]
              text-white/80
              md:text-[16px]
            "
          >
            From digital products to content that connects, we help businesses
            move forward.
          </p>

          {/* 4. CONTACT US CTA (300ms) */}
          <div style={getStaggerStyle(300)} className="mt-6 w-full sm:w-auto">
            <Button
              href="/contact"
              variant="darkContext"
              showArrow={false}
              onClick={(event) => handleRouteClick(event, "/contact")}
              className="w-full px-8 py-3.5 sm:w-auto"
            >
              Contact Us
            </Button>
          </div>
        </div>

        {/* =================================================
            FROSTED GLASS PANEL — RISES FROM BOTTOM ON SCROLL
           ================================================= */}
        <div
          ref={panelRef}
          className="
            relative
            z-10
            mx-auto
            w-full
            max-w-[1280px]
            rounded-[28px]
            px-6
            py-7
            sm:px-10
            sm:py-9
            min-[900px]:px-[64px]
            min-[900px]:pt-[56px]
            min-[900px]:pb-[40px]
          "
          style={{
            background: "rgba(255, 255, 255, 0.06)",
            backdropFilter: "blur(24px) saturate(140%)",
            WebkitBackdropFilter: "blur(24px) saturate(140%)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 24px 80px rgba(0, 0, 0, 0.45)",
            opacity: effectiveProgress,
            transform: `translateY(${(1 - effectiveProgress) * 100}%)`,
            willChange: staticFooterLayout ? undefined : "transform, opacity",
          }}
        >
          {/* FOUR CONTENT-SIZED COLUMNS WITH EQUAL GAPS ON DESKTOP */}
          <div
            className="
              grid
              grid-cols-1
              items-start
              gap-x-5
              gap-y-6
              text-left
              min-[380px]:grid-cols-2
              min-[900px]:grid-cols-[repeat(4,max-content)]
              min-[900px]:justify-between
              min-[900px]:gap-y-0
            "
          >
            {/* SERVICES */}
            <div>
              <h3 className="font-sora text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-white/55">
                SERVICES
              </h3>
              <ul className="mt-4 space-y-[12px]">
                {SERVICE_LINKS.map((service) => (
                  <li key={service}>
                    <Link
                      href="/#services"
                      onClick={(event) => handleSectionClick(event, "services")}
                      className="
                        inline-block
                        font-sora
                        text-[13.5px]
                        leading-[1.4]
                        text-white/85
                        transition-colors
                        duration-200
                        hover:text-white
                        sm:text-[14.5px]
                        min-[900px]:text-[15px]
                      "
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY */}
            <div>
              <h3 className="font-sora text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-white/55">
                COMPANY
              </h3>
              <ul className="mt-4 space-y-[12px]">
                <li>
                  <Link
                    href="/#work"
                    onClick={(event) => handleSectionClick(event, "work")}
                    className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#team"
                    onClick={(event) => handleSectionClick(event, "team")}
                    className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#services"
                    onClick={(event) => handleSectionClick(event, "services")}
                    className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    onClick={(event) => handleRouteClick(event, "/contact")}
                    className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* FOLLOW US */}
            <div>
              <h3 className="font-sora text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-white/55">
                FOLLOW US
              </h3>
              <ul className="mt-4 space-y-[12px]">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="
                        inline-flex
                        items-center
                        gap-2.5
                        font-sora
                        text-[13.5px]
                        leading-[1.4]
                        text-white/85
                        transition-colors
                        duration-200
                        hover:text-white
                        sm:text-[14.5px]
                        min-[900px]:text-[15px]
                      "
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="font-sora text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-white/55">
                CONTACT
              </h3>
              <ul className="mt-4 space-y-[12px]">
                <li>
                  <a
                    href="mailto:admin@thedot.in"
                    className="inline-block break-all font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm sm:break-normal sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    admin@thedot.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://thedotco.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm sm:text-[14.5px] min-[900px]:text-[15px]"
                  >
                    thedotco.in
                  </a>
                </li>
                <li>
                  <span className="inline-block font-sora text-[13.5px] leading-[1.4] text-white/85 sm:text-[14.5px] min-[900px]:text-[15px]">
                    Chennai, Tamil Nadu, India
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div
            className="
              mt-8
              flex
              flex-col
              items-start
              justify-between
              gap-3
              border-t
              border-white/12
              pt-5
              font-sora
              text-[13px]
              text-white/65
              sm:flex-row
              sm:items-center
              md:mt-10
              md:pt-6
            "
          >
            <p>© 2026 The Dot. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/privacy-policy"
                className="rounded-sm transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="rounded-sm transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/cookie-policy"
                className="rounded-sm transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
