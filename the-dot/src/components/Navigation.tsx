"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { markSkipPreloader } from "@/lib/transition-state";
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

  const activeSection =
    pathname === "/" ? homeSection : getSectionFromPath(pathname);

  const contactFormMode =
    pathname === "/book-a-call" || pathname.startsWith("/contact");

  useEffect(() => {
    const handleSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ section: string }>).detail;
      if (detail?.section) {
        setHomeSection(detail.section);
      }
    };

    const handleHomeNavReady = (event: Event) => {
      const detail = (event as CustomEvent<{ ready: boolean }>).detail;
      setHomeNavReady(Boolean(detail?.ready));
    };

    window.addEventListener("dot:section-change", handleSectionChange);
    window.addEventListener("dot:home-nav-ready", handleHomeNavReady);

    return () => {
      window.removeEventListener("dot:section-change", handleSectionChange);
      window.removeEventListener("dot:home-nav-ready", handleHomeNavReady);
    };
  }, []);

  const handleSelectSection = (id: string) => {
    if (pathname === "/") {
      setHomeSection(id);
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
            className="
              inline-flex
              items-center
              gap-2

              font-sora
              text-[15px]
              font-bold

              tracking-[0.2em]

              text-[#040404]

              transition-opacity

              hover:opacity-75
            "
          >
            <Image
              src="/brand/the-dot-mark.svg.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="h-[20px] w-[20px] shrink-0"
            />
            <span>THE DOT</span>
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
