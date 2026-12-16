import type { Metadata } from "next";

import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { COOKIE_POLICY_DATA } from "@/lib/legal-policies";

export const metadata: Metadata = {
  title: "Cookie Policy | The Dot",
  description:
    "Understand how cookies and similar technologies are used on thedotco.in by The Dot.",
  alternates: {
    canonical: "https://thedotco.in/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return <LegalPageLayout policy={COOKIE_POLICY_DATA} />;
}
