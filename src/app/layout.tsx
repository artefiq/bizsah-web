import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { site } from "@/site.config";
import "./globals.css";

// Huruf judul. Di-host sendiri saat build, jadi browser pengunjung tidak pernah menghubungi Google.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BizSah: urus izin usaha fesyen & kriya, tanpa bingung",
    template: "%s · BizSah",
  },
  description:
    "Aplikasi iPhone dan iPad untuk pemilik usaha fesyen dan kriya: temukan kode KBLI 2025, ikuti langkah pendaftaran NIB di OSS, siapkan SIINas, dan tanya Sahfi. Dikembangkan bersama BPIFK.",
  openGraph: {
    title: "BizSah",
    description: "Urus izin usaha fesyen & kriya, tanpa bingung. KBLI, NIB dan SIINas dalam satu aplikasi.",
    type: "website",
    siteName: "BizSah",
    locale: "id_ID",
  },
  twitter: { card: "summary_large_image" },
  authors: site.team.map((m) => ({ name: m.fullName, url: m.linkedin ?? m.github })),
  creator: "Tim BizSah",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCF4F4" },
    { media: "(prefers-color-scheme: dark)", color: "#120A0C" },
  ],
};

// Menerapkan tema tersimpan sebelum halaman tampil, supaya tidak berkedip.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
          >
            Langsung ke isi
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
