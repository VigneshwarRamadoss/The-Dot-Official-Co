import type { LegalPolicyData } from "@/lib/legal-policies";
import { LegalDocument } from "./LegalDocument";
import { LegalDesktopSidebar, LegalMobileNav } from "./LegalSidebar";

interface LegalPageLayoutProps {
  policy: LegalPolicyData;
}

/**
 * Shared documentation-style shell for Privacy Policy, Terms & Conditions,
 * and Cookie Policy:
 *  - Solid top bar strip preventing scrolled text or sidebar items from
 *    colliding behind the fixed top-left brand logo.
 *  - Desktop: two-column grid with sticky navigation sidebar (left) and
 *    comfortable ~72ch reading column (right), clearing fixed edge rail.
 *  - Mobile / tablet: compact policy switcher + collapsible "On this page"
 *    section menu directly beneath page title & last updated date, with right
 *    safe-area padding clear of the curved mobile edge navigation.
 */
export function LegalPageLayout({ policy }: LegalPageLayoutProps) {
  return (
    <main
      data-header-theme="light"
      className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#111111]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[56px] border-b border-[#111111]/[0.08] bg-[#FAFAFA] md:h-[80px]"
      />

      <div className="mx-auto w-full max-w-[1440px] px-4 pt-[76px] sm:px-8 md:pl-12 md:pr-[116px] md:pt-[112px] lg:pr-[148px] xl:pr-[164px]">
        <div className="lg:grid lg:grid-cols-[252px_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
          <LegalDesktopSidebar
            activePolicyKey={policy.key}
            sections={policy.sections}
          />

          <article className="min-w-0 max-w-[72ch] pb-20 md:pb-24">
            <header>
              <h1 className="font-sora text-[30px] font-bold leading-[1.08] tracking-[-0.04em] text-[#111111] min-[360px]:text-[34px] sm:text-[42px] md:text-[48px]">
                {policy.title}
              </h1>

              <p className="mt-3 font-sora text-[13px] leading-[1.6] text-[#111111]/55 md:text-[14px]">
                Last updated: {policy.lastUpdated}
              </p>

              <LegalMobileNav
                activePolicyKey={policy.key}
                sections={policy.sections}
              />
            </header>

            <div className="lg:mt-9">
              <LegalDocument policy={policy} />
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
