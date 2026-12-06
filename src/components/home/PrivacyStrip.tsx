import Link from "next/link";
import { Reveal } from "../motion";

const promises = [
  { t: "Usahamu tetap di HP-mu", b: "Cerita usaha, skala usaha dan progres checklist disimpan di perangkat. Yang dikirim hanya yang kamu sertakan saat meminta konsultasi." },
  { t: "Pertanyaanmu tidak dikirim", b: "Sahfi bekerja di perangkat. Yang terkirim hanya hitungan anonim jenis topik, tanpa isi pertanyaan atau identitasmu." },
  { t: "Akun hanya untuk konsultasi", b: "Kamu bisa memakai BizSah tanpa akun. Masuk hanya perlu untuk mengirim permintaan konsultasi, dan akun bisa dihapus dari aplikasi." },
];

export function PrivacyStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
      <Reveal>
        <div className="rounded-[2rem] bg-blush p-8 sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-sm font-extrabold tracking-widest text-good uppercase">Privasi</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl">Data usahamu milikmu.</h2>
            </div>
            <Link
              href="/privasi"
              className="font-display w-fit rounded-full border-2 border-ink px-5 py-2.5 font-bold transition-colors hover:bg-ink hover:text-on-ink"
            >
              Baca kebijakan privasi
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <li className="h-full rounded-3xl bg-surface p-5">
                  <p className="font-display text-lg font-extrabold">{p.t}</p>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{p.b}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
