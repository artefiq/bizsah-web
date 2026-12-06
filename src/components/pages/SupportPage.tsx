import Image from "next/image";
import { CopyEmail } from "@/components/CopyEmail";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/motion";
import { faqs } from "@/content/faq";
import { site } from "@/site.config";
import type { Lang } from "@/i18n";

const text = {
  id: {
    eyebrow: "Dukungan",
    title: "Ada yang bisa kami bantu?",
    lead: "Ada pertanyaan tentang aplikasi, menemukan masalah, atau punya ide? Kirim email ke tim BizSah.",
    email: "Email",
    send: "Kirim email",
    subject: "Bantuan BizSah",
    scope: (
      <>
        Email ini untuk bantuan seputar aplikasi. Untuk pertanyaan tentang perizinan usahamu, gunakan <strong className="text-ink">Tanya Sahfi</strong> atau{" "}
        <strong className="text-ink">Konsultasi dengan mentor</strong> di aplikasi, yang terhubung ke staf {site.partner.short}.
      </>
    ),
    faq: "Pertanyaan yang sering diajukan",
  },
  en: {
    eyebrow: "Support",
    title: "How can we help?",
    lead: "Questions about the app, found a problem, or have an idea? Email the BizSah team. You can write in English or Indonesian.",
    email: "Email",
    send: "Send an email",
    subject: "BizSah support",
    scope: (
      <>
        This address is for help with the app. For questions about licensing your business, use <strong className="text-ink">Ask Sahfi</strong> or{" "}
        <strong className="text-ink">Consult with mentor</strong> in the app, which connect you to {site.partner.short} staff.
      </>
    ),
    faq: "Frequently asked questions",
  },
};

export function SupportPage({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [user, domain] = site.email.split("@");
  return (
    <div className="page-glow">
      <div className="mx-auto max-w-3xl px-4 pt-14 pb-20 sm:px-6 md:pt-20">
        <Reveal className="flex items-end gap-5">
          <div className="flex-1">
            <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">{t.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl">{t.title}</h1>
            <p className="mt-4 text-lg text-ink-soft">{t.lead}</p>
          </div>
          <Image src="/brand/sahfi.webp" alt="" width={480} height={883} className="hidden w-28 shrink-0 sm:block" />
        </Reveal>

        <Reveal delay={0.1} className="mt-8 rounded-[1.75rem] border border-card-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-semibold text-ink-soft">{t.email}</p>
          <p className="font-display mt-1 text-[1.4rem] font-extrabold break-words sm:text-3xl">
            {user}
            <wbr />@{domain}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(t.subject)}`}
              className="font-display inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {t.send}
            </a>
            <CopyEmail email={site.email} lang={lang} />
          </div>
          <p className="mt-6 border-t border-card-border pt-5 text-sm leading-relaxed text-ink-soft">{t.scope}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-16 text-3xl font-extrabold tracking-[-0.01em]">{t.faq}</h2>
        </Reveal>
        <div className="mt-6">
          <FaqList items={faqs[lang]} />
        </div>
      </div>
    </div>
  );
}
