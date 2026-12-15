import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#040404]">
      <section className="pt-32 pb-8 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <div className="max-w-[760px] mb-8 space-y-4">
          <span className="font-sora text-[12px] font-semibold tracking-widest text-[#818084] uppercase">
            About THE DOT
          </span>
          <h1 className="font-sora text-[44px] md:text-[64px] font-bold tracking-tight text-[#040404] leading-tight">
            More than an agency. A growth partner.
          </h1>
          <div className="space-y-3 font-sora text-[16px] md:text-[18px] text-[#505354] leading-relaxed">
            <p>
              The Dot is a creative and digital growth agency helping businesses transform ideas into meaningful digital experiences.
            </p>
            <p>
              We bring together design, technology, content and strategy to build solutions that don&apos;t just look good — they work.
            </p>
            <p>
              Whether it&apos;s a website, a digital product, a brand&apos;s online presence or a complete content strategy, we approach every project with one objective: making your business move forward.
            </p>
          </div>
        </div>
      </section>

      <About />
      <Team />

      <ContactCTA />
      <Footer />
    </main>
  );
}
