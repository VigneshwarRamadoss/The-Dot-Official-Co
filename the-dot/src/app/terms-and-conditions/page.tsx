import type { Metadata } from "next";

import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { TERMS_AND_CONDITIONS_DATA } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Terms & Conditions | The Dot",
  description:
    "Terms and conditions governing access to thedotco.in and the creative, digital, and technology services provided by The Dot.",
  alternates: {
    canonical: "https://thedotco.in/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return <LegalPageLayout policy={TERMS_AND_CONDITIONS_DATA} />;
}
