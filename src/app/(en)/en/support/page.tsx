import type { Metadata } from "next";
import { SupportPage } from "@/components/pages/SupportPage";
import { alternates } from "@/app/metadata";

export const metadata: Metadata = {
  title: "Support",
  description: "Need help with BizSah? Email the BizSah team or read the frequently asked questions.",
  alternates: alternates("/support", "en"),
};

export default function Page() {
  return <SupportPage lang="en" />;
}
