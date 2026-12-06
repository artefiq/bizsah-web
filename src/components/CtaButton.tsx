import { ctaText, isLive, site } from "@/site.config";
import type { Lang } from "@/i18n";

function AppleGlyph({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.13 1.74-3.15 1.82-3.2-.99-1.45-2.53-1.65-3.08-1.67-1.31-.13-2.56.77-3.22.77-.67 0-1.69-.75-2.78-.73-1.43.02-2.75.83-3.48 2.11-1.49 2.58-.38 6.39 1.07 8.48.71 1.02 1.55 2.17 2.65 2.13 1.07-.04 1.47-.69 2.76-.69 1.28 0 1.65.69 2.78.67 1.15-.02 1.87-1.04 2.57-2.07.81-1.18 1.14-2.33 1.16-2.39-.03-.01-2.22-.85-2.25-3.41zM14.26 6.35c.59-.71.98-1.7.87-2.69-.85.03-1.88.57-2.48 1.28-.55.63-1.03 1.64-.9 2.61.95.07 1.92-.48 2.51-1.2z" />
    </svg>
  );
}

/**
 * Sebelum rilis: lencana "Segera hadir" yang tidak bisa diklik.
 * Setelah `ctaKind: "appstore"` dan `ctaUrl` diisi: tautan ke App Store.
 */
export function CtaButton({ lang, size = "lg", short = false, inverted = false }: { lang: Lang; size?: "sm" | "lg"; short?: boolean; inverted?: boolean }) {
  const sizing = size === "lg" ? "px-7 py-4 text-base sm:text-lg" : "px-4 py-2 text-sm";
  const colours = inverted ? "bg-white text-[#C4001C]" : "bg-brand text-white";
  const t = ctaText(lang);
  const label = short ? t.short : t.label;
  const base = `font-display inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold ${sizing} ${colours}`;

  if (!isLive) {
    return (
      <span
        className={`${base} cursor-default opacity-95`}
        aria-disabled="true"
        title={lang === "id" ? "BizSah belum tersedia di App Store" : "BizSah is not on the App Store yet"}
      >
        <AppleGlyph size={size === "lg" ? 20 : 16} />
        {label}
      </span>
    );
  }
  return (
    <a
      href={site.ctaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} shadow-[0_10px_28px_-8px_rgba(226,0,32,0.55)] transition-transform hover:-translate-y-0.5 active:translate-y-0`}
    >
      <AppleGlyph size={size === "lg" ? 20 : 16} />
      {label}
    </a>
  );
}

/** Tombol plus satu baris keterangan perangkat. */
export function CtaBlock({ lang, inverted = false }: { lang: Lang; inverted?: boolean }) {
  const note = lang === "id" ? `Untuk iPhone & iPad${isLive ? "" : " · Tautan menyusul"}` : `For iPhone & iPad${isLive ? "" : " · Link coming soon"}`;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <CtaButton lang={lang} inverted={inverted} />
      <p className={`text-sm ${inverted ? "text-white/75" : "text-ink-soft"}`}>{note}</p>
    </div>
  );
}
