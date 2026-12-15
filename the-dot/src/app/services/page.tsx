import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#040404]">
      <section className="pt-32 pb-12 px-4 md:px-8 max-w-[1440px] mx-auto w-full">
        <div className="max-w-[760px] mb-12 space-y-4">
          <span className="font-sora text-[12px] font-semibold tracking-widest text-[#818084] uppercase">
            Services & Capabilities
          </span>
          <h1 className="font-sora text-[40px] md:text-[58px] font-bold tracking-tight text-[#040404] leading-tight">
            Everything your business needs to grow digitally.
          </h1>
          <p className="font-sora text-[16px] md:text-[18px] text-[#505354] leading-relaxed">
            We combine creative thinking, technical expertise and strategic execution to deliver solutions that make an impact.
          </p>
        </div>
      </section>

      <Services />

      <Footer />
    </main>
  );
}
