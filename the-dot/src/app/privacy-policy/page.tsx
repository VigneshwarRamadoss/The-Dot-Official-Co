import type { Metadata } from "next";

import { LegalDocument } from "@/components/LegalDocument";
import { PRIVACY_POLICY_DATA } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Privacy Policy | The Dot",
  description:
    "Learn how The Dot collects, uses, stores, and protects personal information shared through thedotco.in.",
  alternates: {
    canonical: "https://thedotco.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return <LegalDocument policy={PRIVACY_POLICY_DATA} />;
}
