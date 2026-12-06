import { SectionHead } from "../Eyebrow";
import { Reveal } from "../motion";

const pains = [
  {
    big: "2.443",
    t: "kode KBLI 2025",
    b: "Usaha batik, tas kulit dan anyaman rotan masuk kode yang berbeda. Salah pilih kode, izinnya bisa ikut salah.",
  },
  {
    big: "OSS",
    t: "banyak langkah dan istilah",
    b: "Akun, data pelaku usaha, kegiatan usaha, persyaratan, kewajiban. Mudah tersesat di tengah jalan.",
  },
  {
    big: "?",
    t: "tanya ke siapa?",
    b: "Jawaban di internet sering tidak cocok dengan usahamu, dan tidak jelas sumbernya.",
  },
];

export function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionHead
        eyebrow="Kenapa BizSah"
        title={
          <>
            KBLI, NIB, OSS, SIINas…
            <span className="block text-ink-soft">bikin pusing duluan?</span>
          </>
        }
        intro="Banyak pemilik usaha fesyen dan kriya menunda mengurus legalitas karena tidak tahu harus mulai dari mana. BizSah dibuat untuk itu."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {pains.map((p, i) => (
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
