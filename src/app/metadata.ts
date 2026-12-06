import type { Metadata, Viewport } from "next";
import { site } from "@/site.config";
import type { Lang } from "@/i18n";

const text = {
  id: {
    title: "BizSah: urus izin usaha fesyen & kriya, tanpa bingung",
    description:
      "Aplikasi iPhone dan iPad untuk pemilik usaha fesyen dan kriya: temukan kode KBLI 2025, ikuti langkah pendaftaran NIB di OSS, siapkan SIINas, dan tanya Sahfi. Dikembangkan bersama BPIFK.",
    og: "Urus izin usaha fesyen & kriya, tanpa bingung. KBLI, NIB dan SIINas dalam satu aplikasi.",
    locale: "id_ID",
  },
  en: {
    title: "BizSah: business licensing for Indonesian fashion & craft makers, made clear",
    description:
      "An iPhone and iPad app for Indonesian fashion and craft business owners: find your KBLI 2025 code, follow the NIB registration steps in OSS, prepare for SIINas, and ask Sahfi. Built with BPIFK.",
    og: "Business licensing for fashion & craft makers, made clear. KBLI, NIB and SIINas in one app.",
    locale: "en_US",
  },
};

export function rootMetadata(lang: Lang): Metadata {
  const t = text[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: "%s · BizSah" },
    description: t.description,
    openGraph: { title: "BizSah", description: t.og, type: "website", siteName: "BizSah", locale: t.locale },
    twitter: { card: "summary_large_image" },
    authors: site.team.map((m) => ({ name: m.fullName, url: m.linkedin ?? m.github })),
    creator: lang === "id" ? "Tim BizSah" : "The BizSah team",
  };
}

/** Tautan hreflang antara versi Indonesia dan Inggris dari halaman yang sama. */
export function alternates(p: string, lang: Lang): Metadata["alternates"] {
  const en = p === "/" ? "/en" : `/en${p}`;
  return { canonical: lang === "id" ? p : en, languages: { id: p, en, "x-default": p } };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCF4F4" },
    { media: "(prefers-color-scheme: dark)", color: "#120A0C" },
  ],
};
