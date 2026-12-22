"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { Button } from "./Button";
import ClayRobot from "./ClayRobot";

const ROLE_OPTIONS = [
  "Individual",
  "Content Creator",
  "Freelancer",
  "Startup",
  "Business / Company",
  "Other",
] as const;

const SERVICE_OPTIONS = [
  "Website Design & Development",
  "E-commerce Website Development",
  "Mobile App Development",
  "Custom Software Development",
  "SaaS Development",
  "Search Engine Optimization (SEO)",
  "Social Media Management",
  "Content Creation & Reels",
  "Photography & Videography",
  "Digital Marketing",
  "Branding & Creative Design",
  "Other",
] as const;

type Step = 1 | 2 | 3;

interface FormValues {
  service: string;
  otherService: string;
  projectDetails: string;
  clientType: string;
  company: string;
  fullName: string;
  email: string;
  phone: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  service: "",
  otherService: "",
  projectDetails: "",
  clientType: "",
  company: "",
  fullName: "",
  email: "",
  phone: "",
};

const EASE_OUT = [0.215, 0.61, 0.355, 1] as const;
const TRANSITION_DURATION = 0.2;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBaseClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 font-sora text-[16px] md:text-[15px] text-white placeholder:text-white/45 transition-colors duration-200 focus:border-white/50 focus:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

interface DropdownLayout {
  placement: "bottom" | "top";
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
}

interface ServiceDropdownProps {
  value: string;
  options: readonly string[];
  labelledBy: string;
  invalid?: boolean;
  describedBy?: string;
  reduceMotion: boolean;
  onChange: (nextValue: string) => void;
}

