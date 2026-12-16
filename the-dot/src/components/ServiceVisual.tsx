"use client";

import { motion } from "motion/react";

import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

export type ServiceArtworkType =
  | "brand"
  | "experience"
  | "product"
  | "growth";

interface ServiceVisualProps {
  type: ServiceArtworkType;
  active: boolean;
}

/**
 * Reusable artwork panel displayed inside each service folder's rising mid-layer.
 * Visuals are preserved verbatim from the original ServiceCard artwork system.
 */
export function ServiceVisual({ type, active }: ServiceVisualProps) {
  const reducedMotion = useSafeReducedMotion();

  /* =======================================================
     BRAND
     ======================================================= */
  if (type === "brand") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#D8D0C5]">
        <div
          className="
            absolute -left-[10%] top-[6%] h-[62%] w-[80%] rotate-[-8deg]
            rounded-[22px] bg-[#F2EEE7] shadow-[0_30px_80px_rgba(0,0,0,0.12)]
          "
        />

        <div
          className="
            absolute right-[5%] top-[23%] h-[54%] w-[66%] rotate-[7deg]
            rounded-[18px] bg-[#B5AA9B] shadow-[0_25px_65px_rgba(0,0,0,0.12)]
          "
        />

        <div
          className="
            absolute left-[18%] top-[25%] font-sora text-[20px] font-semibold
            tracking-[0.2em] text-black/38 md:text-[25px]
          "
        >
          BRAND
        </div>

        <div
          className="
            absolute inset-0 bg-gradient-to-br from-white/20 via-transparent
            to-black/[0.08]
          "
        />
      </div>
    );
  }

  /* =======================================================
     DIGITAL EXPERIENCE
     ======================================================= */
  if (type === "experience") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#B8AA98]">
        <div
          className="
            absolute -right-[15%] -top-[18%] h-[70%] w-[70%] rounded-full
            bg-[#E8D6BA]/70 blur-[65px]
          "
        />

        <div
          className="
            absolute bottom-[8%] left-[-10%] h-[28%] w-[120%] rotate-[-2deg]
            bg-[#4F443A]
          "
        />

        <motion.div
          animate={
            reducedMotion
              ? { y: 0, scale: 1 }
              : {
                  y: active ? 0 : 7,
                  scale: active ? 1 : 0.96,
                }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }
          }
          className="
            absolute left-[15%] top-[14%] h-[60%] w-[70%] rounded-[14px]
            border-[5px] border-[#171717] bg-[#F4F0E8]
            shadow-[0_30px_60px_rgba(0,0,0,0.25)]
          "
        >
          <div className="flex h-full flex-col p-[9%]">
            <div className="flex items-center justify-between">
              <span className="h-[4px] w-[14%] rounded-full bg-black/15" />

              <div className="flex gap-1.5">
                <span className="h-[3px] w-4 rounded-full bg-black/10" />
                <span className="h-[3px] w-4 rounded-full bg-black/10" />
                <span className="h-[3px] w-4 rounded-full bg-black/10" />
              </div>
            </div>

            <div className="mt-[12%] grid flex-1 grid-cols-[0.95fr_1.05fr] gap-[8%]">
              <div>
                <p className="font-serif text-[16px] leading-[0.95] text-black/80 md:text-[18px]">
                  Digital
                  <br />
                  Experiences
                  <br />
                  That Matter
                </p>

                <span className="mt-3 block h-5 w-[65%] rounded-full bg-black/85" />
              </div>

              <div className="rounded-[9px] bg-[#AAB4B1]" />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  /* =======================================================
     PRODUCT
     ======================================================= */
  if (type === "product") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#D9D8D2]">
        <div
          className="
            absolute left-[8%] top-[12%] h-[70%] w-[84%] rounded-[26px]
            bg-[#EEEEEA] shadow-[0_24px_60px_rgba(0,0,0,0.11)]
          "
        />

        <div
          className="
            absolute left-[18%] top-[23%] h-[45%] w-[30%] rounded-[20px]
            bg-white shadow-[0_15px_35px_rgba(0,0,0,0.08)]
          "
        />

        <motion.div
          animate={
            reducedMotion
              ? { y: 0 }
              : {
                  y: active ? -4 : 0,
                }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }
          }
          className="
            absolute right-[17%] top-[26%] grid h-[76px] w-[76px]
            place-items-center rounded-[20px] bg-[#1C1C1C] text-white
            shadow-[0_20px_45px_rgba(0,0,0,0.16)] md:h-[88px] md:w-[88px]
          "
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
            <path
              d="M8 5L18 12L8 19V5Z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  /* =======================================================
     GROWTH
     ======================================================= */
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#D7D7D1]">
      <div
        className="
          absolute left-[17%] top-[11%] h-[72%] w-[64%] rotate-[6deg]
          rounded-[34px] bg-[#EFEFEA] shadow-[0_24px_60px_rgba(0,0,0,0.12)]
        "
      />

      <div
        className="
          absolute left-[22%] top-[21%] h-[54%] w-[56%] rounded-[22px]
          bg-[#FAFAF7] p-4
        "
      >
        <div className="flex items-center justify-between">
          <span className="font-sora text-[8px] font-semibold uppercase tracking-[0.12em] text-black/30">
            Analytics
          </span>

          <span className="rounded-full bg-black/[0.06] px-2 py-1 font-sora text-[7px] text-black/45">
            +12%
          </span>
        </div>

        <svg viewBox="0 0 200 100" fill="none" className="mt-4 h-[60px] w-full">
          <motion.path
            d="
              M5 82
              C28 79 35 60 53 61
              C73 61 76 72 94 58
              C115 41 125 56 145 34
              C162 16 177 22 195 8
            "
            stroke="#181818"
            strokeWidth="3"
            strokeLinecap="round"
            initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0.65 }}
            animate={{
              pathLength: reducedMotion ? 1 : active ? 1 : 0.65,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.9,
                    ease: "easeOut",
                  }
            }
          />
        </svg>
      </div>
    </div>
  );
}
