import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/PageFrame";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | WineFriend",
  description: privacyPolicy.intro[0][0],
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PageFrame>
      <LegalPageView
        document={privacyPolicy}
        slug="privacy-policy"
        related={{ label: "Terms & Conditions", href: "/terms-and-conditions" }}
      />
    </PageFrame>
  );
}
