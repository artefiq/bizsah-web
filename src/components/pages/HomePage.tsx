import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Steps } from "@/components/home/Steps";
import { Features } from "@/components/home/Features";
import { PrivacyStrip } from "@/components/home/PrivacyStrip";
import { Partner } from "@/components/home/Partner";
import { Team } from "@/components/home/Team";
import { SectionHead } from "@/components/Eyebrow";
import { FaqList } from "@/components/FaqList";
import { CtaBlock } from "@/components/CtaButton";
import { Reveal } from "@/components/motion";
import { faqs } from "@/content/faq";
import { isLive } from "@/site.config";
import { path, type Lang } from "@/i18n";

const text = {
  id: {
    faqEyebrow: "Tanya jawab",
    faqTitle: "Yang sering ditanyakan.",
    more: "Pertanyaan lain ada di halaman",
    support: "Dukungan",
    c1: "Legalitas usaha.",
    c2: "Lebih jelas. Lebih tenang.",
    c3: isLive ? "BizSah tersedia di App Store untuk iPhone dan iPad." : "BizSah segera hadir di App Store untuk iPhone dan iPad.",
  },
  en: {
    faqEyebrow: "FAQ",
    faqTitle: "Common questions.",
    more: "More answers on the",
    support: "Support page",
    c1: "Business licensing.",
    c2: "Clearer. Calmer.",
    c3: isLive ? "BizSah is on the App Store for iPhone and iPad." : "BizSah is coming soon to the App Store for iPhone and iPad.",
  },
};

export function HomePage({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <>
      <Hero lang={lang} />
      <Problem lang={lang} />
      <Steps lang={lang} />
      <Features lang={lang} />
      <PrivacyStrip lang={lang} />
      <Partner lang={lang} />
      <Team lang={lang} />

      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 md:pb-28">
        <SectionHead eyebrow={t.faqEyebrow} title={t.faqTitle} />
        <div className="mt-10">
          <FaqList items={faqs[lang].filter((f) => f.home)} />
        </div>
        <p className="mt-6 text-ink-soft">
          {t.more}{" "}
          <Link href={path(lang, "/support")} className="font-semibold text-red-text underline underline-offset-2">
            {t.support}
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FE6C81] via-[#E20020] to-[#B5001A] p-8 text-white sm:p-12">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.01em] sm:text-5xl">
              {t.c1}
              <span className="block text-white/80">{t.c2}</span>
            </h2>
            <p className="mt-4 text-lg text-white/80">{t.c3}</p>
            <div className="mt-8">
              <CtaBlock lang={lang} inverted />
            </div>
          </div>
          <Image
            src="/brand/sahfi.webp"
            alt=""
            width={480}
            height={883}
            className="pointer-events-none absolute -right-6 -bottom-40 hidden w-64 opacity-95 md:block lg:right-10 lg:w-72"
          />
        </Reveal>
      </section>
    </>
  );
}
