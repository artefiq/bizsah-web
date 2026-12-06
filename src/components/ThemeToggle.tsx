"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/i18n";

type Choice = "system" | "light" | "dark";
const EVENT = "themechange";

function read(): Choice {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function apply(choice: Choice) {
  const root = document.documentElement;
  try {
    if (choice === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", choice);
  } catch {}
  if (choice === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", choice);
  window.dispatchEvent(new Event(EVENT));
}

const labels = {
  id: { group: "Tampilan", system: "Ikuti tampilan sistem", light: "Tampilan terang", dark: "Tampilan gelap" },
  en: { group: "Appearance", system: "Match system appearance", light: "Light appearance", dark: "Dark appearance" },
};

const icons: Record<Choice, React.ReactNode> = {
  system: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  ),
  light: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  dark: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </svg>
  ),
};

/** Sistem / Terang / Gelap. Pilihan disimpan di browser ini saja dan tidak dikirim ke mana pun. */
export function ThemeToggle({ lang }: { lang: Lang }) {
  const choice = useSyncExternalStore(subscribe, read, () => "system" as Choice);
  const t = labels[lang];
  return (
    <div role="radiogroup" aria-label={t.group} className="flex items-center gap-0.5 rounded-full bg-track p-1">
      {(["system", "light", "dark"] as const).map((value) => {
        const on = choice === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={t[value]}
            title={t[value]}
            onClick={() => apply(value)}
            className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${on ? "bg-ink text-on-ink" : "text-ink-soft hover:text-ink"}`}
          >
            {icons[value]}
          </button>
        );
      })}
    </div>
  );
}
