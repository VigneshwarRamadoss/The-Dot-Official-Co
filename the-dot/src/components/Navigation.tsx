"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { markSkipPreloader } from "@/lib/transition-state";
import { BrandMark } from "./BrandMark";
import { NavigationTrigger } from "./NavigationTrigger";
import { FullscreenMenu } from "./FullscreenMenu";

function getSectionFromPath(pathname: string) {
  if (pathname === "/book-a-call") return "contact";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/team")) return "team";
  if (pathname.startsWith("/about")) return "about";

  return "hero";
}

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [homeSection, setHomeSection] = useState("hero");
  const [homeNavReady, setHomeNavReady] = useState(false);
  const [surfaceTone, setSurfaceTone] = useState<"light" | "dark">(() =>
    pathname.startsWith("/contact") || pathname === "/book-a-call"
      ? "dark"
      : "light"
  );

  const activeSection =
    pathname === "/" ? homeSection : getSectionFromPath(pathname);

  const contactFormMode =
    pathname === "/book-a-call" || pathname.startsWith("/contact");

  useEffect(() => {
    let rafId: number | null = null;
    let activeScroller: HTMLElement | null = null;

    const computeSurfaceTone = () => {
      rafId = null;

      if (pathname.startsWith("/contact") || pathname === "/book-a-call") {
        setSurfaceTone("dark");
        return;
      }

      if (typeof document === "undefined") return;

      const sampleX = Math.min(72, window.innerWidth * 0.25);
      const sampleY = 36;
      const stack = document.elementsFromPoint(sampleX, sampleY);

      for (const el of stack) {
        if (el.closest("header")) continue;
        const themed = el.closest<HTMLElement>("[data-header-theme]");
        if (themed) {
          const theme = themed.dataset.headerTheme === "dark" ? "dark" : "light";
          setSurfaceTone(theme);
          return;
        }
      }

      setSurfaceTone("light");
    };

    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeSurfaceTone);
    };

    const bindScroller = () => {
      activeScroller?.removeEventListener("scroll", scheduleCheck);
      activeScroller = document.querySelector<HTMLElement>(
        '[data-scene-scroll][data-active="true"]'
      );
      activeScroller?.addEventListener("scroll", scheduleCheck, { passive: true });
      scheduleCheck();
    };

    const handleSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ section: string }>).detail;
      if (detail?.section) {
        setHomeSection(detail.section);
      }
      window.requestAnimationFrame(bindScroller);
    };

    const handleHomeNavReady = (event: Event) => {
      const detail = (event as CustomEvent<{ ready: boolean }>).detail;
      setHomeNavReady(Boolean(detail?.ready));
    };

    bindScroller();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    window.addEventListener("dot:section-change", handleSectionChange);
    window.addEventListener("dot:home-nav-ready", handleHomeNavReady);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      activeScroller?.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      window.removeEventListener("dot:section-change", handleSectionChange);
      window.removeEventListener("dot:home-nav-ready", handleHomeNavReady);
    };
  }, [pathname]);

  const handleSelectSection = (id: string) => {
    if (pathname === "/") {
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("dot:navigate-section", {
            detail: { id },
          })
        );
      }
      return;
    }

    const targetHref = id === "hero" ? "/" : `/#${id}`;
    markSkipPreloader();
    router.push(targetHref);
  };

  const triggerVisible = pathname !== "/" || homeNavReady;

  return (
    <>
      <header
        className="
          pointer-events-none
          fixed
          left-0
          right-0
          top-0
          z-40

          bg-transparent

          px-6
          py-6

          md:px-12
        "
      >
        <div
          className="
            pointer-events-auto

            mx-auto

            flex
            max-w-[1440px]

            items-center
            justify-between
          "
        >
          <Link
            href="/"
            onClick={(event) => {
              if (pathname === "/") {
                if (activeSection !== "hero") {
                  event.preventDefault();
                  handleSelectSection("hero");
                }
                return;
              }

              event.preventDefault();
              handleSelectSection("hero");
            }}
            className="inline-flex items-center transition-opacity hover:opacity-75"
          >
            <BrandMark tone={surfaceTone} />
          </Link>

          {triggerVisible && (
            <NavigationTrigger
              isOpen={menuOpen}
              activeSection={activeSection}
              routeMode={contactFormMode ? "contact-form" : "default"}
              onToggle={() => {
                setMenuOpen((previous) => !previous);
              }}
            />
          )}
        </div>
      </header>

      <FullscreenMenu
        isOpen={menuOpen}
        onClose={() => {
          setMenuOpen(false);
        }}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />
    </>
  );
}
