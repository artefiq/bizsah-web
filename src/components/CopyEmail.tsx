"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Lang } from "@/i18n";

const text = {
  id: { copy: "Salin email", copied: "Tersalin ✓", live: "Alamat email tersalin" },
  en: { copy: "Copy email", copied: "Copied ✓", live: "Email address copied" },
};

export function CopyEmail({ email, lang }: { email: string; lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const t = text[lang];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard diblokir: alamatnya tetap tampil untuk dipilih manual.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="font-display relative inline-flex min-w-[9.5rem] items-center justify-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 font-bold transition-colors hover:bg-ink hover:text-on-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? t.copied : t.copy}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{copied ? t.live : ""}</span>
    </button>
  );
}
