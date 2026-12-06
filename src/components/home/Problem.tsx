import { SectionHead } from "../Eyebrow";
import { Reveal } from "../motion";
import type { Lang } from "@/i18n";

const text = {
  id: {
    eyebrow: "Kenapa BizSah",
    t1: "KBLI, NIB, OSS, SIINas…",
    t2: "bikin pusing duluan?",
    intro: "Banyak pemilik usaha fesyen dan kriya menunda mengurus legalitas karena tidak tahu harus mulai dari mana. BizSah dibuat untuk itu.",
    pains: [
      { big: "2.443", t: "kode KBLI 2025", b: "Usaha batik, tas kulit dan anyaman rotan masuk kode yang berbeda. Salah pilih kode, izinnya bisa ikut salah." },
      { big: "OSS", t: "banyak langkah dan istilah", b: "Akun, data pelaku usaha, kegiatan usaha, persyaratan, kewajiban. Mudah tersesat di tengah jalan." },
      { big: "?", t: "tanya ke siapa?", b: "Jawaban di internet sering tidak cocok dengan usahamu, dan tidak jelas sumbernya." },
    ],
  },
  en: {
    eyebrow: "Why BizSah",
    t1: "KBLI, NIB, OSS, SIINas…",
    t2: "confused before you start?",
    intro: "Many fashion and craft business owners in Indonesia put off getting licensed because they don't know where to begin. BizSah was made for that.",
    pains: [
      { big: "2,443", t: "KBLI 2025 codes", b: "Batik, leather bags and rattan weaving each fall under different codes. Pick the wrong code and your licence can be wrong too." },
      { big: "OSS", t: "many steps and terms", b: "Account, business details, business activities, requirements, obligations. It's easy to get lost halfway." },
      { big: "?", t: "who do you ask?", b: "Answers online often don't fit your business, and it's unclear where they come from." },
    ],
  },
};

export function Problem({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHead
        eyebrow={t.eyebrow}
        title={
          <>
            {t.t1}
            <span className="block text-ink-soft">{t.t2}</span>
          </>
        }
        intro={t.intro}
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {t.pains.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.1}>
            <article className="h-full rounded-[1.75rem] border border-card-border bg-surface p-6">
              <p className="font-display text-5xl font-extrabold tracking-[-0.01em] text-red-text">{p.big}</p>
              <h3 className="mt-2 text-xl font-extrabold">{p.t}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.b}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
