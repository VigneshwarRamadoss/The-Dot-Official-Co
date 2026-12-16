"use client";

import { ServiceVisual, type ServiceArtworkType } from "./ServiceVisual";

export type { ServiceArtworkType };

export interface ServiceCardProps {
  index: number;
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  isDark?: boolean;
  isOffscreen?: boolean;
  artworkType: ServiceArtworkType;
  isActive: boolean;
  isOpen: boolean;
  width: number;
  height: number;
  onActivate: () => void;
  onPointerActivate: () => void;
  onPointerDeactivate: () => void;
  onFocusActivate: (isFocusVisible: boolean) => void;
  onBlurDeactivate: () => void;
}

/**
 * Simplified Double-Outline Service Card-Folder:
 *  - Outline 1: Outer folder perimeter (`<article>` border)
 *  - Outline 2: Inner inset folder bay (`<button>` border)
 * White resting surface across all containers; transitions smoothly to a
 * translucent near-black surface (`rgba(18, 18, 18, 0.92)`) on individual
 * hover or keyboard focus, with all circular arrows removed.
 */
export function ServiceCard({
  index,
  title,
  shortTitle,
  description,
  items,
  isDark = false,
  isOffscreen = false,
  artworkType,
  isActive,
  isOpen,
  width,
  height,
  onActivate,
  onPointerActivate,
  onPointerDeactivate,
  onFocusActivate,
  onBlurDeactivate,
}: ServiceCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");
  const compact = width < 390;

  // Outline 1: Outer folder perimeter
  const outerFrameClasses = isDark
    ? "border-white/[0.14] bg-[rgba(18,18,18,0.92)] shadow-[0_22px_50px_rgba(0,0,0,0.22)]"
    : "border-[#D2CCC0] bg-[#EAE7E0]";

  // Outline 2: Inner inset folder bay
  const innerBayClasses = isDark
    ? "border-white/[0.12] bg-[rgba(26,26,26,0.92)]"
    : "border-black/[0.10] bg-[#DDD8CE]";

  const frontFill = isDark ? "rgba(18, 18, 18, 0.92)" : "#FFFFFF";
  const frontSheetClasses = isDark
    ? "bg-[rgba(18,18,18,0.92)] text-white"
    : "bg-white text-[#171717]";

  return (
    <article
      aria-hidden={isOffscreen || undefined}
      style={{
        width: `${width}px`,
        height: `${height}px`,
      }}
      className={[
        "group relative flex shrink-0 flex-col rounded-[24px] border p-2 transition-colors duration-300 motion-reduce:transition-none",
        "focus-within:ring-2 focus-within:ring-[#181818] focus-within:ring-offset-2 focus-within:ring-offset-[#F8F7F4]",
        outerFrameClasses,
      ].join(" ")}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") {
          onPointerActivate();
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") {
          onPointerDeactivate();
        }
      }}
      onFocus={(e) => {
        const focusVisible =
          e.target instanceof HTMLElement && e.target.matches(":focus-visible");
        onFocusActivate(focusVisible);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onBlurDeactivate();
        }
      }}
    >
      <button
        type="button"
        tabIndex={isOffscreen ? -1 : undefined}
        aria-expanded={isOpen}
        aria-label={
          isActive ? `${title} service folder` : `${title} service overview`
        }
        onClick={onActivate}
        className={[
          "relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[17px] border text-left transition-colors duration-300 motion-reduce:transition-none focus:outline-none cursor-pointer",
          innerBayClasses,
        ].join(" ")}
      >
        {/* LAYER 1: UPPER RECESSED POCKET */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[58%]" />

        {/* LAYER 2: RISING MID-LAYER LANDSCAPE ARTWORK */}
        <div
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-x-3.5 top-4 bottom-[36%] overflow-hidden rounded-[12px]",
            "shadow-[0_12px_28px_rgba(0,0,0,0.14)]",
            "transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            isOpen
              ? "-translate-y-[14px] scale-[1.015] rotate-0"
              : "translate-y-[12px] scale-[0.985] -rotate-[0.6deg]",
          ].join(" ")}
        >
          <ServiceVisual type={artworkType} active={isOpen} />
        </div>

        {/* LAYER 3: BORDERLESS FRONT FOLDER SHEET WITH SVG SHOULDER TAB */}
        <div
          className={[
            "relative z-10 flex w-full flex-col",
            "transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            isOpen ? "translate-y-[8px]" : "translate-y-0",
          ].join(" ")}
        >
          <div className="relative flex h-[24px] w-full items-end">
            <svg
              width="148"
              height="24"
              viewBox="0 0 148 24"
              fill="none"
              aria-hidden="true"
              className="block h-[24px] w-[148px] shrink-0"
            >
              <path
                d="M0 15C0 6.716 6.716 0 15 0H66C73.6 0 79 3.6 85.4 10.2L92.6 17.6C97.4 22.2 102.8 24 110.5 24H148V24H0V15Z"
                fill={frontFill}
                style={{ transition: "fill 300ms ease" }}
              />
            </svg>

            <span
              className={`pointer-events-none absolute left-4 top-[6px] font-sora text-[10px] font-bold tabular-nums tracking-[0.06em] transition-colors duration-300 motion-reduce:transition-none ${
                isDark ? "text-white/80" : "text-[#171717]/75"
              }`}
            >
              {numberLabel}
            </span>
          </div>

          <div
            className={[
              "-mt-[1px] flex flex-col justify-between rounded-b-[15px] rounded-tr-[14px] transition-colors duration-300 motion-reduce:transition-none",
              compact ? "px-4 pb-3.5 pt-2" : "px-5 pb-4 pt-2.5 md:px-6 md:pb-5",
              frontSheetClasses,
            ].join(" ")}
          >
            <div>
              <span
                className={`block font-sora text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 motion-reduce:transition-none ${
                  isDark ? "text-white/50" : "text-black/45"
                }`}
              >
                {shortTitle}
              </span>

              <h3
                className={`mt-1.5 font-sora font-bold leading-[1.15] tracking-[-0.03em] transition-colors duration-300 motion-reduce:transition-none ${
                  compact
                    ? "text-[17px]"
                    : "text-[19px] md:text-[21px] xl:text-[22px]"
                }`}
              >
                {title}
              </h3>

              <p
                className={`mt-1.5 font-sora leading-[1.48] transition-colors duration-300 motion-reduce:transition-none ${
                  compact ? "text-[11.5px]" : "text-[12.5px] md:text-[13px]"
                } ${isDark ? "text-white/75" : "text-black/62"}`}
              >
                {description}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span
                  key={item}
                  className={[
                    "rounded-full border px-2.5 py-0.5 font-sora font-medium transition-colors duration-300 motion-reduce:transition-none",
                    compact ? "text-[9px]" : "text-[10px]",
                    isDark
                      ? "border-white/15 bg-white/[0.08] text-white/85"
                      : "border-black/[0.08] bg-black/[0.03] text-black/65",
                  ].join(" ")}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
