import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#040404]">
      <Services asMainHeading />

      <Footer />
    </main>
  );
}
