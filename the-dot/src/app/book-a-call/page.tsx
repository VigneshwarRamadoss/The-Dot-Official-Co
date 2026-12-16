import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { Footer } from "@/components/Footer";

export default function BookACallPage() {
  return (
    <main className="min-h-svh flex flex-col bg-black text-white">
      <ContactEnquiryForm />
      <Footer />
    </main>
  );
}
