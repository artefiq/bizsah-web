"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PhoneShot } from "../PhoneShot";
import { CtaBlock } from "../CtaButton";
import { easeOut, pop } from "../motion";
import type { Lang } from "@/i18n";

// Gelembung Sahfi bergantian menampilkan hal yang memang dilakukan aplikasi.
const text = {
  id: {
    badge: "Untuk usaha fesyen & kriya",
    h1a: "Urus izin usaha,",
    h1b: "tanpa bingung.",
    lead: "BizSah menemanimu dari memilih kode KBLI sampai mendaftarkan NIB di OSS, dan SIINas kalau kamu memproduksi sendiri. Ceritakan usahamu, lalu ikuti langkah yang sesuai.",
    partner: "Dikembangkan bersama BPIFK, Kementerian Perindustrian",
    shot: "Beranda BizSah: KBLI 13133 Industri Kain Batik, progres pendaftaran NIB, dan tombol Tanya Sahfi",
    lines: [
      { tag: "Code Finder", text: "Saran KBLI untukmu: 13133, Industri Kain Batik." },
      { tag: "Checklist NIB", text: "Langkah 1 dari 10: siapkan data identitas pemilik." },
      { tag: "Tanya Sahfi", text: "Ini jawabannya, lengkap dengan sumbernya: FAQ Klinik SiniBisa." },
      { tag: "Panduan SIINas", text: "Kamu membuat produk sendiri, jadi panduan SIINas ikut ditampilkan." },
    ],
  },
  en: {
    badge: "For fashion & craft businesses",
    h1a: "Business licensing,",
    h1b: "made clear.",
    lead: "BizSah guides Indonesian fashion and craft makers from choosing a KBLI code to registering an NIB in OSS, and SIINas if you make your own products. Describe your business, then follow the steps that fit it.",
    partner: "Built with BPIFK, Indonesia's Ministry of Industry",
    shot: "BizSah Home: KBLI 13133 Batik Fabric Industry, NIB registration progress, and the Ask Sahfi button",
    lines: [
      { tag: "Code Finder", text: "Your suggested KBLI: 13133, Batik Fabric Industry." },
      { tag: "NIB checklist", text: "Step 1 of 10: prepare the owner's identity details." },
      { tag: "Ask Sahfi", text: "Here's the answer, with its source: the Klinik SiniBisa FAQ." },
      { tag: "SIINas guide", text: "You make your own products, so the SIINas guide is included." },
    ],
  },
};

export function Hero({ lang }: { lang: Lang }) {
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sahfiY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => setBeat((b) => (b + 1) % t.lines.length), 3600);
    return () => clearInterval(timer);
  }, [reduce, t.lines.length]);

  const line = t.lines[beat];

  return (
    <section ref={ref} className="page-glow relative overflow-hidden">
      <motion.div
        aria-hidden
        style={{ y: glowY, background: "radial-gradient(closest-side, var(--glow), transparent)" }}
        className="pointer-events-none absolute -top-40 -right-56 h-[38rem] w-[38rem] opacity-90"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pt-20 md:pb-28">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="font-display inline-flex items-center gap-2 rounded-full border border-card-border bg-surface px-3 py-1.5 text-sm font-bold"
          >
            <span className="h-2 w-2 rounded-full bg-red" aria-hidden />
            {t.badge}
          </motion.p>

          <h1 className="mt-6 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.01em] sm:text-6xl lg:text-[4.25rem]">
            <Words text={t.h1a} />
            <span className="block text-red-text">
              <Words text={t.h1b} delay={0.3} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            {t.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.9 }}
            className="mt-8"
          >
            <CtaBlock lang={lang} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-10 flex items-center gap-3 text-sm text-ink-soft"
          >
            <span className="rounded-xl bg-white px-2.5 py-1.5 ring-1 ring-card-border">
              <Image src="/brand/bpifk.png" alt="BPIFK" width={58} height={30} className="h-6 w-auto" />
            </span>
            {t.partner}
          </motion.div>
        </div>

        <div className="relative mx-auto w-[min(70vw,300px)] md:w-[320px]">
          <motion.div
            initial={{ y: 60, opacity: 0, rotate: 4 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
          >
            <PhoneShot name="home" label={t.shot} eager />
          </motion.div>

          <motion.div style={{ y: sahfiY }} className="pointer-events-none absolute -bottom-6 -left-[30%] w-[52%] sm:-left-[42%]" aria-hidden>
            <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ ...pop, delay: 0.7 }}>
              <Image src="/brand/sahfi.webp" alt="" width={480} height={883} className="h-auto w-full drop-shadow-[0_18px_30px_rgba(120,0,20,0.25)]" priority />
            </motion.div>
          </motion.div>

          <div className="pointer-events-none absolute top-[14%] -left-[12%] z-10 w-[88%] sm:-left-[38%]" aria-hidden>
            <AnimatePresence mode="wait">
              <motion.div
                key={beat}
                initial={{ opacity: 0, scale: 0.7, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -8 }}
                transition={pop}
                className="relative rounded-[1.3rem] bg-brand px-4 py-3 text-white shadow-[0_16px_36px_-12px_rgba(226,0,32,0.7)]"
              >
                <span className="font-display block text-[0.7rem] font-extrabold tracking-wider uppercase opacity-80">Sahfi · {line.tag}</span>
                <span className="font-display mt-0.5 block text-[0.95rem] leading-snug font-bold">{line.text}</span>
                <span className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 rounded-[3px] bg-brand" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="inline">
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: "0.45em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: delay + i * 0.07 }}
        >
          {w + (i < words.length - 1 ? " " : "")}
        </motion.span>
      ))}
    </span>
  );
}
