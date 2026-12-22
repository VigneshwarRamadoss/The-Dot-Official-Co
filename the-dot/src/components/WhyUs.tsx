"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface ReasonItem {
  number: string;
  leading: string;
  trailing: string;
  description: string;
  image: string;
  align: "left" | "right";
}

const REASONS: ReasonItem[] = [
  {
    number: "01",
    leading: "Strategy before",
    trailing: "execution",
    description:
      "We understand the business before choosing the solution.",
    image: "/why-us/why-01.jpg",
    align: "left",
  },
  {
    number: "02",
    leading: "Creativity with",
    trailing: "purpose",
    description: "Every design decision has a reason behind it.",
    image: "/why-us/why-02.jpg",
    align: "right",
  },
  {
    number: "03",
    leading: "Technology",
    trailing: "that works",
    description:
      "We build practical solutions, not unnecessary complexity.",
    image: "/why-us/why-03.jpg",
    align: "left",
  },
  {
    number: "04",
    leading: "One team,",
    trailing: "multiple capabilities",
    description:
      "Design, development, production and marketing under one roof.",
    image: "/why-us/why-04.jpg",
    align: "right",
  },
  {
    number: "05",
    leading: "Built for what",
    trailing: "comes next",
    description:
      "We think beyond launch day and create with scalability in mind.",
    image: "/why-us/why-05.jpg",
    align: "left",
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeInOutQuad(w: number) {
  return w < 0.5 ? 2 * w * w : 1 - (-2 * w + 2) ** 2 / 2;
}

/**
 * Why Us / How We Work — Single-Viewport Alternating Editorial Blocks.
 * Each block occupies a full 100svh desktop frame with alternating white/black
 * backgrounds, split headline around an expanding top-anchored image row
 * (`min(42vw, 760px)` max width, `38svh` max height, 16:10 aspect), and zero
 * dividers between blocks.
 */
export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMq.matches) {
      blockRefs.current.forEach((node) => {
        node?.style.setProperty("--tex-open", "1");
      });
      return;
    }

    const smoothedValues = REASONS.map(() => 0);

    const getScroller = () =>
      section.closest<HTMLElement>("[data-scene-scroll]") ?? null;

    // Tracks block top entry only so inner image growth never triggers measurement loops.
    const computeTarget = (
      node: HTMLElement,
      containerTop: number,
      containerH: number
    ) => {
      const rectTop = node.getBoundingClientRect().top - containerTop;
      const startTop = containerH * 0.72;
      const travel = Math.max(240, containerH * 0.6);
      const progress = clamp((startTop - rectTop) / travel, 0, 1);
      return easeInOutQuad(progress);
    };

    const syncImmediate = () => {
      const scroller = getScroller();
      if (scroller && scroller.dataset.active !== "true") return;

      const containerTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const containerH = scroller ? scroller.clientHeight : window.innerHeight;

      blockRefs.current.forEach((node, index) => {
        if (!node) return;
        const target = computeTarget(node, containerTop, containerH);
        smoothedValues[index] = target;
        node.style.setProperty("--tex-open", target.toFixed(4));
      });
    };

    syncImmediate();

    const tick = () => {
      if (reducedMq.matches) return;

      const scroller = getScroller();
      if (scroller && scroller.dataset.active !== "true") {
        return;
      }

      const containerTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const containerH = scroller ? scroller.clientHeight : window.innerHeight;

      for (let i = 0; i < REASONS.length; i += 1) {
        const node = blockRefs.current[i];
        if (!node) continue;

        const target = computeTarget(node, containerTop, containerH);
        const current = smoothedValues[i];
        const diff = target - current;

        if (Math.abs(diff) <= 0.002) {
          if (current !== target) {
            smoothedValues[i] = target;
            node.style.setProperty("--tex-open", target.toFixed(4));
          }
          continue;
        }

        const next = current + diff * 0.14;
        smoothedValues[i] = next;
        node.style.setProperty("--tex-open", next.toFixed(4));
      }
    };

    const handleMotionChange = () => {
      if (reducedMq.matches) {
        blockRefs.current.forEach((node, index) => {
          smoothedValues[index] = 1;
          node?.style.setProperty("--tex-open", "1");
        });
      } else {
        syncImmediate();
      }
    };

    const handleSectionChange = (event: Event) => {
      const detail = (event as CustomEvent<{ section?: string }>).detail;
      if (detail?.section === "hero") {
        window.requestAnimationFrame(syncImmediate);
      }
    };

    gsap.ticker.add(tick);
    reducedMq.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", syncImmediate);
    window.addEventListener("dot:section-change", handleSectionChange);

    return () => {
      gsap.ticker.remove(tick);
      reducedMq.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", syncImmediate);
      window.removeEventListener("dot:section-change", handleSectionChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative w-full overflow-x-clip bg-white text-[#111111]"
    >
      {/* =================================================
          SECTION HEADER (SEAMLESS LIGHT SURFACE)
         ================================================= */}
      <div data-header-theme="light" className="w-full bg-white text-[#111111]">
        <div
          className="
            relative
            z-10
            mx-auto
            w-full
            max-w-[1440px]
            px-4
            pb-4
            pt-10
            sm:px-6
            sm:pt-12
            md:px-10
            md:pb-6
            md:pr-24
            md:pt-20
            lg:px-12
            lg:pr-28
          "
        >
          <p className="font-sora text-[10px] font-semibold uppercase tracking-[0.28em] text-black/35">
            Why us
          </p>

          <h2
            className="
              mt-3
              max-w-[920px]
              font-sora
              text-[28px]
              font-bold
              leading-[1.02]
              tracking-[-0.05em]
              text-[#111111]
              min-[360px]:text-[33px]
              sm:text-[42px]
              md:mt-4
              md:text-[56px]
              md:leading-[0.98]
              md:tracking-[-0.055em]
              lg:text-[66px]
            "
          >
            We don&apos;t believe in one-size-fits-all solutions.
          </h2>

          <p
            className="
              mt-3
              max-w-[560px]
              font-sora
              text-[14px]
              leading-[1.58]
              text-black/55
              min-[360px]:text-[15px]
              md:mt-4
              md:text-[18px]
              md:leading-[1.6]
            "
          >
            Your business is different. Your digital strategy should be too.
          </p>
        </div>
      </div>

      {/* =================================================
          FIVE SINGLE-VIEWPORT ALTERNATING BLOCKS
         ================================================= */}
      <div className="relative z-10 flex w-full flex-col">
        {REASONS.map((reason, index) => {
          const isRight = reason.align === "right";
          const isDarkBlock = index % 2 === 1;

          return (
            <article
              key={reason.number}
              ref={(el) => {
                blockRefs.current[index] = el;
              }}
              data-header-theme={isDarkBlock ? "dark" : "light"}
              className={[
                "why-tex-block flex w-full flex-col justify-start transition-colors duration-300 md:min-h-[100svh]",
                isDarkBlock
                  ? "bg-[#0B0B0B] text-white"
                  : "bg-white text-[#111111]",
              ].join(" ")}
            >
              <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:pb-8 md:pl-10 md:pr-24 md:pt-[76px] lg:px-12 lg:pb-10 lg:pr-28 lg:pt-[84px]">
                <div
                  className={[
                    "flex w-full flex-col",
                    isRight ? "items-end text-right" : "items-start text-left",
                  ].join(" ")}
                >
                  {/* 1. Section Number + Decorative Rule */}
                  <div
                    className={[
                      "mb-4 flex items-center gap-4",
                      isRight ? "flex-row-reverse" : "",
                    ].join(" ")}
                  >
                    <span
                      className={`font-sora text-[12px] font-semibold tracking-[0.14em] tabular-nums ${
                        isDarkBlock ? "text-white/50" : "text-black/40"
                      }`}
                    >
                      {reason.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-px w-10 ${
                        isDarkBlock ? "bg-white/20" : "bg-black/15"
                      }`}
                    />
                  </div>

                  {/* 2-4. Split Headline: Leading + Expanding Image + Trailing */}
                  <h3
                    className={[
                      "flex w-full flex-col",
                      isRight ? "items-end text-right" : "items-start text-left",
                    ].join(" ")}
                  >
                    <span
                      className={`why-tex-heading why-tex-text block max-w-[18ch] font-sora font-bold ${
                        isDarkBlock ? "text-white" : "text-[#111111]"
                      }`}
                    >
                      {reason.leading}
                      <span className="sr-only"> </span>
                    </span>

                    <span
                      style={{
                        transformOrigin: isRight ? "top right" : "top left",
                      }}
                      className={[
                        "why-tex-media-box mt-4 md:mt-5",
                        isRight ? "self-end" : "self-start",
                        isDarkBlock
                          ? "bg-[#161616] ring-1 ring-white/10"
                          : "bg-[#EAE7E1]",
                      ].join(" ")}
                    >
                      <Image
                        src={reason.image}
                        alt=""
                        aria-hidden="true"
                        width={1200}
                        height={750}
                        sizes="(max-width: 767px) 86vw, (max-width: 1023px) 50vw, 42vw"
                        className="why-tex-img"
                      />
                    </span>

                    <span
                      className={`why-tex-heading why-tex-text mt-4 block max-w-[18ch] font-sora font-bold md:mt-5 ${
                        isDarkBlock ? "text-white" : "text-[#111111]"
                      }`}
                    >
                      {reason.trailing}
                    </span>
                  </h3>

                  {/* 5. Supporting Description */}
                  <p
                    className={`why-tex-body mt-3 max-w-[46ch] font-sora text-[14px] leading-[1.55] md:mt-4 md:text-[16px] lg:text-[17px] ${
                      isDarkBlock ? "text-white/68" : "text-black/62"
                    }`}
                  >
                    {reason.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
