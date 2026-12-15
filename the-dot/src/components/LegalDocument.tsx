import Link from "next/link";

import type { LegalPolicyData } from "@/lib/legal-policies";

interface LegalDocumentProps {
  policy: LegalPolicyData;
}

export function LegalDocument({ policy }: LegalDocumentProps) {
  return (
    <main className="min-h-screen flex flex-col bg-[#F7F7F7] text-[#111111]">
      <article className="mx-auto w-full max-w-[calc(68ch+48px)] px-[24px] pt-32 pb-24">
        <header className="max-w-[68ch]">
          <h1 className="font-sora text-[32px] font-bold leading-[1.1] tracking-[-0.04em] text-[#111111] sm:text-[44px] md:text-[52px]">
            {policy.title}
          </h1>

          <p className="mt-4 font-sora text-[14px] leading-[1.7] text-[#111111]/60">
            Last updated: {policy.lastUpdated}
          </p>

          <nav
            aria-label="Other legal policies"
            className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-sora text-[14px] leading-[1.7]"
          >
            {policy.otherPolicies.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#111111]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="Contents"
            className="mt-10 border-y border-[#111111]/12 py-6"
          >
            <p className="font-sora text-[12px] font-semibold uppercase tracking-[0.12em] text-[#111111]/55">
              Contents
            </p>
            <ul className="mt-3 flex flex-col gap-[8px]">
              {policy.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-block font-sora text-[15px] leading-[1.7] text-[#111111]/85 underline decoration-[#111111]/20 underline-offset-4 transition-colors hover:text-[#111111] hover:decoration-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="mt-12 max-w-[68ch] space-y-[48px]">
          {policy.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2
                id={section.id}
                className="scroll-mt-28 font-sora text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-[#111111] sm:text-[24px]"
              >
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-4 font-sora text-[15px] leading-[1.7] text-[#111111]/85 sm:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 font-sora text-[15px] leading-[1.7] text-[#111111]/85 sm:text-[16px]">
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section
            aria-label="Contact details"
            className="border-t border-[#111111]/12 pt-8 font-sora text-[15px] leading-[1.7] text-[#111111]/85 sm:text-[16px]"
          >
            <p className="font-semibold text-[#111111]">The Dot</p>
            <p>Chennai, Tamil Nadu, India</p>
            <p>
              <a
                href="mailto:admin@thedot.in"
                className="underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
              >
                admin@thedot.in
              </a>
            </p>
            <p>
              <a
                href="https://thedotco.in"
                className="underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
              >
                https://thedotco.in
              </a>
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
