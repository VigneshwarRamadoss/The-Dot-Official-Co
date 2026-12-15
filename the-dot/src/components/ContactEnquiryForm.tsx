"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import type { AnimationName } from "@/components/mascot/GrokBot";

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

type ContactDotDetail = {
  target: string;
  thought: string;
  animation: AnimationName;
};

function sendContactDot(detail: ContactDotDetail) {
  window.dispatchEvent(
    new CustomEvent("dot:contact-field", {
      detail,
    })
  );
}

export function ContactEnquiryForm() {
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isOtherService = selectedService === "Other";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    window.dispatchEvent(
      new CustomEvent("dot:contact-success", {
        detail: {
          target: "[data-dot-contact-submit]",
          thought: "Nice. We’ll take it from here.",
          animation: "celebrate" as AnimationName,
        },
      })
    );
  };

  const inputClassName = `
    w-full
    bg-[#F5F5F5]
    border
    border-[#E5E6E9]
    rounded-xl
    px-4
    py-3
    font-sora
    text-sm
    text-[#040404]
    placeholder:text-[#818084]/75
    focus:outline-none
    focus:ring-2
    focus:ring-[#0B0D0E]
  `;

  const labelClassName = `
    block
    font-sora
    text-xs
    font-semibold
    text-[#040404]
    mb-1.5
  `;

  return (
    <section className="pt-32 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto w-full flex-1 flex flex-col justify-center">
      <div className="max-w-[780px] mx-auto text-center mb-10 space-y-4">
        <span className="font-sora text-[12px] font-semibold tracking-widest text-[#818084] uppercase">
          Contact
        </span>
        <h1 className="font-sora text-[38px] sm:text-[50px] md:text-[58px] font-bold tracking-tight text-[#040404] leading-[1.04]">
          Let&apos;s Build Something Together.
        </h1>
        <p className="font-sora text-[15px] md:text-[17px] text-[#505354] leading-relaxed max-w-[660px] mx-auto">
          Have an idea, a challenge or something you want to bring to life? Tell
          us what you&apos;re looking for. Whether you&apos;re a business, a
          brand or an individual creator, we&apos;re here to make it happen.
        </p>
      </div>

      <div className="relative max-w-[680px] w-full mx-auto bg-white p-7 sm:p-10 md:p-12 rounded-[32px] border border-[#E5E6E9] shadow-xl">
        {/* DEFAULT DOT RESTING POINT */}
        <span
          data-dot-contact-home
          aria-hidden="true"
          className="pointer-events-none absolute left-[18px] top-[58%] h-px w-px md:-left-[54px]"
        />

        {submitted ? (
          <div className="relative py-8 text-center space-y-5">
            <span
              data-dot-contact-submit
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-px w-px"
            />
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#0B0D0E] text-white text-xl">
              ✓
            </div>
            <h2 className="font-sora text-[26px] md:text-[32px] font-bold tracking-tight text-[#040404]">
              Enquiry Submitted Successfully!
            </h2>
            <div className="space-y-2 font-sora text-[14px] md:text-[15px] text-[#505354] leading-relaxed max-w-[460px] mx-auto">
              <p>
                Thank you for reaching out to The Dot. Your enquiry has been
                received successfully.
              </p>
              <p>
                Our team will review your requirements and get back to you
                shortly.
              </p>
            </div>
            <div className="pt-3">
              <Link
                href="/"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  bg-[#0B0D0E]
                  px-7
                  py-3.5
                  font-sora
                  text-sm
                  font-semibold
                  text-white
                  transition-colors
                  hover:bg-[#472B2A]
                "
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-7 space-y-2 text-left">
              <h2 className="font-sora text-[24px] md:text-[28px] font-bold tracking-tight text-[#040404]">
                Tell Us About Your Project.
              </h2>
              <p className="font-sora text-[14px] text-[#505354] leading-relaxed">
                A few details will help us understand your requirements and get
                back to you with the right solution.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* 1. Full Name */}
              <div className="relative">
                <span
                  data-dot-contact-name
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-2px] top-[43px] h-px w-px md:-left-[48px]"
                />
                <label htmlFor="contact-full-name" className={labelClassName}>
                  Full Name <span className="text-[#472B2A]">*</span>
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                  onFocus={() =>
                    sendContactDot({
                      target: "[data-dot-contact-name]",
                      thought: "What should we call you?",
                      animation: "curious",
                    })
                  }
                  className={inputClassName}
                />
              </div>

              {/* 2. I am a... */}
              <div>
                <label htmlFor="contact-role" className={labelClassName}>
                  I am a... <span className="text-[#472B2A]">*</span>
                </label>
                <select
                  id="contact-role"
                  name="clientType"
                  required
                  defaultValue=""
                  className={inputClassName}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {ROLE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Company or Brand Name (optional) */}
              <div>
                <label htmlFor="contact-company" className={labelClassName}>
                  Company or Brand Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  placeholder="Enter your company or brand name"
                  className={inputClassName}
                />
              </div>

              {/* 4. Email Address */}
              <div className="relative">
                <span
                  data-dot-contact-email
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-2px] top-[43px] h-px w-px md:-left-[48px]"
                />
                <label htmlFor="contact-email" className={labelClassName}>
                  Email Address <span className="text-[#472B2A]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                  onFocus={() =>
                    sendContactDot({
                      target: "[data-dot-contact-email]",
                      thought: "Where should we reply?",
                      animation: "playful",
                    })
                  }
                  className={inputClassName}
                />
              </div>

              {/* 5. Phone Number */}
              <div>
                <label htmlFor="contact-phone" className={labelClassName}>
                  Phone Number <span className="text-[#472B2A]">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your contact number"
                  required
                  className={inputClassName}
                />
              </div>

              {/* 6. Select the services you're interested in */}
              <div>
                <label htmlFor="contact-service" className={labelClassName}>
                  Select the services you&apos;re interested in{" "}
                  <span className="text-[#472B2A]">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  className={inputClassName}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Conditional Other Service Field */}
              {isOtherService && (
                <div>
                  <label
                    htmlFor="contact-other-service"
                    className={labelClassName}
                  >
                    Tell us what you&apos;re looking for{" "}
                    <span className="text-[#472B2A]">*</span>
                  </label>
                  <input
                    id="contact-other-service"
                    type="text"
                    name="otherService"
                    placeholder="Describe the service or requirement you have in mind..."
                    required={isOtherService}
                    className={inputClassName}
                  />
                </div>
              )}

              {/* 7. Project Details */}
              <div className="relative">
                <span
                  data-dot-contact-project
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-2px] top-[72px] h-px w-px md:-left-[48px]"
                />
                <label htmlFor="contact-details" className={labelClassName}>
                  Project Details <span className="text-[#472B2A]">*</span>
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  name="projectDetails"
                  placeholder="Briefly describe your idea, requirements or the challenges you're facing..."
                  required
                  onFocus={() =>
                    sendContactDot({
                      target: "[data-dot-contact-project]",
                      thought:
                        "Tell me about your idea. Every great build starts here.",
                      animation: "thinking",
                    })
                  }
                  className={`${inputClassName} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="relative pt-2">
                <span
                  data-dot-contact-submit
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-2px] top-1/2 h-px w-px -translate-y-1/2 md:-left-[48px]"
                />
                <button
                  type="submit"
                  className="
                    w-full
                    rounded-full
                    bg-[#0B0D0E]
                    px-6
                    py-4
                    font-sora
                    text-sm
                    font-semibold
                    text-white
                    transition-colors
                    duration-300
                    hover:bg-[#472B2A]
                    cursor-pointer
                  "
                >
                  Let&apos;s Get Started →
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
