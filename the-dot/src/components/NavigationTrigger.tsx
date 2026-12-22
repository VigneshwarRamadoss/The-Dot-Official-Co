"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { EdgeCurve, EDGE_CURVE_WIDTH } from "./EdgeCurve";
import { GrokBot, type AnimationName } from "./mascot/GrokBot";

interface NavigationTriggerProps {
  isOpen: boolean;
  activeSection: string;
  onToggle: () => void;
  routeMode?: "default" | "contact-form";
}

const MORPH_DURATION = 1.05;
const MORPH_EASE = "power3.inOut";
const COLLAPSED_SCALE_X = 0.018;

const DOT_SIZE = 56;
const DOT_MESSAGE_DELAY = 900;
const DOT_MESSAGE_DURATION = 2800;
const DOT_IDLE_DELAY = 10000;
const DOT_DROWSY_DURATION = 2500;
const DOT_WAKE_DURATION = 1400;

export function NavigationTrigger({
  isOpen,
  activeSection,
  onToggle,
  routeMode = "default",
}: NavigationTriggerProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const curveWrapperRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLSpanElement>(null);
  const scrollerRef = useRef<HTMLElement | null>(null);

  const collapsedRef = useRef(false);
  const animatingRef = useRef(false);

  const [pressed, setPressed] = useState(false);

  /* =========================================================
     NAV AVATAR STATE (PERMANENTLY CONFINED TO NAV BAR)
     ========================================================= */
  const [dotAnimation, setDotAnimation] = useState<AnimationName>("idle");
  const dotAnimationRef = useRef<AnimationName>("idle");

  useEffect(() => {
    dotAnimationRef.current = dotAnimation;
  }, [dotAnimation]);

  const [showDotMessage, setShowDotMessage] = useState(false);
  const dotMessageDelayRef = useRef<number | null>(null);
  const dotMessageHideRef = useRef<number | null>(null);
  const dotIdleTimerRef = useRef<number | null>(null);
  const dotSleepTimerRef = useRef<number | null>(null);
  const dotWakeTimerRef = useRef<number | null>(null);

  const contactMode = routeMode === "contact-form";
  const isPersistentScene = activeSection !== "hero" || contactMode;

  const clearDotTimers = useCallback(() => {
    if (dotMessageDelayRef.current !== null) {
      window.clearTimeout(dotMessageDelayRef.current);
      dotMessageDelayRef.current = null;
    }
    if (dotMessageHideRef.current !== null) {
      window.clearTimeout(dotMessageHideRef.current);
      dotMessageHideRef.current = null;
    }
  }, []);

  const hideDotMessage = useCallback(() => {
    if (dotMessageHideRef.current !== null) {
      window.clearTimeout(dotMessageHideRef.current);
      dotMessageHideRef.current = null;
    }
    setShowDotMessage(false);
    setDotAnimation("idle");
  }, []);

  const revealDotMessage = useCallback(() => {
    if (activeSection !== "hero" || contactMode || isOpen) {
      return;
    }

    const scroller = document.querySelector<HTMLElement>(
      '[data-scene-scroll][data-active="true"]'
    );
    if (scroller && scroller.scrollTop > 20) {
      return;
    }

    if (dotMessageHideRef.current !== null) {
      window.clearTimeout(dotMessageHideRef.current);
    }

    setDotAnimation("playful");
    setShowDotMessage(true);

    dotMessageHideRef.current = window.setTimeout(() => {
      setShowDotMessage(false);
      setDotAnimation("idle");
      dotMessageHideRef.current = null;
    }, DOT_MESSAGE_DURATION);
  }, [activeSection, contactMode, isOpen]);

  /* =========================================================
     CURVE EXPAND / COLLAPSE
     ========================================================= */
  const expandCurve = useCallback((immediate = false) => {
    const button = buttonRef.current;
    const curve = curveWrapperRef.current;
    const hamburger = hamburgerRef.current;
    if (!button || !curve || !hamburger) {
      return;
    }

    collapsedRef.current = false;
    gsap.killTweensOf([button, curve, hamburger]);
    gsap.set(button, { x: 0 });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (immediate || reduced) {
      animatingRef.current = false;
      gsap.set(curve, { scaleX: 1 });
      gsap.set(hamburger, { opacity: 1, scale: 1, x: 0 });
      return;
    }

    animatingRef.current = true;
    const timeline = gsap.timeline({
      onComplete: () => {
        animatingRef.current = false;
      },
    });

    timeline.to(curve, {
      scaleX: 1,
      duration: MORPH_DURATION,
      ease: MORPH_EASE,
      overwrite: "auto",
    });

    timeline.to(
      hamburger,
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 0.32,
        ease: "power2.out",
      },
      "-=0.38"
    );
  }, []);

  const collapseCurve = useCallback((immediate = false) => {
    const curve = curveWrapperRef.current;
    const hamburger = hamburgerRef.current;
    if (!curve || !hamburger) {
      return;
    }

    collapsedRef.current = true;
    gsap.killTweensOf([curve, hamburger]);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (immediate || reduced) {
      animatingRef.current = false;
      gsap.set(hamburger, { opacity: 0, scale: 0.82, x: 8 });
      gsap.set(curve, { scaleX: COLLAPSED_SCALE_X });
      return;
    }

    animatingRef.current = true;
    const timeline = gsap.timeline({
      onComplete: () => {
        animatingRef.current = false;
      },
    });

    timeline.to(hamburger, {
      opacity: 0,
      scale: 0.82,
      x: 8,
      duration: 0.22,
      ease: "power2.in",
    });

    timeline.to(
      curve,
      {
        scaleX: COLLAPSED_SCALE_X,
        duration: MORPH_DURATION,
        ease: MORPH_EASE,
        overwrite: "auto",
      },
      "-=0.08"
    );
  }, []);

  /* =========================================================
     HERO ENTRY PROMPT
     ========================================================= */
  useEffect(() => {
    clearDotTimers();

    if (activeSection !== "hero" || contactMode || isOpen) {
      const resetTimer = window.setTimeout(() => {
        setShowDotMessage(false);
        setDotAnimation("idle");
      }, 0);
      return () => {
        window.clearTimeout(resetTimer);
        clearDotTimers();
      };
    }

    const scroller = document.querySelector<HTMLElement>(
      '[data-scene-scroll][data-active="true"]'
    );
    if (scroller && scroller.scrollTop > 20) {
      return clearDotTimers;
    }

    dotMessageDelayRef.current = window.setTimeout(() => {
      revealDotMessage();
      dotMessageDelayRef.current = null;
    }, DOT_MESSAGE_DELAY);

    return () => {
      clearDotTimers();
    };
  }, [activeSection, clearDotTimers, contactMode, isOpen, revealDotMessage]);

  useEffect(() => {
    const handleDotScroll = () => {
      clearDotTimers();
      setShowDotMessage(false);
      setDotAnimation("idle");
    };

    document.addEventListener("scroll", handleDotScroll, true);
    return () => {
      document.removeEventListener("scroll", handleDotScroll, true);
    };
  }, [clearDotTimers]);

  /* =========================================================
     INACTIVITY (DROWSY / SLEEPING / WAKING)
     ========================================================= */
  useEffect(() => {
    const clearInactivityTimers = () => {
      if (dotIdleTimerRef.current !== null) {
        window.clearTimeout(dotIdleTimerRef.current);
        dotIdleTimerRef.current = null;
      }
      if (dotSleepTimerRef.current !== null) {
        window.clearTimeout(dotSleepTimerRef.current);
        dotSleepTimerRef.current = null;
      }
      if (dotWakeTimerRef.current !== null) {
        window.clearTimeout(dotWakeTimerRef.current);
        dotWakeTimerRef.current = null;
      }
    };

    const startIdleCountdown = () => {
      if (dotIdleTimerRef.current !== null) {
        window.clearTimeout(dotIdleTimerRef.current);
      }

      dotIdleTimerRef.current = window.setTimeout(() => {
        setShowDotMessage(false);
        dotAnimationRef.current = "drowsy";
        setDotAnimation("drowsy");

        dotSleepTimerRef.current = window.setTimeout(() => {
          dotAnimationRef.current = "sleeping";
          setDotAnimation("sleeping");
        }, DOT_DROWSY_DURATION);
      }, DOT_IDLE_DELAY);
    };

    const handleActivity = () => {
      const sleeping =
        dotAnimationRef.current === "sleeping" ||
        dotAnimationRef.current === "drowsy";

      if (dotSleepTimerRef.current !== null) {
        window.clearTimeout(dotSleepTimerRef.current);
      }
      if (dotWakeTimerRef.current !== null) {
        window.clearTimeout(dotWakeTimerRef.current);
      }

      if (sleeping) {
        dotAnimationRef.current = "waking";
        setDotAnimation("waking");
        dotWakeTimerRef.current = window.setTimeout(() => {
          dotAnimationRef.current = "idle";
          setDotAnimation("idle");
        }, DOT_WAKE_DURATION);
      }

      startIdleCountdown();
    };

    window.addEventListener("pointermove", handleActivity, { passive: true });
    window.addEventListener("pointerdown", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity);
    window.addEventListener("wheel", handleActivity, { passive: true });

    startIdleCountdown();

    return () => {
      clearInactivityTimers();
      window.removeEventListener("pointermove", handleActivity);
      window.removeEventListener("pointerdown", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("wheel", handleActivity);
    };
  }, []);

  /* =========================================================
     PERSISTENT SCROLL & SCENE VISIBILITY
     Work, Services, Team, and Contact always keep the side bar
     visible and expanded; Hero collapses gracefully past 20px
     and expands on right-edge pointer hover.
     ========================================================= */
  useEffect(() => {
    const findActiveScroller = () => {
      const active = document.querySelector<HTMLElement>(
        '[data-scene-scroll][data-active="true"]'
      );
      scrollerRef.current = active;
      return active;
    };

    let scroller = findActiveScroller();

    const syncNavigation = (immediate = false) => {
      if (isOpen) {
        return;
      }

      if (isPersistentScene) {
        expandCurve(true);
        return;
      }

      scroller = scrollerRef.current ?? findActiveScroller();
      if (!scroller) {
        expandCurve(immediate);
        return;
      }

      if (scroller.scrollTop <= 20) {
        expandCurve(immediate);
      } else {
        collapseCurve(immediate);
      }
    };

    const handleScroll = () => {
      syncNavigation(false);
    };

    const handleSceneChange = () => {
      window.requestAnimationFrame(() => {
        scroller?.removeEventListener("scroll", handleScroll);
        scroller = findActiveScroller();
        scroller?.addEventListener("scroll", handleScroll, { passive: true });
        syncNavigation(isPersistentScene);
      });
    };

    const handleMenuToggle = () => {
      if (isOpen) {
        collapseCurve(true);
      } else {
        syncNavigation(true);
      }
    };

    handleMenuToggle();
    scroller?.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    window.addEventListener("dot:section-change", handleSceneChange);

    return () => {
      scroller?.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("dot:section-change", handleSceneChange);
    };
  }, [collapseCurve, expandCurve, isOpen, isPersistentScene]);

  /* =========================================================
     RIGHT EDGE HOVER (HERO SCROLLED COLLAPSE RECOVERY)
     ========================================================= */
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (isOpen || isPersistentScene) {
        return;
      }

      const distance = window.innerWidth - event.clientX;
      if (distance <= 24) {
        if (collapsedRef.current) {
          expandCurve();
        }
        return;
      }

      const scroller = scrollerRef.current;
      if (
        distance > 130 &&
        scroller &&
        scroller.scrollTop > 20 &&
        !collapsedRef.current &&
        !animatingRef.current
      ) {
        collapseCurve();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [collapseCurve, expandCurve, isOpen, isPersistentScene]);

  const handleClick = () => {
    hideDotMessage();
    if (collapsedRef.current) {
      expandCurve();
      return;
    }

    setDotAnimation("excited");
    setPressed(true);
    window.setTimeout(() => {
      setPressed(false);
    }, 200);
    onToggle();
  };

  const tooltipVisible = !isOpen && showDotMessage;

  return (
    <>
      {!isOpen && !isPersistentScene && (
        <div
          aria-hidden="true"
          className="fixed bottom-0 right-0 top-0 z-[88] hidden w-[24px] md:block"
          onPointerEnter={() => {
            if (collapsedRef.current) {
              expandCurve();
            }
          }}
        />
      )}

      <button
        ref={buttonRef}
        type="button"
        aria-label="Open navigation"
        onClick={handleClick}
        onPointerEnter={() => {
          if (collapsedRef.current) {
            expandCurve();
            return;
          }
          setDotAnimation("curious");
          setShowDotMessage(true);
        }}
        onPointerDown={() => {
          if (!collapsedRef.current) {
            setPressed(true);
            setDotAnimation("excited");
          }
        }}
        onPointerUp={() => {
          setPressed(false);
        }}
        onPointerCancel={() => {
          setPressed(false);
          hideDotMessage();
        }}
        onPointerLeave={() => {
          setPressed(false);
          setShowDotMessage(false);
          setDotAnimation("idle");
        }}
        className="
          fixed
          bottom-0
          right-0
          top-0
          z-[90]
          hidden
          items-center
          justify-end
          border-0
          bg-transparent
          p-0
          outline-none
          cursor-pointer
          focus-visible:ring-2
          focus-visible:ring-[#181818]
          will-change-transform
          md:flex
        "
        style={{
          width: `${EDGE_CURVE_WIDTH}px`,
        }}
      >
        <div
          ref={curveWrapperRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transformOrigin: "right center",
          }}
        >
          <EdgeCurve tone="dark" pressed={pressed} />
        </div>

        <span
          ref={hamburgerRef}
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-[18px]
            top-1/2
            z-20
            flex
            h-7
            w-8
            -translate-y-1/2
            items-center
            justify-center
            overflow-visible
            will-change-transform
          "
        >
          <span
            className="
              absolute
              right-[52px]
              top-1/2
              whitespace-nowrap
              rounded-full
              bg-[#111111]
              px-3.5
              py-2
              font-sora
              text-[10px]
              font-medium
              tracking-[0.02em]
              text-white
              shadow-[0_8px_28px_rgba(0,0,0,0.14)]
              transition-all
              duration-300
            "
            style={{
              opacity: tooltipVisible ? 1 : 0,
              transform: tooltipVisible
                ? "translate3d(0,-50%,0) scale(1)"
                : "translate3d(8px,-50%,0) scale(0.96)",
              visibility: tooltipVisible ? "visible" : "hidden",
            }}
          >
            Click to open menu
            <span
              className="
                absolute
                -right-[4px]
                top-1/2
                h-2
                w-2
                -translate-y-1/2
                rotate-45
                bg-[#111111]
              "
            />
          </span>

          <span
            className="pointer-events-none absolute left-1/2 top-1/2 block"
            style={{
              width: `${DOT_SIZE}px`,
              height: `${DOT_SIZE}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <GrokBot
              animation={dotAnimation}
              playing
              loop
              size={DOT_SIZE}
              className="block pointer-events-none"
              style={{
                filter: "invert(1)",
              }}
            />
          </span>
        </span>
      </button>
    </>
  );
}
