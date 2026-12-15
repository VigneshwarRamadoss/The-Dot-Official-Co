"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { GrokBot, type AnimationName } from "./mascot/GrokBot";

interface TeamSocial {
  label: "LinkedIn" | "Instagram" | "GitHub";
  href: string;
}

interface TeamMember {
  name: string;
  role: string;
  image: string | null;
  description: string;
  socials?: TeamSocial[];
  detailedBio?: string;
  isDot: boolean;
}

/* =========================================================
   TEAM DATA
   ========================================================= */
const TEAM: TeamMember[] = [
  {
    name: "Chanakiya Kshatriya",
    role: "Founder",
    image: "/photos/ck.jpg",
    description: "I don't just write code. I build things that hold up.",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/chanakiya-kshatriya-476035267",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/chanakiyakshatriya",
      },
      {
        label: "GitHub",
        href: "https://github.com/ChanakiyaKshatriyaArivoli",
      },
    ],
    detailedBio: `I don't just write code. I build things that hold up.

Full-Stack Developer in React and Node.js — with a security mindset most developers don't develop until something breaks in production.

Most developers ship features. I ship decisions — architecture that scales, interfaces that convert, and code that doesn't collapse the moment someone tries to break it.

What you get:
→ Frontend built for speed and clarity — not just aesthetics
→ Backend with security built in from line one
→ A hacker's instinct on every product I touch

The result: Less technical debt. Fewer vulnerabilities. A codebase your future team will thank you for.

That's a rare combination. If you need it — let's talk.`,
    isDot: false,
  },
  {
    name: "Vigneshwar",
    role: "Co-Founder",
    image: "/photos/vicky.jpg",
    description: "If your SaaS is leaking revenue at onboarding — I fix that.",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/vigneshwar-ramadoss-2b39b3267",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/thenameisvigneshwar",
      },
      {
        label: "GitHub",
        href: "https://github.com/VigneshwarRamadoss",
      },
    ],
    detailedBio: `If your SaaS is leaking revenue at onboarding or checkout — I fix that.

I'm a Full-Stack Developer & UI/UX Designer. I don't do general work. I don't build "websites."

I specialize in the two moments that make or break your business — when someone signs up, and when they pay.

Most SaaS founders don't realize they're losing 60-70% of users inside these two flows. Not because the product is bad. Because the experience is broken — bad copy, confusing UI, fragile architecture holding it all together with duct tape.

I come in, find exactly where you're bleeding, and rebuild it.

What you get:
→ One person who designs AND builds — no handoffs, no finger-pointing
→ Conversion-first thinking on every decision, not just pretty screens
→ Clean, scalable code your engineering team can actually inherit

The result: A tighter funnel. More activations. More revenue.

If your onboarding or checkout isn't converting the way it should — that's a fixable problem. Let's fix it.`,
    isDot: false,
  },
  {
    name: "Subash Chandra Bose",
    role: "Co-Founder",
    image: "/photos/subash.jpg",
    description:
      "Most designers make things look good. I make things work — and then make them look good.",
    detailedBio: `Most designers make things look good.
I make things work — and then make them look good.

I'm a Brand Identity & Visual Designer. I don't decorate businesses. I build the visual language that makes people trust you before you say a word.

Most founders underestimate design until a competitor with half their product beats them on perception. A stronger logo. A cleaner layout. A brand that feels like it belongs in the room.

That's not luck. That's craft.

What you get:
→ A brand identity that communicates authority, not effort
→ Visual systems that scale — from business card to billboard
→ Design decisions rooted in strategy, not personal taste

The result: A business that looks like it has already won.

If your brand isn't doing the selling before you open your mouth — that's the problem I solve.`,
    isDot: false,
  },
  {
    name: "DOT",
    role: "Unofficial Team Member",
    image: null,
    description:
      "Resident observer, menu guide and self-appointed morale officer. Usually appears wherever the website needs a little personality.",
    isDot: true,
  },
];

const AUTO_PLAY_DELAY = 5000;

const TEAM_DOT_REACTIONS: Array<{
  thought: string;
  animation: AnimationName;
}> = [
  { thought: "Engineering mode. Built to hold up.", animation: "curious" },
  { thought: "Conversion-first design. No leaks.", animation: "proud" },
  { thought: "Visual systems that speak first.", animation: "thinking" },
  {
    thought:
      "Obviously, the team's most charming member. Impeccable taste. Perfect timing.",
    animation: "excited",
  },
];

