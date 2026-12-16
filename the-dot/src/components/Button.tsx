"use client";

import Link from "next/link";
import React, { useImperativeHandle, useRef, useState } from "react";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "darkContext";
  className?: string;
  showArrow?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Primary and darkContext variants implement the Dot Button pill interaction:
 * - Outer interactive root remains unclipped so focus-visible rings draw cleanly.
 * - Background fill and radial expansion live inside an inset-[1px] overflow-hidden
 *   clip layer, strictly underneath a crisp outer border overlay, eliminating any
 *   left-edge subpixel bleeding or upscaled GPU texture artifacts.
 */
export const Button = React.forwardRef<
  HTMLAnchorElement | HTMLButtonElement,
  ButtonProps
>(function Button(
  {
    children,
    href,
    variant = "primary",
    className = "",
    showArrow = true,
    onClick,
    type = "button",
    disabled = false,
    ariaLabel,
  },
  forwardedRef
) {
  const localRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const isDotVariant = variant === "primary" || variant === "darkContext";

  useImperativeHandle(
    forwardedRef,
    () => localRef.current as HTMLAnchorElement | HTMLButtonElement,
    []
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isDotVariant || !localRef.current) return;
    const rect = localRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPosition({ x: x * 0.15, y: y * 0.15 });
  };

  const handleMouseLeave = () => {
    if (isDotVariant) return;
    setPosition({ x: 0, y: 0 });
  };

  if (isDotVariant) {
    const isDark = variant === "darkContext";
    const ringClasses = isDark
      ? "focus-visible:ring-white focus-visible:ring-offset-black"
      : "focus-visible:ring-[#181818] focus-visible:ring-offset-white";
    const shellBgClass = isDark
      ? "bg-[#FAFAFA] text-[#181818]"
      : "bg-[#181818] text-[#FAFAFA]";
    const borderOverlayClass = isDark
      ? "border-white/85 group-hover:border-white/50 group-focus-visible:border-white/50"
      : "border-[#181818]";

    const dotFillClass = isDark ? "bg-[#181818]" : "bg-[#FAFAFA]";
    const invertedTextClass = isDark
      ? "group-hover:text-[#FAFAFA] group-focus-visible:text-[#FAFAFA]"
      : "group-hover:text-[#181818] group-focus-visible:text-[#181818]";

    const outerWidthClasses = [
      /\bw-full\b/.test(className) ? "w-full" : "",
      /\bsm:w-auto\b/.test(className) ? "sm:w-auto" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const defaultPaddingX = /\bpx-/.test(className) ? "" : "px-6";
    const defaultPaddingY = /\bpy-/.test(className) ? "" : "py-3";
    const defaultFontSize =
      /\btext-(?:\[|xs\b|sm\b|base\b|lg\b)/.test(className)
        ? ""
        : "text-[14px]";
    const defaultTracking = /\btracking-/.test(className)
      ? ""
      : "tracking-tight";

    const outerClasses = [
      "relative inline-flex rounded-full select-none group cursor-pointer",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      ringClasses,
      outerWidthClasses,
    ]
      .filter(Boolean)
      .join(" ");

    const innerClasses = [
      "relative inline-flex w-full min-h-[44px] items-center justify-center rounded-full isolate",
      "font-sora font-semibold",
      defaultPaddingX,
      defaultPaddingY,
      defaultFontSize,
      defaultTracking,
      shellBgClass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const dotContent = (
      <span className={innerClasses}>
        {/* Strictly inset background clip mask underneath the crisp border overlay */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px] z-[1] overflow-hidden rounded-full [transform:translateZ(0)]"
        >
          <span className="relative flex h-full w-full items-center justify-center">
            <span className="inline-flex items-center">
              <span className="relative mr-[9px] inline-flex h-[7px] w-[7px] shrink-0 items-center justify-center">
                <span
                  className={`pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full ${dotFillClass} scale-0 transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none`}
                />
              </span>
              <span className="invisible inline-flex items-center gap-2">
                <span>{children}</span>
                {showArrow && <span className="h-4 w-4 shrink-0" />}
              </span>
            </span>
          </span>
        </span>

        {/* Foreground resting dot + label + optional arrow */}
        <span className="relative z-[2] inline-flex items-center justify-center">
          <span
            aria-hidden="true"
            className="relative mr-[9px] inline-block h-[7px] w-[7px] shrink-0 rounded-full"
          >
            <span
              className={`block h-full w-full rounded-full ${dotFillClass} transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none`}
            />
          </span>

          <span
            className={`inline-flex items-center gap-2 transition-[transform,color] duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[8px] group-focus-visible:-translate-x-[8px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-visible:translate-x-0 ${invertedTextClass}`}
          >
            <span>{children}</span>
            {showArrow && (
              <svg
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                />
              </svg>
            )}
          </span>
        </span>

        {/* Perimeter border sits above the clipped fill layer so curves remain razor crisp */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[3] rounded-full border transition-colors duration-300 ${borderOverlayClass}`}
        />
      </span>
    );

    if (href) {
      return (
        <Link
          href={href}
          ref={localRef as React.RefObject<HTMLAnchorElement>}
          onClick={onClick}
          aria-label={ariaLabel}
          className={outerClasses}
        >
          {dotContent}
        </Link>
      );
    }

    return (
      <button
        type={type}
        disabled={disabled}
        ref={localRef as React.RefObject<HTMLButtonElement>}
        onClick={onClick}
        aria-label={ariaLabel}
        className={outerClasses}
      >
        {dotContent}
      </button>
    );
  }

  const secondaryClasses = [
    "relative inline-flex min-h-[44px] items-center justify-center gap-2 font-sora text-[14px] font-semibold tracking-tight transition-all duration-300 rounded-full px-6 py-3 select-none group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B0D0E] bg-transparent text-[#040404] hover:text-[#505354] hover:bg-black/5",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const secondaryContent = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <svg
          aria-hidden="true"
          className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
          />
        </svg>
      )}
    </>
  );

  const styleObj = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
  };

  if (href) {
    return (
      <Link
        href={href}
        ref={localRef as React.RefObject<HTMLAnchorElement>}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={styleObj}
        aria-label={ariaLabel}
        className={secondaryClasses}
      >
        {secondaryContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      ref={localRef as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={styleObj}
      aria-label={ariaLabel}
      className={secondaryClasses}
    >
      {secondaryContent}
    </button>
  );
});
