import Image from "next/image";
import { site } from "@/site.config";
import { Reveal } from "../motion";
import type { Lang } from "@/i18n";

export function Partner({ lang }: { lang: Lang }) {
  const p = site.partner;
  const t =
    lang === "id"
      ? {
          eyebrow: `Bersama ${p.short}`,
          title: "Dibangun bersama yang setiap hari mendampingi pelaku usaha.",
          body: `BizSah dikembangkan bersama ${p.short} (${p.full}, dulu ${p.formerly}), ${p.ministry.id}. Isi FAQ dan panduan SIINas di aplikasi berasal dari Klinik SiniBisa ${p.short}, dan konsultasi di aplikasi terhubung langsung ke staf mereka.`,
        }
      : {
          eyebrow: `With ${p.short}`,
          title: "Built with the people who support business owners every day.",
          body: `BizSah was built with ${p.short} (${p.full}, formerly ${p.formerly}), part of ${p.ministry.en}. The FAQ and SIINas guide in the app come from the ${p.short} Klinik SiniBisa, and consultations in the app go straight to their staff.`,
        };
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28">
      <Reveal className="grid items-center gap-8 rounded-[2rem] border border-card-border bg-surface p-8 sm:p-12 md:grid-cols-[auto_1fr] md:gap-12">
        <div className="w-fit rounded-3xl bg-white p-6 ring-1 ring-card-border">
          <Image src="/brand/bpifk.png" alt={`${lang === "id" ? "Logo" : "Logo of"} ${p.short}`} width={1177} height={605} className="h-16 w-auto sm:h-20" />
        </div>
        <div>
          <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl">{t.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.body}</p>
        </div>
      </Reveal>
    </section>
  );
}
