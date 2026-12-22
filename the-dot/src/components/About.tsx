"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import dynamic from "next/dynamic";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type {
  RobotMode,
} from "./RobotScene3D";

/* =========================================================
   CLIENT-ONLY 3D ROBOT
   ========================================================= */

const RobotScene3D = dynamic(
  () =>
    import("./RobotScene3D").then(
      (module) => module.RobotScene3D
    ),
  {
    ssr: false,

    loading: () => (
      <div className="h-full w-full" />
    ),
  }
);

/* =========================================================
   SUPPORT IMAGE
   ========================================================= */

const SUPPORT_IMAGE =
  "/about/robot/robot_360_turnaround.svg";

/* =========================================================
   STORY
   ========================================================= */

const STORY = [
  {
    number: "01",

    eyebrow:
      "ABOUT US",

    title:
      "More than an agency. A growth partner.",

    body:
      "The Dot is a creative and digital growth agency helping businesses transform ideas into meaningful digital experiences.",
  },

  {
    number: "02",

    eyebrow:
      "WHAT WE BRING TOGETHER",

    title:
      "Solutions that don't just look good — they work.",

    body:
      "We bring together design, technology, content and strategy to build solutions that don't just look good — they work.",
  },

  {
    number: "03",

    eyebrow:
      "ONE OBJECTIVE",

    title:
      "Making your business move forward.",

    body:
      "Whether it's a website, a digital product, a brand's online presence or a complete content strategy, we approach every project with one objective: making your business move forward.",
  },
];

/* =========================================================
   ABOUT
   ========================================================= */

