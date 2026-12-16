"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import {
  isPreloaderSkipped,
  markSkipPreloader,
} from "@/lib/transition-state";
import { Preloader } from "./Preloader";
import { HomeScene } from "./HomeScene";
import { Services } from "./Services";
import { SelectedWork } from "./SelectedWork";
import { Team } from "./Team";

type SceneId =
  | "hero"
  | "services"
  | "work"
  | "team";

export function SectionManager() {
  /*
   * ======================================================
   * PRELOADER
   * ======================================================
   */

  const [
    preloaderComplete,
    setPreloaderComplete,
  ] = useState(() => isPreloaderSkipped());

  /*
   * ======================================================
   * HERO → MENU HANDOFF
   * ======================================================
   */

  const [
    heroMenuReady,
    setHeroMenuReady,
  ] = useState(() => isPreloaderSkipped());

  /*
   * ======================================================
   * SCENE STATE
   * ======================================================
   */

  const [
    activeSection,
    setActiveSection,
  ] =
    useState<SceneId>("hero");

  const activeSectionRef = useRef<SceneId>("hero");

  const sceneRefs =
    useRef<
      Record<
        SceneId,
        HTMLDivElement | null
      >
    >({
      hero: null,
      services: null,
      work: null,
      team: null,
    });

  useEffect(() => {
    activeSectionRef.current = activeSection;
    window.dispatchEvent(
      new CustomEvent("dot:section-change", {
        detail: { section: activeSection },
      })
    );
  }, [activeSection]);

  /*
   * ======================================================
   * CALLBACKS
   * ======================================================
   */

  const handlePreloaderComplete =
    useCallback(() => {
      markSkipPreloader();
      setPreloaderComplete(
        true
      );
    }, []);

  const handleHeroMenuReady =
    useCallback(() => {
      setHeroMenuReady(
        true
      );
    }, []);

  /*
   * ======================================================
   * INITIAL URL
   * ======================================================
   */

  useEffect(() => {
    if (
      typeof window ===
      "undefined"
    ) {
      return;
    }

    const hash =
      window.location.hash.replace(
        "#",
        ""
      );

    const valid: SceneId[] = [
      "hero",
      "services",
      "work",
      "team",
    ];

    if (
      valid.includes(
        hash as SceneId
      )
    ) {
      if (hash !== "hero") {
        markSkipPreloader();
        setPreloaderComplete(true);
        setHeroMenuReady(true);
      }
      setActiveSection(
        hash as SceneId
      );
    }

    if (
      hash === "contact"
    ) {
      window.location.replace(
        "/contact"
      );
    }
  }, []);

  /*
   * ======================================================
   * SCENE NAVIGATION
   * ======================================================
   */

  const navigateToSection = useCallback((
    target: string
  ) => {
    if (
      ![
        "hero",
        "services",
        "work",
        "team",
      ].includes(target)
    ) {
      return;
    }

    const targetId =
      target as SceneId;

    const previousSection = activeSectionRef.current;

    if (
      targetId ===
      previousSection
    ) {
      return;
    }

    const current =
      sceneRefs.current[
        previousSection
      ];

    const destination =
      sceneRefs.current[
        targetId
      ];

    if (
      !current ||
      !destination
    ) {
      return;
    }

    destination.scrollTop = 0;

    const reduced =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    const nextUrl =
      targetId === "hero"
        ? "/"
        : `/#${targetId}`;

    window.history.pushState(
      null,
      "",
      nextUrl
    );

    if (reduced) {
      gsap.set(
        current,
        {
          display:
            "none",
        }
      );

      setActiveSection(
        targetId
      );

      gsap.set(
        destination,
        {
          display:
            "block",

          opacity: 1,

          y: 0,

          scale: 1,
        }
      );

      destination.scrollTop = 0;

      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return;
    }

    const timeline =
      gsap.timeline();

    timeline.to(
      current,
      {
        opacity: 0,

        y: -20,

        scale: 0.99,

        duration: 0.3,

        ease:
          "power2.inOut",
      }
    );

    timeline.call(() => {
      gsap.set(
        current,
        {
          display:
            "none",
        }
      );

      setActiveSection(
        targetId
      );

      gsap.set(
        destination,
        {
          display:
            "block",

          opacity: 0,

          y: 28,

          scale: 0.99,
        }
      );

      destination.scrollTop = 0;
    });

    timeline.to(
      destination,
      {
        opacity: 1,

        y: 0,

        scale: 1,

        duration: 0.45,

        ease:
          "power3.out",

        onComplete: () => {
          ScrollTrigger.refresh();
        },
      }
    );
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (["hero", "services", "work", "team"].includes(hash)) {
        markSkipPreloader();
        setPreloaderComplete(true);
        setHeroMenuReady(true);
        navigateToSection(hash);
      } else if (!hash) {
        navigateToSection("hero");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [navigateToSection]);

  useEffect(() => {
    const handleNavigateEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id) {
        navigateToSection(detail.id);
      }
    };

    window.addEventListener("dot:navigate-section", handleNavigateEvent);

    return () => {
      window.removeEventListener("dot:navigate-section", handleNavigateEvent);
    };
  }, [navigateToSection]);

  /*
   * ======================================================
   * HERO READINESS & NAV HANDOFF
   * ======================================================
   */

  const heroReady =
    preloaderComplete &&
    activeSection === "hero";

  const navigationReady =
    preloaderComplete &&
    (
      activeSection !== "hero" ||
      heroMenuReady
    );

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("dot:home-nav-ready", {
        detail: { ready: navigationReady },
      })
    );
  }, [navigationReady]);

  /*
   * ======================================================
   * SCENES
   * ======================================================
   */

  const scenes: {
    id: SceneId;

    node: ReactNode;

    theme:
      | "light"
      | "dark";
  }[] = [
    {
      id: "hero",

      node: (
        <HomeScene
          heroReady={
            heroReady
          }

          onHeroMenuReady={
            handleHeroMenuReady
          }
        />
      ),

      theme: "light",
    },

    {
      id: "services",

      node:
        <Services />,

      theme: "light",
    },

    {
      id: "work",

      node:
        <SelectedWork />,

      theme: "light",
    },

    {
      id: "team",

      node:
        <Team />,

      theme: "light",
    },
  ];

  return (
    <div
      className="
        relative

        h-[100svh]
        w-full

        overflow-hidden

        bg-white
        text-brand
      "
    >
      {/* =================================================
          PRELOADER
         ================================================= */}

      {!preloaderComplete && (
        <Preloader
          onComplete={
            handlePreloaderComplete
          }
        />
      )}

      {/* =================================================
          SCENES
         ================================================= */}

      {scenes.map(
        (scene) => {
          const active =
            activeSection ===
            scene.id;

          return (
            <div
              key={
                scene.id
              }

              ref={(
                element
              ) => {
                sceneRefs.current[
                  scene.id
                ] =
                  element;
              }}

              data-scene-scroll

              data-active={
                active
                  ? "true"
                  : "false"
              }

              data-cursor-theme={
                scene.theme
              }

              style={{
                display:
                  active
                    ? "block"
                    : "none",

                overflowY:
                  preloaderComplete
                    ? "auto"
                    : "hidden",

                pointerEvents:
                  preloaderComplete
                    ? "auto"
                    : "none",
              }}

              className="
                absolute
                inset-0

                h-[100svh]
                w-full

                overflow-x-hidden

                bg-white
                text-brand
              "
            >
              {
                scene.node
              }
            </div>
          );
        }
      )}
    </div>
  );
}
