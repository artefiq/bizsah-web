"use client";

import { motion } from "motion/react";
import { SectionHead } from "../Eyebrow";
import { Reveal, easeOut } from "../motion";

const steps = [
  {
    n: "1",
    title: "Ceritakan usahamu",
    body: "Tulis atau ucapkan apa yang kamu buat atau jual, misalnya batik tulis. Lalu pilih: kamu membuatnya sendiri, atau hanya menjualnya.",
    visual: <ChipsVisual />,
  },
  {
    n: "2",
    title: "Dapat saran KBLI",
    body: "Code Finder mencocokkan ceritamu dengan KBLI 2025 dan memberi beberapa pilihan. Periksa rangkumannya, ubah kalau kurang pas.",
    visual: <KbliVisual />,
  },
  {
    n: "3",
    title: "Ikuti checklist NIB",
    body: "Langkah pendaftaran NIB di OSS dan dokumen yang perlu disiapkan, disusun sesuai KBLI dan skala usahamu. Centang satu per satu.",
    visual: <CheckVisual />,
  },
];

export function Steps() {
  return (
    <section className="bg-blush/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Cara kerjanya" title="Tiga langkah, mulai dari ceritamu." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <article className="flex h-full flex-col rounded-[1.75rem] bg-surface p-6 ring-1 ring-card-border">
                <div className="grid h-44 place-items-center overflow-hidden rounded-2xl bg-page">{s.visual}</div>
                <p className="font-display mt-6 text-sm font-extrabold text-red-text">LANGKAH {s.n}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChipsVisual() {
  const chips = ["Baju", "Tas", "Sepatu", "Batik", "Perhiasan", "Rotan"];
  return (
    <div className="grid w-[82%] grid-cols-3 gap-2" aria-hidden>
      {chips.map((c, i) => (
        <motion.span
          key={c}
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.15 + i * 0.07 }}
          className={`font-display rounded-xl px-2 py-2 text-center text-sm font-bold ${
            c === "Batik" ? "bg-brand text-white" : "bg-white text-[#1b0f11] shadow-sm"
          }`}
        >
          {c}
        </motion.span>
      ))}
    </div>
  );
}

function KbliVisual() {
  return (
    <motion.div
      aria-hidden
      initial={{ y: 24, opacity: 0, rotate: -3 }}
      whileInView={{ y: 0, opacity: 1, rotate: -2 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.2 }}
      className="w-[78%] rounded-2xl bg-white p-4 text-[#1b0f11] shadow-[0_12px_28px_-12px_rgba(120,0,20,0.35)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-3xl font-extrabold text-[#E20020]">13133</span>
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.8 }}
          className="grid h-6 w-6 place-items-center rounded-full bg-[#E20020] text-white"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5 9-10" />
          </svg>
        </motion.span>
      </div>
      <p className="font-display mt-1 font-bold">Industri Kain Batik</p>
      <p className="mt-2 text-xs text-[#1b0f11]/55">Sumber: KBLI 2025 · BPS</p>
    </motion.div>
  );
}

function CheckVisual() {
  const rows = ["Siapkan data identitas", "Buat akun OSS", "Lengkapi data usaha"];
  return (
    <div className="w-[82%] space-y-2" aria-hidden>
      {rows.map((r, i) => (
        <motion.div
          key={r}
          initial={{ x: -24, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.2 + i * 0.15 }}
          className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#1b0f11] shadow-sm"
        >
          <motion.span
            initial={{ backgroundColor: "#ffffff", borderColor: "#e5c9cd" }}
            whileInView={i < 2 ? { backgroundColor: "#E20020", borderColor: "#E20020" } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.9 + i * 0.35 }}
            className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 text-white"
          >
            {i < 2 && (
              <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            )}
          </motion.span>
          {r}
        </motion.div>
      ))}
    </div>
  );
}
