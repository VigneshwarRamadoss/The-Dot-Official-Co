"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";

interface TeamSocial {
  label: "LinkedIn" | "Instagram" | "GitHub";
  href: string;
}

interface TeamMember {
  name: string;
  role: "Founder" | "Co-Founder";
  image: string;
  description: string;
  socials?: TeamSocial[];
  detailedBio: string;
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
  },
];

const AUTO_PLAY_DELAY = 5000;

interface ParsedBio {
  intro: string;
  blocks: Array<
    | { type: "paragraph"; text: string }
    | { type: "bullets"; heading?: string; items: string[] }
  >;
}

function parseMemberBio(member: TeamMember): ParsedBio {
  if (!member.detailedBio) {
    return {
      intro: member.description,
      blocks: [],
    };
  }

  const rawBlocks = member.detailedBio
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  if (rawBlocks.length === 0) {
    return {
      intro: member.description,
      blocks: [],
    };
  }

  const [firstBlock, ...restBlocks] = rawBlocks;

  const blocks = restBlocks.map((block) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    const hasBullets = lines.some((line) => line.startsWith("→"));

    if (!hasBullets) {
      return {
        type: "paragraph" as const,
        text: block,
      };
    }

    const firstBulletIndex = lines.findIndex((line) => line.startsWith("→"));
    const headingLines = lines.slice(0, firstBulletIndex);
    const itemLines = lines.slice(firstBulletIndex);

    return {
      type: "bullets" as const,
      heading: headingLines.length > 0 ? headingLines.join(" ") : undefined,
      items: itemLines,
    };
  });

  return {
    intro: firstBlock,
    blocks,
  };
}

