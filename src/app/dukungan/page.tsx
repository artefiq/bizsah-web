import type { Metadata } from "next";
import Image from "next/image";
import { CopyEmail } from "@/components/CopyEmail";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/motion";
import { faqs } from "@/content/faq";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Dukungan",
  description: "Butuh bantuan dengan BizSah? Kirim email ke tim BizSah atau baca pertanyaan yang sering diajukan.",
};

export default function SupportPage() {
  const [user, domain] = site.email.split("@");
  return (
    <div className="page-glow">
      <div className="mx-auto max-w-3xl px-4 pt-14 pb-20 sm:px-6 md:pt-20">
        <Reveal className="flex items-end gap-5">
          <div className="flex-1">
            <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">Dukungan</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl">Ada yang bisa kami bantu?</h1>
            <p className="mt-4 text-lg text-ink-soft">
              Ada pertanyaan tentang aplikasi, menemukan masalah, atau punya ide? Kirim email ke tim BizSah.
            </p>
          </div>
          <Image src="/brand/sahfi.webp" alt="" width={480} height={883} className="hidden w-28 shrink-0 sm:block" />
        </Reveal>

        <Reveal delay={0.1} className="mt-8 rounded-[1.75rem] border border-card-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-semibold text-ink-soft">Email</p>
          <p className="font-display mt-1 text-[1.4rem] font-extrabold break-words sm:text-3xl">
            {user}
            <wbr />@{domain}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Bantuan BizSah")}`}
              className="font-display inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Kirim email
            </a>
            <CopyEmail email={site.email} />
          </div>
          <p className="mt-6 border-t border-card-border pt-5 text-sm leading-relaxed text-ink-soft">
            Email ini untuk bantuan seputar aplikasi. Untuk pertanyaan tentang perizinan usahamu, gunakan <strong className="text-ink">Tanya Sahfi</strong>{" "}
            atau <strong className="text-ink">Konsultasi dengan mentor</strong> di aplikasi, yang terhubung ke staf {site.partner.short}.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-16 text-3xl font-extrabold tracking-[-0.01em]">Pertanyaan yang sering diajukan</h2>
        </Reveal>
        <div className="mt-6">
          <FaqList items={faqs} />
        </div>
      </div>
    </div>
  );
}
