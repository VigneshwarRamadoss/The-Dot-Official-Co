"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  type PanInfo,
} from "motion/react";

import {
  ServiceCard,
  type ServiceArtworkType,
} from "./ServiceCard";

type ServiceDotAnimation =
  | "playful"
  | "excited"
  | "thinking"
  | "proud";

interface Service {
  title: string;
  shortTitle: string;
  description: string;
  items: string[];
  artworkType: ServiceArtworkType;
  isDark?: boolean;
  dotThought: string;
  dotAnimation: ServiceDotAnimation;
}

const SERVICES: Service[] = [
  {
    title: "Web & App Development",
    shortTitle: "Web & App",
    description:
      "Digital experiences designed to perform. We build responsive websites, e-commerce platforms and mobile applications tailored to your business.",
    items: [
      "Website Design",
      "Web Development",
      "E-commerce",
      "Mobile Applications",
    ],
    artworkType: "experience",
    isDark: true,
    dotThought: "Smooth clicks. Happy humans.",
    dotAnimation: "excited",
  },
  {
    title: "Custom Software Solutions",
    shortTitle: "Software",
    description:
      "We simplify complex business operations through technology. From custom platforms to workflow automation, we build solutions around the way you work.",
    items: [
      "Custom Software",
      "SaaS",
      "Business Automation",
      "Integrations",
    ],
    artworkType: "product",
    dotThought: "Complex stuff, made weirdly simple.",
    dotAnimation: "thinking",
  },
  {
    title: "Content Creation & Production",
    shortTitle: "Content",
    description:
      "Content that captures attention and communicates your brand. We plan, shoot and produce content that gives your business a distinct voice.",
    items: [
      "Reels",
      "Photography",
      "Videography",
      "Creative Campaigns",
    ],
    artworkType: "brand",
    dotThought: "Give it a voice people remember.",
    dotAnimation: "playful",
  },
  {
    title: "Social Media & Digital Marketing",
    shortTitle: "Marketing",
    description:
      "We help brands build visibility, connect with audiences and grow their digital presence through strategic content and marketing.",
    items: [
      "Social Media Management",
      "SEO",
      "Digital Marketing",
      "Brand Strategy",
    ],
    artworkType: "growth",
    dotThought: "Small wins stacking up. I like this.",
    dotAnimation: "proud",
  },
];

const AUTO_PLAY_DELAY = 5000;

