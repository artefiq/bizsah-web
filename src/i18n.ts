/** Bahasa Indonesia ada di /, bahasa Inggris di /en. Path halamannya sama: /support dan /en/support. */
export type Lang = "id" | "en";

export const langs: Lang[] = ["id", "en"];

/** Path untuk sebuah halaman dalam bahasa tertentu: path("en", "/privacy") → "/en/privacy". */
export function path(lang: Lang, p: string) {
  if (lang === "id") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

/** Path tanpa awalan bahasa: "/en/privacy" → "/privacy". */
export function stripLang(pathname: string) {
  const p = pathname.replace(/\/$/, "") || "/";
  if (p === "/en") return "/";
  return p.startsWith("/en/") ? p.slice(3) : p;
}

export function langOf(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}
