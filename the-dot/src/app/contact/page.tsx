import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#040404]">
      <ContactEnquiryForm />
      <Footer />
    </main>
  );
}
