import type { LegalPolicyData } from "@/lib/legal-policies";

interface LegalDocumentProps {
  policy: LegalPolicyData;
}

const FOCUS_LINK_CLASSES =
  "underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]";

/**
 * Editorial documentation body rendering numbered policy sections, structured
 * disclosure tables, bullet lists, and verified contact metadata without
 * extraneous visual chrome.
 */
export function LegalDocument({ policy }: LegalDocumentProps) {
  return (
    <div className="space-y-9 md:space-y-10">
      {policy.sections.map((section, sectionIndex) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className={
            sectionIndex > 0 ? "border-t border-[#111111]/10 pt-8 md:pt-9" : ""
          }
        >
          <h2
            id={section.id}
            className="scroll-mt-[104px] font-sora text-[22px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#111111] sm:text-[24px] md:scroll-mt-[116px] md:text-[26px]"
          >
            {section.heading}
          </h2>

          {section.paragraphs?.map((paragraph, pIndex) => (
            <p
              key={pIndex}
              className="mt-4 font-sora text-[16px] leading-[1.7] text-[#111111]/82 md:text-[17px]"
            >
              {paragraph}
            </p>
          ))}

          {section.table && (
            <div className="mt-5 overflow-x-auto rounded-lg border border-[#111111]/12 bg-white">
              <table className="w-full border-collapse text-left font-sora text-[14px] leading-[1.6] sm:min-w-[520px] md:text-[15px]">
                <caption className="sr-only">{section.table.caption}</caption>
                <thead className="hidden border-b border-[#111111]/12 bg-[#111111]/[0.03] sm:table-header-group">
                  <tr>
                    {section.table.columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="px-4 py-3 font-semibold text-[#111111]"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="block sm:table-row-group">
                  {section.table.rows.map((row, rIndex) => (
                    <tr
                      key={rIndex}
                      className={[
                        "block sm:table-row",
                        rIndex > 0 ? "border-t border-[#111111]/10" : "",
                      ].join(" ")}
                    >
                      {row.map((cell, cIndex) => (
                        <td
                          key={cIndex}
                          className={[
                            "block break-words px-4 align-top text-[#111111]/82 sm:table-cell sm:py-3.5",
                            cIndex === 0
                              ? "pb-1 pt-3.5 font-semibold text-[#111111] sm:font-medium"
                              : "pb-3.5 pt-0.5 sm:pt-3.5",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.bullets && (
            <ul className="mt-4 list-disc space-y-2.5 pl-5 font-sora text-[16px] leading-[1.7] text-[#111111]/82 md:text-[17px]">
              {section.bullets.map((bullet, bIndex) => (
                <li key={bIndex}>{bullet}</li>
              ))}
            </ul>
          )}

          {section.closingParagraphs?.map((paragraph, cIndex) => (
            <p
              key={cIndex}
              className="mt-4 font-sora text-[16px] leading-[1.7] text-[#111111]/82 md:text-[17px]"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <section
        aria-label="Official contact details"
        className="border-t border-[#111111]/15 pt-8 font-sora text-[15px] leading-[1.7] text-[#111111]/82 md:text-[16px]"
      >
        <p className="font-semibold text-[#111111]">The Dot</p>
        <p>Chennai, Tamil Nadu, India</p>
        <p>
          <a href="mailto:admin@thedot.in" className={FOCUS_LINK_CLASSES}>
            admin@thedot.in
          </a>
        </p>
        <p>
          <a href="https://thedotco.in" className={FOCUS_LINK_CLASSES}>
            https://thedotco.in
          </a>
        </p>
        <p className="mt-4 text-[13px] text-[#111111]/55">
          © 2026 The Dot. All Rights Reserved.
        </p>
      </section>
    </div>
  );
}
