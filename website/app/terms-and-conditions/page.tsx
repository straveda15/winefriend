import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/PageFrame";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { termsAndConditions } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | WineFriend",
  description: termsAndConditions.intro[0][0],
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <PageFrame>
      <LegalPageView
        document={termsAndConditions}
        slug="terms-and-conditions"
        related={{ label: "Privacy Policy", href: "/privacy-policy" }}
      />
    </PageFrame>
  );
}