export function About() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const quoteRef =
    useRef<HTMLDivElement>(null);

  const robotEnterRef =
    useRef<HTMLDivElement>(null);

  const robotStageRef =
    useRef<HTMLDivElement>(null);

  const hiBubbleRef =
    useRef<HTMLDivElement>(null);

  const byeBubbleRef =
    useRef<HTMLDivElement>(null);

  const panelRefs =
    useRef<
      Array<HTMLDivElement | null>
    >([]);

  const [
    robotMode,
    setRobotMode,
  ] = useState<RobotMode>("intro");

  const robotModeRef =
    useRef<RobotMode>("intro");

  const changeRobotMode = (
    next: RobotMode
  ) => {
    if (
      robotModeRef.current === next
    ) {
      return;
    }

    robotModeRef.current = next;

    setRobotMode(next);
  };

  /* =======================================================
     ABOUT STORY
     ======================================================= */

  useEffect(() => {
    const section =
      sectionRef.current;

    const quote =
      quoteRef.current;

    const robotEnter =
      robotEnterRef.current;

    const robotStage =
      robotStageRef.current;

    const hiBubble =
      hiBubbleRef.current;

    const byeBubble =
      byeBubbleRef.current;

    const panels =
      panelRefs.current.filter(
        (
          panel
        ): panel is HTMLDivElement =>
          panel !== null
      );

    if (
      !section ||
      !quote ||
      !robotEnter ||
      !robotStage ||
      !hiBubble ||
      !byeBubble ||
      panels.length !== STORY.length
    ) {
      return;
    }

    gsap.registerPlugin(
      ScrollTrigger
    );

    const scroller =
      section.closest<HTMLElement>(
        '[data-scene-scroll][data-active="true"]'
      ) ??
      section.closest<HTMLElement>(
        "[data-scene-scroll]"
      ) ??
      undefined;

    const reduced =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    const leftPosition = () =>
      -Math.min(
        window.innerWidth * 0.24,
        360
      );

    const introRobotOffsetY = 34;

    const mm = gsap.matchMedia();

    /* =====================================================
       DESKTOP & TABLET (>= 768px) — PRESERVED UNCHANGED
       ===================================================== */
    mm.add("(min-width: 768px)", () => {
      if (reduced) {
        gsap.set(quote, {
          opacity: 1,
          y: 0,
        });

        gsap.set(robotEnter, {
          opacity: 1,
          y: 0,
          scale: 1,
        });

        gsap.set(robotStage, {
          opacity: 1,
          x: 0,
          y: introRobotOffsetY,
          scale: 1,
        });

        gsap.set(hiBubble, {
          opacity: 1,
          y: 0,
          scale: 1,
        });

        gsap.set(byeBubble, {
          opacity: 0,
          visibility: "hidden",
        });

        gsap.set(panels, {
          opacity: 0,
          visibility: "hidden",
        });

        changeRobotMode("intro");
        return;
      }

      gsap.set(quote, {
        opacity: 1,
        y: 0,
      });

      gsap.set(robotEnter, {
        opacity: 0,
        y: 54,
        scale: 0.94,
        transformOrigin: "50% 100%",
      });

      gsap.set(robotStage, {
        opacity: 1,
        x: 0,
        y: introRobotOffsetY,
        scale: 1,
        rotation: 0,
        transformOrigin: "50% 100%",
      });

      gsap.set(hiBubble, {
        opacity: 0,
        y: 10,
        scale: 0.9,
      });

      gsap.set(byeBubble, {
        opacity: 0,
        y: 10,
        scale: 0.9,
      });

      gsap.set(panels, {
        opacity: 0,
        y: 26,
        visibility: "hidden",
        pointerEvents: "none",
      });

      gsap.to(robotEnter, {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          scroller,
          start: "top 82%",
          end: "top 10%",
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.12,
          invalidateOnRefresh: true,
        },
      });

      timeline.call(() => {
        changeRobotMode("intro");
      });

      timeline.to(robotStage, {
        y: introRobotOffsetY - 38,
        duration: 0.13,
        ease: "power2.out",
      });

      timeline.to(robotStage, {
        y: introRobotOffsetY,
        duration: 0.18,
        ease: "power2.in",
      });

      timeline.to(robotStage, {
        scaleX: 1.025,
        scaleY: 0.975,
        duration: 0.055,
      });

      timeline.to(robotStage, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.09,
        ease: "power2.out",
      });

      timeline.to(
        hiBubble,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.16,
          ease: "back.out(1.4)",
        },
        "-=0.07"
      );

      timeline.to({}, { duration: 0.22 });

      timeline.to(hiBubble, {
        opacity: 0,
        y: -6,
        scale: 0.95,
        duration: 0.12,
      });

      timeline.call(() => {
        changeRobotMode("story-1");
      });

      timeline.to(
        quote,
        {
          y: -140,
          opacity: 0,
          duration: 0.32,
          ease: "power2.in",
        },
        "<"
      );

      timeline.to(
        robotStage,
        {
          x: leftPosition,
          y: 0,
          duration: 0.42,
          ease: "power3.inOut",
        },
        "<"
      );

      timeline.set(panels[0], {
        visibility: "visible",
      });

      timeline.to(panels[0], {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power3.out",
      });

      timeline.to({}, { duration: 0.5 });

      timeline.to(panels[0], {
        opacity: 0,
        y: -20,
        duration: 0.22,
        ease: "power2.inOut",
      });

      timeline.set(panels[0], {
        visibility: "hidden",
      });

      timeline.call(() => {
        changeRobotMode("story-2");
      });

      timeline.to(
        robotStage,
        {
          y: 15,
          rotation: -1.7,
          scale: 0.99,
          duration: 0.17,
          ease: "sine.inOut",
        },
        "-=0.09"
      );

      timeline.to(robotStage, {
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.22,
        ease: "power2.out",
      });

      timeline.set(panels[1], {
        visibility: "visible",
      });

      timeline.to(
        panels[1],
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power3.out",
        },
        "-=0.15"
      );

      timeline.to({}, { duration: 0.5 });

      timeline.to(panels[1], {
        opacity: 0,
        y: -20,
        duration: 0.22,
        ease: "power2.inOut",
      });

      timeline.set(panels[1], {
        visibility: "hidden",
      });

      timeline.call(() => {
        changeRobotMode("story-3");
      });

      timeline.to(
        robotStage,
        {
          y: 14,
          rotation: 1.7,
          scale: 0.99,
          duration: 0.17,
          ease: "sine.inOut",
        },
        "-=0.09"
      );

      timeline.to(robotStage, {
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.22,
        ease: "power2.out",
      });

      timeline.set(panels[2], {
        visibility: "visible",
      });

      timeline.to(
        panels[2],
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power3.out",
        },
        "-=0.15"
      );

      timeline.to({}, { duration: 0.52 });

      timeline.to(panels[2], {
        opacity: 0,
        y: -18,
        duration: 0.22,
        ease: "power2.inOut",
      });

      timeline.to(
        robotStage,
        {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.34,
          ease: "power3.inOut",
        },
        "-=0.11"
      );

      timeline.set(panels[2], {
        visibility: "hidden",
      });

      timeline.call(() => {
        changeRobotMode("intro");
      });

      timeline.to(robotStage, {
        y: -5,
        scale: 1.012,
        duration: 0.1,
        ease: "power2.out",
      });

      timeline.to(robotStage, {
        y: 0,
        scale: 1,
        duration: 0.12,
        ease: "power2.inOut",
      });

      timeline.to(
        byeBubble,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.16,
          ease: "back.out(1.4)",
        },
        "-=0.05"
      );

      timeline.to({}, { duration: 0.18 });

      timeline.call(() => {
        changeRobotMode("exit");
      });

      timeline.to({}, { duration: 0.36 });

      timeline.to(
        byeBubble,
        {
          opacity: 0,
          y: -5,
          scale: 0.94,
          duration: 0.12,
          ease: "power2.in",
        },
        "-=0.15"
      );

      timeline.set(robotStage, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        visibility: "visible",
      });

      timeline.set(byeBubble, {
        opacity: 0,
        visibility: "hidden",
      });
    });

    /* =====================================================
       MOBILE (< 768px) — STACKED NATURAL SCROLL COMPOSITION
       ===================================================== */
    mm.add("(max-width: 767px)", () => {
      gsap.set([quote, robotEnter, robotStage, ...panels], {
        clearProps: "all",
      });

      if (reduced) {
        changeRobotMode("intro");
        gsap.set(hiBubble, { opacity: 1, visibility: "visible" });
        gsap.set(byeBubble, { opacity: 0, visibility: "hidden" });
        return;
      }

      gsap.set(hiBubble, { opacity: 1, y: 0, scale: 1, visibility: "visible" });
      gsap.set(byeBubble, { opacity: 0, y: 6, scale: 0.92, visibility: "hidden" });

      gsap.fromTo(
        robotEnter,
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: robotEnter,
            scroller,
            start: "top 90%",
            once: true,
          },
        }
      );

      ScrollTrigger.create({
        trigger: robotStage,
        scroller,
        start: "top 58%",
        end: "bottom 26%",
        onEnter: () => {
          changeRobotMode("intro");
          gsap.to(byeBubble, { opacity: 0, duration: 0.18, overwrite: true });
          gsap.to(hiBubble, { opacity: 1, y: 0, scale: 1, duration: 0.25, visibility: "visible", overwrite: true });
        },
        onLeave: () => {
          changeRobotMode("exit");
          gsap.to(hiBubble, { opacity: 0, duration: 0.18, overwrite: true });
          gsap.set(byeBubble, { visibility: "visible" });
          gsap.to(byeBubble, { opacity: 1, y: 0, scale: 1, duration: 0.28, overwrite: true });
        },
        onEnterBack: () => {
          changeRobotMode("intro");
          gsap.to(byeBubble, { opacity: 0, duration: 0.18, overwrite: true });
          gsap.to(hiBubble, { opacity: 1, y: 0, scale: 1, duration: 0.25, visibility: "visible", overwrite: true });
        },
      });

      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              scroller,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      mm.revert();
    };
  }, []);

  /* =======================================================
     JSX
     ======================================================= */

  return (
    <section
      ref={sectionRef}
      id="about"
      className="
        relative
        z-20
        w-full
        isolate
        bg-white
        px-4
        pb-12
        pt-10
        text-brand
        sm:px-6
        md:h-[430svh]
        md:p-0
      "
    >
      {/* =================================================
          NATIVE STICKY VIEWPORT (DESKTOP) / STACKED (MOBILE)
         ================================================= */}

      <div
        className="
          bg-white
          md:sticky
          md:top-0
          md:z-20
          md:h-[100svh]
          md:w-full
          md:overflow-hidden
        "
      >
        {/* =================================================
            INTRODUCTORY QUOTATION HEADING
           ================================================= */}

        <div
          ref={quoteRef}
          className="
            pointer-events-none
            relative
            z-30
            mx-auto
            w-full
            max-w-[980px]
            px-2
            pt-4
            text-center
            will-change-transform
            sm:px-6
            md:px-24
            md:pt-[86px]
          "
        >
          <p
            className="
              font-sora
              text-[23px]
              font-bold
              leading-[1.1]
              tracking-[-0.045em]
              text-brand
              min-[360px]:text-[25px]
              sm:text-[32px]
              md:text-[38px]
              md:leading-[1.08]
              lg:text-[44px]
            "
          >
            We turn{" "}
            <span className="font-instrument font-normal italic tracking-[-0.025em]">
              business problems
            </span>{" "}
            into digital
            <br className="hidden md:inline" /> experiences people choose.
          </p>
        </div>

        {/* =================================================
            3D ROBOT
           ================================================= */}

        <div
          ref={robotEnterRef}
          className="pointer-events-none relative mt-4 flex justify-center will-change-transform md:mt-0 md:block md:absolute md:inset-0 md:z-20"
        >
          <div
            ref={robotStageRef}
            className="
              pointer-events-none
              relative
              z-20
              h-[245px]
              w-[205px]
              will-change-transform
              min-[375px]:h-[275px]
              min-[375px]:w-[225px]
              sm:h-[min(340px,46svh)]
              sm:w-[260px]
              md:absolute
              md:left-1/2
              md:top-[56%]
              md:h-[min(440px,56svh)]
              md:w-[320px]
              md:-translate-x-1/2
              md:-translate-y-1/2
              lg:h-[min(500px,62svh)]
              lg:w-[360px]
            "
          >
            <RobotScene3D mode={robotMode} />

            {/* HI */}

            <div
              ref={hiBubbleRef}
              className="
                absolute
                right-0
                top-[12%]
                z-30
                rounded-full
                border
                border-black/10
                bg-white
                px-3.5
                py-1.5
                shadow-[0_15px_38px_rgba(24,24,24,0.08)]
                sm:-right-4
                md:-right-8
                md:top-[15%]
                md:px-4
                md:py-2
              "
            >
              <span
                className="
                  font-sora
                  text-[11px]
                  font-semibold
                  tracking-[0.08em]
                  text-brand
                "
              >
                HI!
              </span>
            </div>

            {/* BYE */}

            <div
              ref={byeBubbleRef}
              className="
                absolute
                right-0
                top-[12%]
                z-30
                rounded-full
                border
                border-black/10
                bg-white
                px-3.5
                py-1.5
                shadow-[0_15px_38px_rgba(24,24,24,0.08)]
                sm:-right-4
                md:-right-10
                md:top-[15%]
                md:px-4
                md:py-2
              "
            >
              <span
                className="
                  font-sora
                  text-[11px]
                  font-semibold
                  tracking-[0.08em]
                  text-brand
                "
              >
                BYE!
              </span>
            </div>
          </div>
        </div>

        {/* =================================================
            STORY PANELS
           ================================================= */}

        <div className="relative z-30 mt-6 flex flex-col gap-6 md:static md:mt-0 md:block">
          {STORY.map((item, index) => (
            <div
              key={item.number}
              ref={(element) => {
                panelRefs.current[index] = element;
              }}
              className="
                relative
                w-full
                rounded-[22px]
                border
                border-black/[0.06]
                bg-[#FBFBFB]
                p-5
                md:absolute
                md:left-auto
                md:right-[7vw]
                md:top-[16svh]
                md:z-30
                md:w-[43vw]
                md:max-w-[650px]
                md:rounded-none
                md:border-0
                md:bg-transparent
                md:p-0
              "
            >
              {/* COPY */}

              <div className="md:ml-auto md:max-w-[610px]">
                <div className="mb-3 flex items-center gap-3.5 md:mb-4 md:gap-4">
                  <span className="font-sora text-[10px] font-semibold tracking-[0.14em] text-accent md:text-[11px]">
                    {item.number}
                  </span>

                  <span className="h-px w-8 bg-black/15" />

                  <span className="font-sora text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted md:text-[11px]">
                    {item.eyebrow}
                  </span>
                </div>

                <h2
                  className="
                    font-sora
                    text-[25px]
                    font-bold
                    leading-[1.04]
                    tracking-[-0.045em]
                    text-brand
                    min-[360px]:text-[28px]
                    sm:text-[36px]
                    md:text-[46px]
                    md:leading-[0.98]
                    md:tracking-[-0.05em]
                    lg:text-[52px]
                  "
                >
                  {item.title}
                </h2>

                <p
                  className="
                    mt-3.5
                    max-w-[560px]
                    font-sora
                    text-[14px]
                    leading-[1.6]
                    text-text-secondary
                    md:mt-5
                    md:text-[15px]
                    md:leading-[1.65]
                  "
                >
                  {item.body}
                </p>
              </div>

              {/* IMAGE */}

              <div
                className="
                  mt-5
                  w-full
                  overflow-hidden
                  rounded-[16px]
                  border
                  border-black/[0.07]
                  bg-white
                  p-3
                  shadow-[0_12px_36px_rgba(24,24,24,0.04)]
                  md:ml-auto
                  md:mt-10
                  md:max-w-[610px]
                  md:rounded-[20px]
                  md:bg-[#FBFBFB]
                  md:p-5
                  md:shadow-[0_18px_60px_rgba(24,24,24,0.05)]
                "
              >
                <img
                  src={SUPPORT_IMAGE}
                  alt="THE DOT robot turnaround"
                  draggable={false}
                  className="
                    block
                    h-[120px]
                    w-full
                    select-none
                    object-contain
                    min-[360px]:h-[140px]
                    sm:h-[180px]
                    md:h-[210px]
                  "
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
