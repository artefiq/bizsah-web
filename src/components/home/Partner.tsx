import Image from "next/image";
import { site } from "@/site.config";
import { Reveal } from "../motion";

export function Partner() {
  const p = site.partner;
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28">
      <Reveal className="grid items-center gap-8 rounded-[2rem] border border-card-border bg-surface p-8 sm:p-12 md:grid-cols-[auto_1fr] md:gap-12">
        <div className="w-fit rounded-3xl bg-white p-6 ring-1 ring-card-border">
          <Image src="/brand/bpifk.png" alt={`Logo ${p.short}`} width={1177} height={605} className="h-16 w-auto sm:h-20" />
        </div>
        <div>
          <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">Bersama {p.short}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl">Dibangun bersama yang setiap hari mendampingi pelaku usaha.</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            BizSah dikembangkan bersama {p.short} ({p.full}, dulu {p.formerly}), {p.ministry}. Isi FAQ dan panduan SIINas di aplikasi berasal
            dari Klinik SiniBisa {p.short}, dan konsultasi di aplikasi terhubung langsung ke staf mereka.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