function ServiceDropdown({
  value,
  options,
  labelledBy,
  invalid,
  describedBy,
  reduceMotion,
  onChange,
}: ServiceDropdownProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [layout, setLayout] = useState<DropdownLayout | null>(null);

  const selectedIndex = options.indexOf(value);

  const computePosition = useCallback((): DropdownLayout | null => {
    const trigger = triggerRef.current;
    if (!trigger) return null;

    const rect = trigger.getBoundingClientRect();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const edgeSafeRight = vw >= 900 ? vw - 132 : vw >= 768 ? vw - 86 : vw - 16;
    const width = Math.max(180, Math.min(rect.width, edgeSafeRight - rect.left));
    const spaceBelow = Math.max(0, vh - rect.bottom - 16);
    const spaceAbove = Math.max(0, rect.top - 84);
    const desiredHeight = 272;

    if (spaceBelow < 210 && spaceAbove > spaceBelow) {
      return {
        placement: "top",
        left: rect.left,
        width,
        bottom: vh - rect.top + 8,
        maxHeight: Math.max(140, Math.min(desiredHeight, spaceAbove)),
      };
    }

    return {
      placement: "bottom",
      left: rect.left,
      width,
      top: rect.bottom + 8,
      maxHeight: Math.max(140, Math.min(desiredHeight, spaceBelow)),
    };
  }, []);

  const openMenu = useCallback(
    (startIdx?: number) => {
      const nextLayout = computePosition();
      if (!nextLayout) return;
      setLayout(nextLayout);
      setHighlightedIndex(
        typeof startIdx === "number"
          ? startIdx
          : selectedIndex >= 0
          ? selectedIndex
          : 0
      );
      setOpen(true);
    },
    [computePosition, selectedIndex]
  );

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  const selectOption = useCallback(
    (option: string) => {
      onChange(option);
      closeMenu(true);
    },
    [closeMenu, onChange]
  );

  useEffect(() => {
    if (!open) return;

    const handleReposition = () => {
      const nextLayout = computePosition();
      if (nextLayout) {
        setLayout(nextLayout);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        triggerRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      closeMenu(false);
    };

    const handleGlobalKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      } else if (event.key === "Tab") {
        closeMenu(false);
      }
    };

    window.addEventListener("resize", handleReposition, { passive: true });
    window.addEventListener("scroll", handleReposition, {
      passive: true,
      capture: true,
    });
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleGlobalKey);

    return () => {
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, { capture: true });
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleGlobalKey);
    };
  }, [closeMenu, computePosition, open]);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      const activeEl = optionRefs.current[highlightedIndex];
      activeEl?.scrollIntoView({ block: "nearest" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [highlightedIndex, open]);

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length
        );
      }
      return;
    }

    if (event.key === "Home" && open) {
      event.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (event.key === "End" && open) {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
      return;
    }

    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      const chosen = options[highlightedIndex];
      if (chosen) {
        selectOption(chosen);
      }
    } else if (event.key === " ") {
      event.preventDefault();
      openMenu();
    }
  };

  const activeDescendantId = open
    ? `${listboxId}-opt-${highlightedIndex}`
    : undefined;

  return (
    <>
      <input type="hidden" name="service" value={value} />

      <button
        ref={triggerRef}
        id="contact-service"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={activeDescendantId}
        aria-labelledby={labelledBy}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => {
          if (open) {
            closeMenu(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`${inputBaseClass} flex cursor-pointer items-center justify-between gap-3 text-left`}
      >
        <span className={value ? "truncate text-white" : "truncate text-white/50"}>
          {value || "Select a service"}
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={[
            "h-4 w-4 shrink-0 text-white/70 transition-transform duration-200 motion-reduce:transition-none",
            open ? "rotate-180" : "",
          ].join(" ")}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && layout && (
              <motion.div
                ref={panelRef}
                initial={
                  reduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: layout.placement === "top" ? 6 : -6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: layout.placement === "top" ? 6 : -6 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.2, ease: EASE_OUT }
                }
                style={{
                  position: "fixed",
                  left: `${layout.left}px`,
                  width: `${layout.width}px`,
                  top: layout.top !== undefined ? `${layout.top}px` : undefined,
                  bottom:
                    layout.bottom !== undefined ? `${layout.bottom}px` : undefined,
                  maxHeight: `${layout.maxHeight}px`,
                  zIndex: 80,
                }}
                className="contact-glass-dropdown overflow-y-auto p-1.5"
              >
                <ul
                  id={listboxId}
                  role="listbox"
                  aria-labelledby={labelledBy}
                  tabIndex={-1}
                  className="flex flex-col gap-0.5"
                >
                  {options.map((option, idx) => {
                    const isSelected = option === value;
                    const isHighlighted = idx === highlightedIndex;
                    return (
                      <li key={option} role="none">
                        <button
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`${listboxId}-opt-${idx}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          tabIndex={-1}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => selectOption(option)}
                          className={[
                            "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left font-sora text-[14px] transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white",
                            isSelected
                              ? "bg-white/[0.16] font-medium text-white"
                              : isHighlighted
                              ? "bg-white/[0.10] text-white"
                              : "bg-transparent text-white/88 hover:bg-white/[0.10] hover:text-white",
                          ].join(" ")}
                        >
                          <span className="whitespace-normal break-words leading-snug">{option}</span>
                          {isSelected && (
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4 w-4 shrink-0 text-white"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

/**
 * Contact Section — Fits inside a single desktop viewport (100svh) with centered
 * Sora Bold + Instrument Serif Italic display typography, frosted dark glass
 * 3-step wizard, interactive ClayRobot WebGL backdrop, and portal-mounted
 * frosted-glass service dropdown.
 */
export function ContactEnquiryForm() {
  const reduceMotion = useSafeReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});

  const innerContentRef = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = innerContentRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const syncHeight = () => {
      setCardHeight(el.offsetHeight);
    };
    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const robotPlacement = useMemo(
    () => (isDesktop ? { x: 22, y: 0 } : { x: 0, y: 0 }),
    [isDesktop]
  );

  const isOtherService = values.service === "Other";

  const updateField = <K extends keyof FormValues>(
    key: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep = (targetStep: Step): FormErrors => {
    const nextErrors: FormErrors = {};
    if (targetStep === 1) {
      if (!values.service) {
        nextErrors.service = "Please select a service you're interested in.";
      }
      if (values.service === "Other" && !values.otherService.trim()) {
        nextErrors.otherService =
          "Please describe the service or requirement you have in mind.";
      }
      if (!values.projectDetails.trim()) {
        nextErrors.projectDetails =
          "Please briefly describe your idea, requirements or challenges.";
      }
    } else if (targetStep === 2) {
      if (!values.clientType) {
        nextErrors.clientType =
          "Please select the option that best describes you.";
      }
    } else if (targetStep === 3) {
      if (!values.fullName.trim()) {
        nextErrors.fullName = "Please enter your full name.";
      }
      if (!EMAIL_RE.test(values.email.trim())) {
        nextErrors.email = "Please enter a valid email address.";
      }
      if (!values.phone.trim()) {
        nextErrors.phone = "Please enter your contact number.";
      }
    }
    return nextErrors;
  };

  const advanceCurrentStep = () => {
    if (submitted) return;

    const validationErrors = validateStep(step);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    if (step < 3) {
      setStep((prev) => (prev + 1) as Step);
      return;
    }

    setSubmitted(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    advanceCurrentStep();
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1) as Step);
  };

  const liveAnnouncement = submitted
    ? "Submission successful. Enquiry Submitted Successfully!"
    : `Step ${step} of 3`;

  const fadeProps = reduceMotion
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: TRANSITION_DURATION / 2, ease: EASE_OUT },
      };

  const activeSegments = submitted ? 3 : step;

  return (
    <section
      aria-label="Contact The Dot"
      data-header-theme="dark"
      className="relative isolate flex min-h-svh w-full flex-1 flex-col justify-start overflow-x-clip bg-black pb-8 pt-[68px] text-white sm:justify-center sm:pt-[74px] min-[900px]:h-svh min-[900px]:min-h-0 min-[900px]:pb-5 min-[900px]:pt-[74px] [@media(max-height:660px)]:h-auto [@media(max-height:660px)]:min-h-svh"
    >
      {/* Full-bleed interactive ClayRobot background */}
      <div className="absolute inset-0 z-0 opacity-60 md:opacity-100">
        <ClayRobot
          placement={robotPlacement}
          response={{
            track: "page",
            headTurn: 7,
            eyeTravel: 6,
            followSpeed: 6,
            hop: 6,
          }}
          style={{ width: "100%", height: "100%", aspectRatio: "auto" }}
        />
      </div>

      {/* Soft dark gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: [
            "linear-gradient(90deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.56) 44%, rgba(0, 0, 0, 0.22) 76%, rgba(0, 0, 0, 0.42) 100%)",
            "linear-gradient(180deg, rgba(0, 0, 0, 0.48) 0%, rgba(0, 0, 0, 0.14) 36%, rgba(0, 0, 0, 0.28) 72%, rgba(0, 0, 0, 0.65) 100%)",
          ].join(", "),
        }}
      />

      {/* Centered heading + card aligned safely clear of THE DOT & right curved nav */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-col px-4 sm:px-6 md:pl-8 md:pr-24 min-[900px]:px-28">
        <div className="pointer-events-auto flex w-full flex-col items-center gap-4 min-[900px]:gap-5">
          <header className="mx-auto flex w-full max-w-[1000px] flex-col items-center text-center">
            <h1 className="max-w-[1000px] font-sora text-[clamp(26px,7vw,36px)] font-bold leading-[1.04] tracking-[-0.05em] text-white md:text-[clamp(30px,3.9vw,58px)] md:leading-[1.03]">
              Let&apos;s Build Something{" "}
              <span className="font-editorial font-normal italic tracking-[-0.03em]">
                Together.
              </span>
            </h1>
            <p className="mt-2.5 max-w-[680px] font-sora text-[13.5px] leading-[1.52] text-white/80 sm:text-[14.5px] min-[900px]:text-[16px] min-[900px]:leading-[1.58]">
              Have an idea, a challenge or something you want to bring to life?
              Tell us what you&apos;re looking for. Whether you&apos;re a
              business, a brand or an individual creator, we&apos;re here to
              make it happen.
            </p>
          </header>

          {/* Frosted dark glass enquiry card (left-positioned on desktop to keep ClayRobot visible) */}
          <div className="flex w-full justify-center min-[900px]:justify-start">
            <div
              className="w-full max-w-[540px] overflow-hidden"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                backdropFilter: "blur(24px) saturate(120%)",
                WebkitBackdropFilter: "blur(24px) saturate(120%)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "28px",
              }}
            >
              <motion.div
                animate={{ height: cardHeight }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: TRANSITION_DURATION, ease: EASE_OUT }
                }
                className="overflow-hidden"
              >
                <div
                  ref={innerContentRef}
                  className="p-5 sm:p-6 min-[900px]:px-8 min-[900px]:py-6"
                >
                  <div className="sr-only" aria-live="polite" aria-atomic="true">
                    {liveAnnouncement}
                  </div>

                  {!submitted && (
                    <div className="mb-4 flex flex-col gap-1.5">
                      <div
                        className="grid grid-cols-3 gap-2"
                        role="progressbar"
                        aria-valuemin={1}
                        aria-valuemax={3}
                        aria-valuenow={step}
                        aria-label={`Step ${step} of 3`}
                      >
                        {[1, 2, 3].map((segment) => (
                          <span
                            key={segment}
                            className={`h-1 rounded-full transition-colors duration-200 ${
                              segment <= activeSegments
                                ? "bg-white"
                                : "bg-white/20"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-sora text-[11px] font-medium uppercase tracking-[0.08em] text-white/75">
                          Step {step} of 3
                        </p>
                        <p className="font-sora text-[12px] text-white/60">
                          Tell Us About Your Project.
                        </p>
                      </div>
                    </div>
                  )}

                  <AnimatePresence mode="wait" initial={false}>
                    {submitted ? (
                      <motion.div
                        key="success"
                        {...fadeProps}
                        className="flex flex-col items-start gap-3.5 text-left"
                      >
                        <p className="font-sora text-[12px] font-medium uppercase tracking-[0.08em] text-white/75">
                          Submission successful
                        </p>
                        <h2 className="font-sora text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[32px]">
                          Enquiry Submitted{" "}
                          <span className="font-editorial font-normal italic tracking-[-0.02em]">
                            Successfully!
                          </span>
                        </h2>
                        <p className="font-sora text-[14px] leading-[1.55] text-white/85">
                          Thank you for reaching out to The Dot. Your enquiry has
                          been received successfully.
                        </p>
                        <p className="font-sora text-[14px] leading-[1.55] text-[#A0A0A0]">
                          Our team will review your requirements and get back to
                          you shortly.
                        </p>
                        <div className="pt-1.5">
                          <Button
                            href="/"
                            variant="darkContext"
                            showArrow={false}
                            className="h-[46px] px-[26px] py-0 text-[14px] font-medium"
                          >
                            Back to Home
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key={`step-${step}`}
                        {...fadeProps}
                        noValidate
                        onSubmit={handleSubmit}
                        onKeyDown={(e) => {
                          if (
                            e.key === "Enter" &&
                            !e.shiftKey &&
                            e.target instanceof HTMLElement &&
                            e.target.getAttribute("role") === "radio"
                          ) {
                            e.preventDefault();
                            advanceCurrentStep();
                          }
                        }}
                        className="flex flex-col gap-3.5 text-left"
                      >
                        {step === 1 && (
                          <>
                            <div className="flex flex-col gap-1.5 rounded-2xl border border-white/15 bg-white/[0.04] p-3.5">
                              <span
                                id="contact-service-label"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Select the services you&apos;re interested in{" "}
                                <span className="text-white/60">*</span>
                              </span>
                              <ServiceDropdown
                                value={values.service}
                                options={SERVICE_OPTIONS}
                                labelledBy="contact-service-label"
                                invalid={Boolean(errors.service)}
                                describedBy={
                                  errors.service
                                    ? "contact-service-error"
                                    : undefined
                                }
                                reduceMotion={reduceMotion}
                                onChange={(next) => updateField("service", next)}
                              />
                              {errors.service && (
                                <p
                                  id="contact-service-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.service}
                                </p>
                              )}
                            </div>

                            {isOtherService && (
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="contact-other-service"
                                  className="font-sora text-[13.5px] font-medium text-white"
                                >
                                  Tell us what you&apos;re looking for{" "}
                                  <span className="text-white/60">*</span>
                                </label>
                                <input
                                  id="contact-other-service"
                                  name="otherService"
                                  type="text"
                                  required
                                  value={values.otherService}
                                  onChange={(e) =>
                                    updateField("otherService", e.target.value)
                                  }
                                  placeholder="Describe the service or requirement you have in mind..."
                                  aria-invalid={Boolean(errors.otherService)}
                                  aria-describedby={
                                    errors.otherService
                                      ? "contact-other-service-error"
                                      : undefined
                                  }
                                  className={inputBaseClass}
                                />
                                {errors.otherService && (
                                  <p
                                    id="contact-other-service-error"
                                    role="alert"
                                    className="font-sora text-[12.5px] text-[#ff8a80]"
                                  >
                                    {errors.otherService}
                                  </p>
                                )}
                              </div>
                            )}

                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="contact-details"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Project Details{" "}
                                <span className="text-white/60">*</span>
                              </label>
                              <textarea
                                id="contact-details"
                                name="projectDetails"
                                rows={2}
                                required
                                value={values.projectDetails}
                                onChange={(e) =>
                                  updateField("projectDetails", e.target.value)
                                }
                                placeholder="Briefly describe your idea, requirements or the challenges you're facing..."
                                aria-invalid={Boolean(errors.projectDetails)}
                                aria-describedby={
                                  errors.projectDetails
                                    ? "contact-details-error"
                                    : undefined
                                }
                                className={`${inputBaseClass} resize-none`}
                              />
                              {errors.projectDetails && (
                                <p
                                  id="contact-details-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.projectDetails}
                                </p>
                              )}
                            </div>
                          </>
                        )}

                        {step === 2 && (
                          <>
                            <fieldset className="flex flex-col gap-2.5">
                              <legend className="mb-1 font-sora text-[13.5px] font-medium text-white">
                                I am a...{" "}
                                <span className="text-white/60">*</span>
                              </legend>
                              <div
                                role="radiogroup"
                                aria-label="I am a..."
                                aria-invalid={Boolean(errors.clientType)}
                                aria-describedby={
                                  errors.clientType
                                    ? "contact-role-error"
                                    : undefined
                                }
                                className="flex flex-wrap gap-2"
                              >
                                {ROLE_OPTIONS.map((role) => {
                                  const selected = values.clientType === role;
                                  return (
                                    <button
                                      key={role}
                                      type="button"
                                      role="radio"
                                      aria-checked={selected}
                                      onClick={() =>
                                        updateField("clientType", role)
                                      }
                                      className={`inline-flex min-h-[38px] cursor-pointer items-center rounded-full border px-3.5 py-1.5 font-sora text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                                        selected
                                          ? "border-white bg-white text-black"
                                          : "border-white/25 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/[0.1]"
                                      }`}
                                    >
                                      {role}
                                    </button>
                                  );
                                })}
                              </div>
                              {errors.clientType && (
                                <p
                                  id="contact-role-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.clientType}
                                </p>
                              )}
                            </fieldset>

                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="contact-company"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Company or Brand Name
                              </label>
                              <input
                                id="contact-company"
                                name="company"
                                type="text"
                                autoComplete="organization"
                                value={values.company}
                                onChange={(e) =>
                                  updateField("company", e.target.value)
                                }
                                placeholder="Enter your company or brand name"
                                className={inputBaseClass}
                              />
                            </div>
                          </>
                        )}

                        {step === 3 && (
                          <div className="flex flex-col gap-3">
                            <p className="font-sora text-[14px] font-medium text-white">
                              Tell Us About Your Project.
                            </p>

                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="contact-full-name"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Full Name{" "}
                                <span className="text-white/60">*</span>
                              </label>
                              <input
                                id="contact-full-name"
                                name="fullName"
                                type="text"
                                required
                                autoComplete="name"
                                value={values.fullName}
                                onChange={(e) =>
                                  updateField("fullName", e.target.value)
                                }
                                placeholder="Enter your full name"
                                aria-invalid={Boolean(errors.fullName)}
                                aria-describedby={
                                  errors.fullName
                                    ? "contact-full-name-error"
                                    : undefined
                                }
                                className={inputBaseClass}
                              />
                              {errors.fullName && (
                                <p
                                  id="contact-full-name-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.fullName}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="contact-email"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Email Address{" "}
                                <span className="text-white/60">*</span>
                              </label>
                              <input
                                id="contact-email"
                                name="email"
                                type="email"
                                required
                                autoComplete="email"
                                value={values.email}
                                onChange={(e) =>
                                  updateField("email", e.target.value)
                                }
                                placeholder="Enter your email address"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                  errors.email
                                    ? "contact-email-error"
                                    : undefined
                                }
                                className={inputBaseClass}
                              />
                              {errors.email && (
                                <p
                                  id="contact-email-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.email}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="contact-phone"
                                className="font-sora text-[13.5px] font-medium text-white"
                              >
                                Phone Number{" "}
                                <span className="text-white/60">*</span>
                              </label>
                              <input
                                id="contact-phone"
                                name="phone"
                                type="tel"
                                required
                                autoComplete="tel"
                                value={values.phone}
                                onChange={(e) =>
                                  updateField("phone", e.target.value)
                                }
                                placeholder="Enter your contact number"
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={
                                  errors.phone
                                    ? "contact-phone-error"
                                    : undefined
                                }
                                className={inputBaseClass}
                              />
                              {errors.phone && (
                                <p
                                  id="contact-phone-error"
                                  role="alert"
                                  className="font-sora text-[12.5px] text-[#ff8a80]"
                                >
                                  {errors.phone}
                                </p>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Action row */}
                        <div className="flex items-center justify-between gap-4 pt-1">
                          {step > 1 ? (
                            <button
                              type="button"
                              onClick={handleBack}
                              className="inline-flex min-h-[42px] cursor-pointer items-center font-sora text-[14.5px] font-medium text-white/80 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                              Back
                            </button>
                          ) : (
                            <span aria-hidden="true" />
                          )}

                          {step < 3 ? (
                            <Button
                              type="submit"
                              variant="darkContext"
                              showArrow={false}
                              className="h-[46px] px-[26px] py-0 text-[14.5px] font-medium"
                            >
                              Next
                            </Button>
                          ) : (
                            <Button
                              type="submit"
                              variant="darkContext"
                              showArrow
                              className="h-[46px] px-[26px] py-0 text-[14.5px] font-medium"
                            >
                              Let&apos;s Get Started
                            </Button>
                          )}
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