export function TeamShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeMember, setActiveMember] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hoveredAvatar, setHoveredAvatar] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);

  const current = TEAM[activeMember];

  /* =======================================================
     DOT REACTION
     Keeps the selected member state inside TeamShowcase.
     NavigationTrigger only reacts to the event.
     ======================================================= */
  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const reaction =
      TEAM_DOT_REACTIONS[activeMember % TEAM_DOT_REACTIONS.length];

    window.dispatchEvent(
      new CustomEvent("dot:team-member-change", {
        detail: {
          index: activeMember,
          name: current.name,
          role: current.role,
          thought: reaction.thought,
          animation: reaction.animation,
          isDot: Boolean(current.isDot),
        },
      })
    );
  }, [activeMember, current.isDot, current.name, current.role, isVisible]);

  /* =======================================================
     NAVIGATION
     ======================================================= */
  const selectMember = useCallback(
    (index: number, navigationDirection?: number) => {
      const total = TEAM.length;
      const normalized = (index + total) % total;

      if (normalized === activeMember) {
        return;
      }

      setBioOpen(false);

      if (navigationDirection !== undefined) {
        setDirection(navigationDirection);
      } else {
        setDirection(normalized > activeMember ? 1 : -1);
      }

      setActiveMember(normalized);
    },
    [activeMember]
  );

  const previous = useCallback(() => {
    selectMember(activeMember - 1, -1);
  }, [activeMember, selectMember]);

  const next = useCallback(() => {
    selectMember(activeMember + 1, 1);
  }, [activeMember, selectMember]);

  /* =======================================================
     SECTION VISIBILITY
     ======================================================= */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(
          entry.isIntersecting && entry.intersectionRatio > 0.45
        );
      },
      {
        threshold: [0, 0.45, 0.7],
      }
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =======================================================
     TAB VISIBILITY
     ======================================================= */
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  /* =======================================================
     AUTOPLAY
     ======================================================= */
  useEffect(() => {
    if (!isVisible || !isTabVisible || isInteracting || bioOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveMember((previousIndex) => (previousIndex + 1) % TEAM.length);
    }, AUTO_PLAY_DELAY);

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeMember, isVisible, isTabVisible, isInteracting, bioOpen]);

  /* =======================================================
     CLOSE BIO ON ESCAPE
     ======================================================= */
  useEffect(() => {
    if (!bioOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBioOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bioOpen]);

  /* =======================================================
     DRAG / SWIPE
     ======================================================= */
  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsInteracting(false);

    if (info.offset.x < -70 || info.velocity.x < -500) {
      next();
      return;
    }

    if (info.offset.x > 70 || info.velocity.x > 500) {
      previous();
    }
  };

  /* =======================================================
     AVATAR DOCK MAGNIFICATION
     ======================================================= */
  const getAvatarScale = (index: number) => {
    if (hoveredAvatar === null) {
      return index === activeMember ? 1.15 : 1;
    }
    const distance = Math.abs(index - hoveredAvatar);
    if (distance === 0) return 1.32;
    if (distance === 1) return 1.13;
    return 0.96;
  };

  const getAvatarY = (index: number) => {
    if (hoveredAvatar === null) {
      return index === activeMember ? -4 : 0;
    }
    const distance = Math.abs(index - hoveredAvatar);
    if (distance === 0) return -11;
    if (distance === 1) return -4;
    return 0;
  };

  return (
    <div
      ref={rootRef}
      className="
        mx-auto
        grid
        h-full
        w-full
        max-w-[1440px]
        grid-rows-[auto_minmax(0,1fr)_auto]
      "
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => {
        setIsInteracting(false);
        setHoveredAvatar(null);
      }}
    >
      {/* =================================================
          HEADER
         ================================================= */}
      <div
        className="
          relative
          z-20
          pt-10
          pb-8
          md:pt-12
          md:pb-10
          lg:pt-14
          lg:pb-8
        "
      >
        <p
          className="
            font-sora
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.32em]
            text-black/40
            md:text-[10px]
          "
        >
          Team
        </p>

        <h2
          className="
            mt-2
            max-w-[560px]
            font-sora
            text-[42px]
            font-bold
            leading-[0.95]
            tracking-[-0.06em]
            text-[#171717]
            sm:text-[48px]
            md:text-[54px]
            xl:text-[58px]
          "
        >
          People behind
          <br />
          The Dot.
        </h2>
      </div>

      {/* =================================================
          MAIN PROFILE STAGE
         ================================================= */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragStart={() => setIsInteracting(true)}
        onDragEnd={handleDragEnd}
        className="
          relative
          grid
          min-h-0
          cursor-grab
          grid-cols-1
          items-center
          gap-10
          active:cursor-grabbing
          lg:grid-cols-12
          lg:gap-14
        "
      >
        {/* LEFT — PORTRAIT */}
        <div
          className="
            relative
            flex
            min-h-0
            items-center
            justify-center
            lg:col-span-6
            lg:justify-end
            lg:pr-6
            xl:pr-10
            2xl:pr-14
          "
        >
          <div
            className="
              relative
              aspect-[4/5]
              w-full
              max-w-[330px]
              overflow-hidden
              rounded-[26px]
              bg-[#ECECE8]
              sm:max-w-[340px]
              lg:max-w-[350px]
              xl:max-w-[360px]
            "
          >
            {/* DOT rests to the left of the portrait for human members. */}
            <span
              data-dot-team-home
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-[-116px]
                top-[58%]
                z-40
                h-px
                w-px
              "
            />

            {/* When DOT itself is selected it moves here and enlarges. */}
            <span
              data-dot-team-center
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                z-40
                h-px
                w-px
                -translate-x-1/2
                -translate-y-1/2
              "
            />

            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={current.name}
                custom={direction}
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 55 : -55,
                  scale: 0.97,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -55 : 55,
                  scale: 0.97,
                }}
                transition={{
                  duration: 0.58,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute inset-0"
              >
                {current.image ? (
                  <Image
                    src={current.image}
                    alt={current.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 90vw, 360px"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#F7F7F3]" />
                )}
              </motion.div>
            </AnimatePresence>

            {/* NUMBER */}
            <div
              className="
                absolute
                left-4
                top-4
                z-20
                rounded-full
                bg-white/82
                px-3
                py-1.5
                font-sora
                text-[8px]
                font-semibold
                tracking-[0.14em]
                text-black/50
                backdrop-blur-md
              "
            >
              {String(activeMember + 1).padStart(2, "0")}
              <span className="mx-1.5 text-black/20">/</span>
              {String(TEAM.length).padStart(2, "0")}
            </div>
          </div>
        </div>

        {/* RIGHT — MEMBER DETAILS */}
        <div
          className="
            flex
            items-center
            lg:col-span-6
            lg:pl-6
            xl:pl-8
          "
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[470px]"
            >
              {/* NAME */}
              <h3
                className="
                  font-sora
                  text-[40px]
                  font-bold
                  leading-[0.92]
                  tracking-[-0.06em]
                  text-[#171717]
                  sm:text-[46px]
                  lg:text-[52px]
                  xl:text-[58px]
                "
              >
                {current.name}
              </h3>

              {/* ROLE */}
              <p
                className="
                  mt-5
                  font-sora
                  text-[14px]
                  font-medium
                  text-black/50
                  md:text-[15px]
                "
              >
                {current.role}
              </p>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-7
                  max-w-[400px]
                  font-sora
                  text-[13px]
                  leading-[1.7]
                  text-black/48
                  md:text-[14px]
                "
              >
                {current.description}
              </p>

              {/* SOCIALS (omitted for Subash and DOT) */}
              {current.socials && current.socials.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {current.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        rounded-full
                        border
                        border-black/10
                        px-3.5
                        py-1.5
                        font-sora
                        text-[11px]
                        font-medium
                        text-[#181818]/75
                        transition-colors
                        duration-200
                        hover:border-black
                        hover:bg-[#181818]
                        hover:text-white
                      "
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              )}

              {/* ARROWS + FULL BIO TRIGGER */}
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous team member"
                  onClick={() => {
                    setIsInteracting(true);
                    previous();
                    window.setTimeout(() => setIsInteracting(false), 600);
                  }}
                  className="
                    grid
                    h-11
                    w-11
                    place-items-center
                    rounded-full
                    border
                    border-black/10
                    text-[#181818]
                    transition-all
                    duration-300
                    hover:bg-[#181818]
                    hover:text-white
                  "
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path
                      d="M15 5L8 12L15 19"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next team member"
                  onClick={() => {
                    setIsInteracting(true);
                    next();
                    window.setTimeout(() => setIsInteracting(false), 600);
                  }}
                  className="
                    grid
                    h-11
                    w-11
                    place-items-center
                    rounded-full
                    border
                    border-black/10
                    text-[#181818]
                    transition-all
                    duration-300
                    hover:bg-[#181818]
                    hover:text-white
                  "
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path
                      d="M9 5L16 12L9 19"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {current.detailedBio && (
                  <button
                    type="button"
                    onClick={() => setBioOpen(true)}
                    className="
                      ml-2
                      rounded-full
                      border
                      border-black/10
                      px-4
                      py-2.5
                      font-sora
                      text-[11px]
                      font-semibold
                      text-[#181818]/75
                      transition-colors
                      duration-200
                      hover:border-black
                      hover:bg-[#181818]
                      hover:text-white
                    "
                  >
                    Read bio
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* =================================================
          AVATAR DOCK
         ================================================= */}
      <div
        className="
          relative
          z-30
          flex
          justify-center
          pt-10
          pb-8
          md:pt-12
          md:pb-9
        "
      >
        <div
          className="
            relative
            flex
            h-[76px]
            items-end
            gap-3
            rounded-[24px]
            border
            border-black/[0.06]
            bg-white/85
            px-5
            pb-3
            shadow-[0_18px_55px_rgba(0,0,0,0.065)]
            backdrop-blur-xl
          "
          onMouseLeave={() => setHoveredAvatar(null)}
        >
          {TEAM.map((member, index) => {
            const active = index === activeMember;

            return (
              <motion.button
                key={member.name}
                type="button"
                aria-label={`Select ${member.name}`}
                onMouseEnter={() => {
                  setHoveredAvatar(index);
                  setIsInteracting(true);
                }}
                onMouseLeave={() => {
                  setIsInteracting(false);
                }}
                onClick={() => {
                  setIsInteracting(true);
                  selectMember(index);
                  window.setTimeout(() => setIsInteracting(false), 600);
                }}
                animate={{
                  scale: getAvatarScale(index),
                  y: getAvatarY(index),
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  mass: 0.7,
                }}
                className={`
                  relative
                  h-11
                  w-11
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border
                  transition-[opacity,border-color]
                  duration-300
                  md:h-12
                  md:w-12
                  ${
                    active
                      ? "border-black opacity-100"
                      : "border-white opacity-55 hover:opacity-100"
                  }
                `}
              >
                {member.isDot ? (
                  <span className="absolute inset-0 grid place-items-center bg-white">
                    <GrokBot
                      animation={active ? "playful" : "idle"}
                      playing
                      loop
                      size="100%"
                      className="pointer-events-none block"
                    />
                  </span>
                ) : (
                  <Image
                    src={member.image!}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* =================================================
          DETAILED BIO MODAL
         ================================================= */}
      <AnimatePresence>
        {bioOpen && current.detailedBio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBioOpen(false)}
            className="
              fixed
              inset-0
              z-[120]
              flex
              items-center
              justify-center
              bg-black/45
              p-4
              backdrop-blur-sm
            "
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${current.name} — Bio`}
              className="
                max-h-[82svh]
                w-full
                max-w-[560px]
                overflow-y-auto
                rounded-[28px]
                border
                border-black/10
                bg-white
                p-7
                text-[#171717]
                shadow-2xl
                md:p-9
              "
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-sora text-[24px] font-bold tracking-tight">
                    {current.name}
                  </h4>
                  <p className="mt-1 font-sora text-[13px] font-medium text-black/50">
                    {current.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBioOpen(false)}
                  aria-label="Close bio"
                  className="
                    grid
                    h-9
                    w-9
                    shrink-0
                    place-items-center
                    rounded-full
                    border
                    border-black/10
                    font-sora
                    text-[18px]
                    text-black/70
                    transition-colors
                    hover:bg-[#181818]
                    hover:text-white
                  "
                >
                  ×
                </button>
              </div>

              <div className="mt-6 space-y-3 font-sora text-[14px] leading-[1.7] text-black/70 whitespace-pre-line">
                {current.detailedBio}
              </div>

              {current.socials && current.socials.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-black/[0.08] pt-5">
                  {current.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        rounded-full
                        border
                        border-black/10
                        px-3.5
                        py-1.5
                        font-sora
                        text-[11px]
                        font-medium
                        text-[#181818]/80
                        transition-colors
                        hover:border-black
                        hover:bg-[#181818]
                        hover:text-white
                      "
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
