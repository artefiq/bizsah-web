"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";
import { CtaButton } from "./CtaButton";
import { path, stripLang, type Lang } from "@/i18n";

const nav = {
  id: [
    { p: "/", label: "Beranda" },
    { p: "/#fitur", label: "Fitur" },
    { p: "/support", label: "Dukungan" },
    { p: "/privacy", label: "Privasi" },
  ],
  en: [
    { p: "/", label: "Home" },
    { p: "/#fitur", label: "Features" },
    { p: "/support", label: "Support" },
    { p: "/privacy", label: "Privacy" },
  ],
};

function isActive(current: string, p: string) {
  if (p.includes("#")) return false;
  return p === "/" ? current === "/" : current.startsWith(p);
}

/** ID | EN: pindah ke halaman yang sama dalam bahasa lain. */
function LangSwitch({ lang, current, onPick }: { lang: Lang; current: string; onPick?: () => void }) {
  return (
    <div role="group" aria-label={lang === "id" ? "Bahasa" : "Language"} className="flex items-center gap-0.5 rounded-full bg-track p-1 text-xs font-extrabold">
      {(["id", "en"] as const).map((l) => (
        <Link
          key={l}
          href={path(l, current)}
          hrefLang={l}
          lang={l}
          onClick={onPick}
          aria-current={l === lang ? "true" : undefined}
          aria-label={l === "id" ? "Bahasa Indonesia" : "English"}
          className={`font-display grid h-7 min-w-8 place-items-center rounded-full px-2 uppercase transition-colors ${
            l === lang ? "bg-ink text-on-ink" : "text-ink-soft hover:text-ink"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const current = stripLang(usePathname());
  const [open, setOpen] = useState(false);
  const links = nav[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-card-border/60 bg-page/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href={path(lang, "/")} className="font-display flex items-center gap-2.5 text-lg font-extrabold tracking-[-0.01em]" onClick={() => setOpen(false)}>
          <Image src="/brand/app-icon.png" alt="" width={36} height={36} className="rounded-[9px]" priority />
          <span className="hidden min-[400px]:inline">BizSah</span>
        </Link>

        <nav aria-label={lang === "id" ? "Utama" : "Main"} className="ml-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.p}
              href={path(lang, l.p)}
              aria-current={isActive(current, l.p) ? "page" : undefined}
              className={`font-display rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                isActive(current, l.p) ? "bg-blush text-red-text" : "text-ink-soft hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <LangSwitch lang={lang} current={current} />
          <ThemeToggle lang={lang} />
          <div className="hidden lg:block">
            <CtaButton lang={lang} size="sm" short />
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-track md:hidden"
            aria-label={open ? (lang === "id" ? "Tutup menu" : "Close menu") : lang === "id" ? "Buka menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={lang === "id" ? "Utama" : "Main"}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-card-border/60 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((l) => (
                <Link
                  key={l.p}
                  href={path(lang, l.p)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(current, l.p) ? "page" : undefined}
                  className={`font-display rounded-2xl px-4 py-3 text-base font-bold ${isActive(current, l.p) ? "bg-blush text-red-text" : "text-ink-soft"}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
