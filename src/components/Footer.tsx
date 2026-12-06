import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="border-t border-card-border/70 bg-page">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-sm items-start gap-3">
          <Image src="/brand/app-icon.png" alt="" width={44} height={44} className="rounded-[11px]" />
          <div>
            <p className="font-display text-lg font-extrabold">BizSah</p>
            <p className="text-sm text-ink-soft">Dibuat oleh tim BizSah, bersama {site.partner.short}.</p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:flex sm:flex-wrap sm:gap-6">
          <Link href="/dukungan" className="font-semibold hover:underline">Dukungan</Link>
          <Link href="/privasi" className="font-semibold hover:underline">Kebijakan Privasi</Link>
          <a href={site.appleEulaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
            Ketentuan Penggunaan (EULA Apple)
          </a>
          <a href={`mailto:${site.email}`} className="font-semibold break-all hover:underline">{site.email}</a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl space-y-2 px-4 pb-8 text-xs leading-relaxed text-ink-soft sm:px-6">
        <p>
          BizSah adalah alat bantu, bukan nasihat hukum. Informasi di aplikasi bersumber dari KBLI 2025, OSS dan FAQ {site.partner.short}.
          Selalu periksa ke sumber resmi terbaru dan instansi yang berwenang.
        </p>
        <p>© {site.copyrightYear} {site.publisher}. Apple, iPhone, iPad dan App Store adalah merek dagang Apple Inc.</p>
      </div>
    </footer>
  );
}