export function TeamShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeMember, setActiveMember] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hoveredAvatar, setHoveredAvatar] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);

  const current = TEAM[activeMember];
  const parsedBio = parseMemberBio(current);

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
    if (!isVisible || !isTabVisible || isInteracting) {
      return;
    }

    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveMember((previousIndex) => (previousIndex + 1) % TEAM.length);
    }, AUTO_PLAY_DELAY);

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeMember, isVisible, isTabVisible, isInteracting]);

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
        w-full
        max-w-[1440px]
        grid-rows-[auto_auto_auto]
        lg:h-full
        lg:grid-rows-[auto_minmax(0,1fr)_auto]
      "
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => {
        setIsInteracting(false);
        setHoveredAvatar(null);
      }}
    >
      {/* =================================================
          HEADER (CENTERED CLEAR OF BRAND & RIGHT NAV)
         ================================================= */}
      <div
        className="
          relative
          z-20
          mx-auto
          flex
          w-full
          max-w-[960px]
          flex-col
          items-center
          px-3
          pt-[66px]
          pb-5
          text-center
          sm:px-8
          sm:pt-[70px]
          sm:pb-6
          md:px-24
          md:pt-[52px]
          md:pb-7
          lg:pb-8
        "
      >
        <h2
          className="
            max-w-[960px]
            font-sora
            text-[clamp(26px,7vw,34px)]
            font-bold
            leading-[1.04]
            tracking-[-0.05em]
            text-[#171717]
            md:text-[clamp(30px,4vw,54px)]
            md:leading-[1.02]
          "
        >
          People behind{" "}
          <span className="font-editorial font-normal italic tracking-[-0.03em]">
            The Dot.
          </span>
        </h2>
      </div>

      {/* =================================================
          MAIN PROFILE STAGE (SIDE-BY-SIDE EDITORIAL)
         ================================================= */}
      <div
        className="
          relative
          mx-auto
          grid
          w-full
          max-w-[1060px]
          grid-cols-1
          items-start
          gap-6
          px-1
          sm:px-4
          md:px-6
          md:pr-24
          lg:h-full
          lg:min-h-0
          lg:grid-cols-[auto_minmax(0,1fr)]
          lg:items-center
          lg:gap-9
          lg:px-8
          lg:pr-20
          xl:max-w-[1120px]
          xl:gap-12
          xl:pr-12
        "
      >
        {/* LEFT — PORTRAIT */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragStart={() => setIsInteracting(true)}
          onDragEnd={handleDragEnd}
          className="
            relative
            flex
            cursor-grab
            items-center
            justify-center
            active:cursor-grabbing
            lg:justify-start
          "
        >
          <div
            className="
              relative
              aspect-[4/5]
              w-full
              max-w-[290px]
              overflow-hidden
              rounded-[26px]
              bg-[#ECECE8]
              sm:max-w-[320px]
              lg:h-[min(430px,54svh)]
              lg:w-auto
              lg:max-w-none
              xl:h-[min(450px,56svh)]
            "
          >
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
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 320px, 360px"
                />

                {/* DESIGNATION OVERLAY */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-x-3.5
                    bottom-3.5
                    z-20
                    flex
                    items-center
                    justify-center
                    rounded-[14px]
                    border
                    border-white/25
                    bg-[rgba(18,18,18,0.54)]
                    px-4
                    py-2
                    text-center
                    shadow-[0_8px_24px_rgba(0,0,0,0.2)]
                    backdrop-blur-xl
                    sm:inset-x-4
                    sm:bottom-4
                  "
                >
                  <span
                    className="
                      font-sora
                      text-[12px]
                      font-medium
                      tracking-[0.03em]
                      text-white
                      sm:text-[13px]
                    "
                  >
                    {current.role}
                  </span>
                </div>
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
        </motion.div>

        {/* RIGHT — MEMBER DETAILS & INLINE BIOGRAPHY */}
        <div
          className="
            w-full
            min-w-0
            lg:max-h-full
            lg:overflow-y-auto
            lg:overscroll-contain
            lg:py-1
            lg:pr-2
          "
          onWheelCapture={() => setIsInteracting(true)}
          onTouchStart={() => setIsInteracting(true)}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-[600px] lg:mx-0"
            >
              {/* FULL NAME */}
              <h3
                className="
                  font-sora
                  text-[28px]
                  font-bold
                  leading-[1.06]
                  tracking-[-0.045em]
                  text-[#171717]
                  sm:text-[32px]
                  lg:text-[34px]
                  xl:text-[38px]
                "
              >
                {current.name}
              </h3>

              {/* INTRODUCTORY STATEMENT */}
              <p
                className="
                  mt-3
                  whitespace-pre-line
                  font-sora
                  text-[13.5px]
                  font-medium
                  leading-[1.55]
                  text-[#171717]/82
                  md:text-[14.5px]
                "
              >
                {parsedBio.intro}
              </p>

              {/* COMPLETE BIOGRAPHY — PARAGRAPHS & BULLET POINTS */}
              {parsedBio.blocks.length > 0 && (
                <div className="mt-3.5 space-y-2.5 font-sora text-[12.5px] leading-[1.6] text-black/62 md:text-[13.5px]">
                  {parsedBio.blocks.map((block, blockIndex) =>
                    block.type === "paragraph" ? (
                      <p key={blockIndex} className="whitespace-pre-line">
                        {block.text}
                      </p>
                    ) : (
                      <div key={blockIndex} className="space-y-1">
                        {block.heading && (
                          <p className="font-medium text-[#171717]/75">
                            {block.heading}
                          </p>
                        )}
                        <ul className="space-y-1">
                          {block.items.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* SOCIALS (omitted for Subash and DOT) */}
              {current.socials && current.socials.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 pt-0.5">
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
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* =================================================
          BOTTOM NAVIGATION BAR (ARROWS + AVATAR DOCK)
         ================================================= */}
      <div
        className="
          relative
          z-30
          flex
          items-center
          justify-center
          gap-2
          pt-7
          pb-7
          min-[360px]:gap-2.5
          sm:gap-4
          lg:pt-4
          lg:pb-6
        "
      >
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
            h-9
            w-9
            shrink-0
            place-items-center
            rounded-full
            border
            border-black/10
            bg-white/85
            text-[#181818]
            backdrop-blur-xl
            transition-all
            duration-300
            hover:border-black
            hover:bg-[#181818]
            hover:text-white
            min-[360px]:h-10
            min-[360px]:w-10
            sm:h-11
            sm:w-11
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

        <div
          className="
            relative
            flex
            h-[58px]
            items-end
            gap-2
            rounded-[22px]
            border
            border-black/[0.06]
            bg-white/85
            px-3
            pb-2
            shadow-[0_18px_55px_rgba(0,0,0,0.065)]
            backdrop-blur-xl
            min-[360px]:h-[64px]
            min-[360px]:gap-2.5
            min-[360px]:rounded-[24px]
            min-[360px]:px-4
            min-[360px]:pb-2.5
            sm:h-[70px]
            sm:gap-3
            sm:px-5
            sm:pb-3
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
                  h-9
                  w-9
                  shrink-0
                  overflow-hidden
                  rounded-full
                  border
                  transition-[opacity,border-color]
                  duration-300
                  min-[360px]:h-10
                  min-[360px]:w-10
                  sm:h-11
                  sm:w-11
                  md:h-12
                  md:w-12
                  ${
                    active
                      ? "border-black opacity-100"
                      : "border-white opacity-55 hover:opacity-100"
                  }
                `}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </motion.button>
            );
          })}
        </div>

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
            h-9
            w-9
            shrink-0
            place-items-center
            rounded-full
            border
            border-black/10
            bg-white/85
            text-[#181818]
            backdrop-blur-xl
            transition-all
            duration-300
            hover:border-black
            hover:bg-[#181818]
            hover:text-white
            min-[360px]:h-10
            min-[360px]:w-10
            sm:h-11
            sm:w-11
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
      </div>
    </div>
  );
}