export function Services() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const [
    activeIndex,
    setActiveIndex,
  ] = useState(0);

  const [
    isVisible,
    setIsVisible,
  ] = useState(false);

  const [
    isTabVisible,
    setIsTabVisible,
  ] = useState(true);

  /* =======================================================
     CAROUSEL
     ======================================================= */

  const goTo = useCallback(
    (index: number) => {
      const total =
        SERVICES.length;

      setActiveIndex(
        (index + total) %
          total
      );
    },
    []
  );

  const previous =
    useCallback(() => {
      setActiveIndex(
        (previousIndex) =>
          (
            previousIndex -
            1 +
            SERVICES.length
          ) %
          SERVICES.length
      );
    }, []);

  const next =
    useCallback(() => {
      setActiveIndex(
        (previousIndex) =>
          (
            previousIndex +
            1
          ) %
          SERVICES.length
      );
    }, []);

  /* =======================================================
     SECTION VISIBILITY
     ======================================================= */

  useEffect(() => {
    const section =
      sectionRef.current;

    if (!section) {
      return;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          setIsVisible(
            entry.isIntersecting &&
              entry.intersectionRatio >
                0.45
          );
        },
        {
          threshold: [
            0,
            0.45,
            0.7,
          ],
        }
      );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =======================================================
     TAB VISIBILITY
     ======================================================= */

  useEffect(() => {
    const handleVisibilityChange =
      () => {
        setIsTabVisible(
          !document.hidden
        );
      };

    handleVisibilityChange();

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  /* =======================================================
     AUTOPLAY — 5 SECONDS
     ======================================================= */

  useEffect(() => {
    if (
      !isVisible ||
      !isTabVisible
    ) {
      return;
    }

    const timer =
      window.setTimeout(
        () => {
          setActiveIndex(
            (previousIndex) =>
              (
                previousIndex +
                1
              ) %
              SERVICES.length
          );
        },
        AUTO_PLAY_DELAY
      );

    return () => {
      window.clearTimeout(
        timer
      );
    };
  }, [
    activeIndex,
    isVisible,
    isTabVisible,
  ]);

  /* =======================================================
     ACTIVE SERVICE → DOT
     ======================================================= */

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const service =
      SERVICES[activeIndex];

    window.dispatchEvent(
      new CustomEvent(
        "dot:services-change",
        {
          detail: {
            index:
              activeIndex,
            title:
              service.title,
            animation:
              service.dotAnimation,
            thought:
              service.dotThought,
          },
        }
      )
    );
  }, [
    activeIndex,
    isVisible,
  ]);

  /* =======================================================
     CAROUSEL HOVER

     If DOT previously returned into navigation,
     intentionally entering the carousel brings
     it back out.
     ======================================================= */

  const handleCarouselEnter =
    useCallback(() => {
      const service =
        SERVICES[activeIndex];

      window.dispatchEvent(
        new CustomEvent(
          "dot:services-carousel",
          {
            detail: {
              animation:
                service.dotAnimation,
              thought:
                service.dotThought,
            },
          }
        )
      );
    }, [activeIndex]);

  /* =======================================================
     DRAG / SWIPE
     ======================================================= */

  const handleDragEnd = (
    _event:
      | MouseEvent
      | TouchEvent
      | PointerEvent,
    info: PanInfo
  ) => {
    const distance =
      info.offset.x;

    const velocity =
      info.velocity.x;

    if (
      distance < -70 ||
      velocity < -500
    ) {
      next();
      return;
    }

    if (
      distance > 70 ||
      velocity > 500
    ) {
      previous();
    }
  };

  /* =======================================================
     RELATIVE POSITION
     ======================================================= */

  const getRelativeIndex = (
    index: number
  ) => {
    const total =
      SERVICES.length;

    let difference =
      index -
      activeIndex;

    if (
      difference >
      total / 2
    ) {
      difference -=
        total;
    }

    if (
      difference <
      -total / 2
    ) {
      difference +=
        total;
    }

    return difference;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="
        relative
        h-[100svh]
        min-h-[680px]
        w-full
        overflow-hidden
        bg-[#F8F7F4]
        px-4
        md:px-8
      "
    >
      <div
        className="
          mx-auto
          grid
          h-full
          w-full
          max-w-[1440px]
          grid-rows-[auto_minmax(0,1fr)]
        "
      >
        {/* =================================================
            HEADER
           ================================================= */}

        <div
          className="
            relative
            z-20
            pt-16
            md:pt-18
            lg:pt-20
          "
        >
          <div
            className="
              max-w-[780px]
              text-left
            "
          >
            <p
              className="
                font-sora
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.34em]
                text-black/45
                md:text-[10px]
              "
            >
              Services
            </p>

            <h2
              className="
                mt-1.5
                font-sora
                text-[30px]
                font-bold
                leading-[1.02]
                tracking-[-0.05em]
                text-[#171717]
                sm:text-[36px]
                md:text-[42px]
                xl:text-[48px]
              "
            >
              Everything your business needs to grow digitally.
            </h2>

            <p
              className="
                mt-3
                max-w-[600px]
                font-sora
                text-[12px]
                leading-[1.55]
                text-black/50
                sm:text-[13px]
                md:text-[14px]
              "
            >
              We combine creative thinking, technical expertise and strategic execution to deliver solutions that make an impact.
            </p>
          </div>
        </div>

        {/* =================================================
            CAROUSEL
           ================================================= */}

        <motion.div
          drag="x"
          dragConstraints={{
            left: 0,
            right: 0,
          }}
          dragElastic={
            0.12
          }
          onDragEnd={
            handleDragEnd
          }
          onPointerEnter={
            handleCarouselEnter
          }
          className="
            relative
            mx-auto
            min-h-0
            w-full
            max-w-[1380px]
            cursor-grab
            touch-pan-y
            select-none
            active:cursor-grabbing
          "
        >
          {/* =================================================
              SMALLER CAROUSEL
             ================================================= */}

          <div
            className="
              absolute
              inset-0
              origin-center
              -translate-y-[18px]
              scale-[0.82]
              sm:scale-[0.84]
              md:scale-[0.86]
              lg:scale-[0.88]
              xl:scale-[0.9]
            "
          >
            {SERVICES.map(
              (
                service,
                index
              ) => {
                const relative =
                  getRelativeIndex(
                    index
                  );

                return (
                  <ServiceCard
                    key={
                      service.title
                    }
                    index={
                      index
                    }
                    title={
                      service.title
                    }
                    shortTitle={
                      service.shortTitle
                    }
                    description={
                      service.description
                    }
                    items={
                      service.items
                    }
                    artworkType={
                      service.artworkType
                    }
                    isDark={
                      service.isDark
                    }
                    relativeIndex={
                      relative
                    }
                    isActive={
                      relative === 0
                    }
                    onClick={() =>
                      goTo(index)
                    }
                  />
                );
              }
            )}
          </div>

          {/* =================================================
              DOT HOME
             ================================================= */}

          <span
            data-dot-services-home
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              bottom-[54px]
              left-1/2
              h-px
              w-px
              -translate-x-1/2
              md:bottom-[58px]
            "
          />
        </motion.div>
      </div>
    </section>
  );
}
