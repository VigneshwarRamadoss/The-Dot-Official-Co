"use client";

import Image from "next/image";

interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Shared header and navigation brand mark ensuring uniform logo symbol and
 * wordmark dimensions across every scene and menu drawer.
 * - Mobile: 18px symbol, 10px gap, 18px wordmark
 * - Desktop (md+): 22px symbol, 11px gap, 22px wordmark
 */
export function BrandMark({ tone = "light", className = "" }: BrandMarkProps) {
  const isDark = tone === "dark";

  return (
    <span
      className={[
        "inline-flex items-center gap-[10px] font-sora text-[18px] font-bold uppercase leading-none tracking-[0.2em]",
        "md:gap-[11px] md:text-[22px]",
        isDark ? "text-white" : "text-[#040404]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Image
        src="/brand/the-dot-mark.svg.svg"
        alt=""
        width={22}
        height={22}
        aria-hidden="true"
        className={[
          "h-[18px] w-[18px] shrink-0 md:h-[22px] md:w-[22px]",
          isDark ? "invert" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      />
      <span>THE DOT</span>
    </span>
  );
}
