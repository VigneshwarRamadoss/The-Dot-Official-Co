"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  LEGAL_POLICY_LINKS,
  type LegalPolicyKey,
  type LegalSection,
} from "@/lib/legal-policies";

interface LegalSidebarProps {
  activePolicyKey: LegalPolicyKey;
  sections: LegalSection[];
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]";

function useActiveSectionId(sections: LegalSection[]) {
  const firstId = sections[0]?.id ?? "";
  const [activeId, setActiveId] = useState<string>(firstId);

  useEffect(() => {
    if (sections.length === 0) return;

    const hashId = window.location.hash.replace(/^#/, "");
    if (hashId && sections.some((s) => s.id === hashId)) {
      // Sync initial hash after mount without synchronous effect cascades
      const raf = window.requestAnimationFrame(() => setActiveId(hashId));
      return () => window.cancelAnimationFrame(raf);
    }
  }, [sections]);

  useEffect(() => {
    if (sections.length === 0) return;

    let rafId: number | null = null;
    const activationOffset = 152;

    const measureActive = () => {
      rafId = null;

      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 16;

      if (nearBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;
      for (const section of sections) {
        const headingEl = document.getElementById(section.id);
        if (!headingEl) continue;
        if (headingEl.getBoundingClientRect().top <= activationOffset) {
          currentId = section.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(measureActive);
    };

    const handleHashChange = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (id && sections.some((s) => s.id === id)) {
        setActiveId(id);
      } else {
        scheduleMeasure();
      }
    };

    scheduleMeasure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [sections]);

  return { activeId, setActiveId };
}

/**
 * Sticky two-group desktop documentation sidebar:
 *  - Group A: Legal policy switcher
 *  - Group B: Scroll-synchronized "On this page" section navigation
 */
export function LegalDesktopSidebar({
  activePolicyKey,
  sections,
}: LegalSidebarProps) {
  const { activeId, setActiveId } = useActiveSectionId(sections);

  return (
    <aside
      aria-label="Legal documentation navigation"
      className="no-scrollbar hidden lg:sticky lg:top-[104px] lg:block lg:max-h-[calc(100svh-128px)] lg:overflow-y-auto lg:pb-6 lg:pr-2"
    >
      {/* GROUP A — LEGAL */}
      <nav aria-label="Legal policies">
        <p className="font-sora text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]/45">
          Legal
        </p>
        <ul className="mt-3 flex flex-col gap-1">
          {LEGAL_POLICY_LINKS.map((item) => {
            const isCurrent = item.key === activePolicyKey;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={[
                    "block rounded-r-md border-l-2 py-2 pl-3 pr-2.5 font-sora text-[14px] leading-[1.4] transition-colors motion-reduce:transition-none",
                    FOCUS_RING,
                    isCurrent
                      ? "border-[#111111] bg-[#111111]/[0.05] font-semibold text-[#111111]"
                      : "border-transparent font-normal text-[#111111]/65 hover:border-[#111111]/25 hover:text-[#111111]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <hr className="my-6 border-[#111111]/10" />

      {/* GROUP B — ON THIS PAGE */}
      <nav aria-label="On this page">
        <p className="font-sora text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]/45">
          On this page
        </p>
        <ul className="mt-3 flex flex-col gap-1 pb-4">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(section.id)}
                  className={[
                    "block rounded-r-md border-l-2 py-1.5 pl-3 pr-2 font-sora text-[13px] leading-[1.45] transition-colors motion-reduce:transition-none",
                    FOCUS_RING,
                    isActive
                      ? "border-[#111111] bg-[#111111]/[0.05] font-medium text-[#111111]"
                      : "border-transparent text-[#111111]/60 hover:border-[#111111]/20 hover:text-[#111111]",
                  ].join(" ")}
                >
                  {section.heading}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

/**
 * Compact mobile & tablet legal navigation rendered directly below the header:
 *  - Concise policy switcher row
 *  - Accessible collapsible "On this page" section list
 */
export function LegalMobileNav({
  activePolicyKey,
  sections,
}: LegalSidebarProps) {
  const [tocOpen, setTocOpen] = useState(false);

  return (
    <div className="mt-6 mb-9 space-y-4 border-y border-[#111111]/12 py-5 lg:hidden">
      <nav aria-label="Policy navigation">
        <p className="font-sora text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]/50">
          Policy navigation
        </p>
        <ul className="mt-2.5 flex flex-wrap items-center gap-2">
          {LEGAL_POLICY_LINKS.map((item) => {
            const isCurrent = item.key === activePolicyKey;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={[
                    "inline-flex min-h-[40px] items-center rounded-md border px-3.5 py-1.5 font-sora text-[13px] font-medium transition-colors motion-reduce:transition-none",
                    FOCUS_RING,
                    isCurrent
                      ? "border-[#111111] bg-[#111111] text-white"
                      : "border-[#111111]/15 bg-white text-[#111111]/75 hover:border-[#111111]/40 hover:text-[#111111]",
                  ].join(" ")}
                >
                  {item.shortLabel}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div>
        <button
          type="button"
          aria-expanded={tocOpen}
          aria-controls="mobile-on-this-page-list"
          onClick={() => setTocOpen((prev) => !prev)}
          className={[
            "flex min-h-[44px] w-full items-center justify-between rounded-md border border-[#111111]/15 bg-white px-3.5 py-2 text-left font-sora text-[14px] font-medium text-[#111111] transition-colors hover:border-[#111111]/35 motion-reduce:transition-none",
            FOCUS_RING,
          ].join(" ")}
        >
          <span>On this page</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={[
              "h-4 w-4 shrink-0 text-[#111111]/65 transition-transform duration-200 motion-reduce:transition-none",
              tocOpen ? "rotate-180" : "",
            ].join(" ")}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {tocOpen && (
          <nav
            id="mobile-on-this-page-list"
            aria-label="On this page"
            className="mt-2 rounded-md border border-[#111111]/12 bg-white px-2 py-2"
          >
            <ul className="flex flex-col">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setTocOpen(false)}
                    className={[
                      "flex min-h-[40px] items-center rounded px-2.5 py-1.5 font-sora text-[14px] leading-[1.4] text-[#111111]/80 hover:bg-[#111111]/[0.05] hover:text-[#111111]",
                      FOCUS_RING,
                    ].join(" ")}
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
