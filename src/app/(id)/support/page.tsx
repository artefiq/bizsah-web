import type { Metadata } from "next";
import { SupportPage } from "@/components/pages/SupportPage";
import { alternates } from "@/app/metadata";

export const metadata: Metadata = {
  title: "Dukungan",
  description: "Butuh bantuan dengan BizSah? Kirim email ke tim BizSah atau baca pertanyaan yang sering diajukan.",
  alternates: alternates("/support", "id"),
};

export default function Page() {
  return <SupportPage lang="id" />;
}
