"use client";

import { motion } from "motion/react";

import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const BAND_WORDS = [
  { text: "We", italic: false },
  { text: "turn", italic: false },
  { text: "business", italic: true },
  { text: "problems", italic: true },
  { text: "into", italic: false },
  { text: "digital", italic: false },
  { text: "experiences", italic: false },
  { text: "people", italic: false },
  { text: "choose.", italic: false },
];

export function HeroBand() {
  const reducedMotion = useSafeReducedMotion();

  return (
    <section
      aria-label="Positioning statement"
      className="
        relative
        w-full
        border-y
        border-black/[0.06]
        bg-white
        px-6
        py-24
        text-brand
        md:px-12
        md:py-36
      "
    >
      <div className="mx-auto max-w-[1160px] text-center">
        <p
          className="
            font-sora
            text-[30px]
            font-bold
            leading-[1.06]
            tracking-[-0.045em]
            text-brand
            sm:text-[40px]
            md:text-[50px]
            lg:text-[58px]
          "
        >
          {BAND_WORDS.map((word, index) => (
            <motion.span
              key={`${word.text}-${index}`}
              initial={
                reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : index * 0.055,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block mr-[0.26em] ${
                word.italic
                  ? "font-instrument font-normal italic tracking-[-0.025em]"
                  : ""
              }`}
            >
              {word.text}
            </motion.span>
          ))}
        </p>
      </div>
    </section>
  );
}
