import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Providers } from "./Providers";
import type { Lang } from "@/i18n";
import "../app/globals.css";

// Huruf judul. Di-host sendiri saat build, jadi browser pengunjung tidak pernah menghubungi Google.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// Menerapkan tema tersimpan sebelum halaman tampil, supaya tidak berkedip.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/** <html> dan <body> yang sama untuk kedua bahasa; tiap bahasa punya root layout sendiri supaya lang benar. */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${jakarta.variable} h-full`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- root layout lives here, not in app/layout */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
          >
            {lang === "id" ? "Langsung ke isi" : "Skip to content"}
          </a>
          <Header lang={lang} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </Providers>
      </body>
    </html>
  );
}
