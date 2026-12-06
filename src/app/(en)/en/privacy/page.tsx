import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { alternates } from "@/app/metadata";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BizSah handles your data: business data stays on your device, an account is only needed for consultations, and there are no ads or tracking.",
  alternates: alternates("/privacy", "en"),
};

export default function Page() {
  return <PrivacyPage lang="en" />;
}
