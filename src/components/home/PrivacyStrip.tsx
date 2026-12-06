import Link from "next/link";
import { Reveal } from "../motion";
import { path, type Lang } from "@/i18n";

const text = {
  id: {
    eyebrow: "Privasi",
    title: "Data usahamu milikmu.",
    link: "Baca kebijakan privasi",
    promises: [
      { t: "Usahamu tetap di HP-mu", b: "Cerita usaha, skala usaha dan progres checklist disimpan di perangkat. Yang dikirim hanya yang kamu sertakan saat meminta konsultasi." },
      { t: "Pertanyaanmu tidak dikirim", b: "Sahfi bekerja di perangkat. Yang terkirim hanya hitungan anonim jenis topik, tanpa isi pertanyaan atau identitasmu." },
      { t: "Akun hanya untuk konsultasi", b: "Kamu bisa memakai BizSah tanpa akun. Masuk hanya perlu untuk mengirim permintaan konsultasi, dan akun bisa dihapus dari aplikasi." },
    ],
  },
  en: {
    eyebrow: "Privacy",
    title: "Your business data is yours.",
    link: "Read the privacy policy",
    promises: [
      { t: "Your business stays on your phone", b: "Your business description, size and checklist progress are stored on your device. Only what you include in a consultation request is sent." },
      { t: "Your questions aren't sent", b: "Sahfi works on your device. All that's sent is an anonymous count of the topic, never the question itself or who you are." },
      { t: "An account only for consultations", b: "You can use BizSah without an account. Signing in is only needed to request a consultation, and you can delete the account in the app." },
    ],
  },
};

export function PrivacyStrip({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <Reveal>
        <div className="rounded-[2rem] bg-blush p-8 sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-sm font-extrabold tracking-widest text-good uppercase">{t.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl">{t.title}</h2>
            </div>
            <Link
              href={path(lang, "/privacy")}
              className="font-display w-fit rounded-full border-2 border-ink px-5 py-2.5 font-bold transition-colors hover:bg-ink hover:text-on-ink"
            >
              {t.link}
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {t.promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <li className="h-full rounded-3xl bg-surface p-5">
                  <p className="font-display text-lg font-extrabold">{p.t}</p>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{p.b}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
