import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { alternates } from "@/app/metadata";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Bagaimana BizSah menangani datamu: data usaha tersimpan di perangkat, akun hanya untuk konsultasi, dan tanpa iklan atau pelacakan.",
  alternates: alternates("/privacy", "id"),
};

export default function Page() {
  return <PrivacyPage lang="id" />;
}
