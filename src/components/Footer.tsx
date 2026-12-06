import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { path, type Lang } from "@/i18n";

const text = {
  id: {
    by: `Dibuat oleh tim BizSah, bersama ${site.partner.short}.`,
    support: "Dukungan",
    privacy: "Kebijakan Privasi",
    terms: "Ketentuan Penggunaan (EULA Apple)",
    disclaimer: `BizSah adalah alat bantu, bukan nasihat hukum. Informasi di aplikasi bersumber dari KBLI 2025, OSS dan FAQ ${site.partner.short}. Selalu periksa ke sumber resmi terbaru dan instansi yang berwenang.`,
    marks: "Apple, iPhone, iPad dan App Store adalah merek dagang Apple Inc.",
  },
  en: {
    by: `Made by the BizSah team, with ${site.partner.short}.`,
    support: "Support",
    privacy: "Privacy Policy",
    terms: "Terms of Use (Apple EULA)",
    disclaimer: `BizSah is a guide, not legal advice. Information in the app comes from KBLI 2025, OSS and the ${site.partner.short} FAQ. Always check the latest official sources and the relevant authorities.`,
    marks: "Apple, iPhone, iPad and App Store are trademarks of Apple Inc.",
  },
};

export function Footer({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <footer className="border-t border-card-border/70 bg-page">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-sm items-start gap-3">
          <Image src="/brand/app-icon.png" alt="" width={44} height={44} className="rounded-[11px]" />
          <div>
            <p className="font-display text-lg font-extrabold">BizSah</p>
            <p className="text-sm text-ink-soft">{t.by}</p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:flex sm:flex-wrap sm:gap-6">
          <Link href={path(lang, "/support")} className="font-semibold hover:underline">{t.support}</Link>
          <Link href={path(lang, "/privacy")} className="font-semibold hover:underline">{t.privacy}</Link>
          <a href={site.appleEulaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
            {t.terms}
          </a>
          <a href={`mailto:${site.email}`} className="font-semibold break-all hover:underline">{site.email}</a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl space-y-2 px-4 pb-8 text-xs leading-relaxed text-ink-soft sm:px-6">
        <p>{t.disclaimer}</p>
        <p>© {site.copyrightYear} {site.publisher}. {t.marks}</p>
      </div>
    </footer>
  );
}
