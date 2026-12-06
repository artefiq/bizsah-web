import { PhoneShot } from "../PhoneShot";
import { SectionHead } from "../Eyebrow";
import { Reveal } from "../motion";

const main = [
  {
    shot: "kbli",
    shotLabel: "Saran KBLI 2025 di BizSah: 13133 Industri Kain Batik, dengan sumber KBLI 2025 BPS",
    tag: "Code Finder",
    title: "Kode KBLI yang cocok, dari ceritamu sendiri.",
    body: "Ketik atau ucapkan produkmu. Code Finder membaca kata kerjanya (buat atau jual) dan mencocokkannya dengan judul KBLI 2025, memakai daftar istilah fesyen dan kriya. Tidak menebak dengan AI: aturannya tetap dan bisa diperiksa.",
    points: ["Saran utama plus pilihan lain", "Bisa memilih KBLI sendiri", "Setiap kode menampilkan sumbernya"],
  },
  {
    shot: "nib",
    shotLabel: "Checklist pendaftaran NIB di BizSah: progres, Bagikan ke mentor, dan daftar langkah",
    tag: "Checklist NIB & dokumen",
    title: "Tahu langkah berikutnya, tanpa menebak.",
    body: "Langkah pendaftaran NIB di OSS disusun dari data OSS untuk KBLI dan skala usahamu: akun, data pelaku usaha, kegiatan usaha, sampai persyaratan dan kewajiban. Ada juga daftar dokumen yang perlu disiapkan.",
    points: ["Progres tersimpan di HP-mu", "Bisa dibagikan ke mentor", "Pengingat mingguan, kalau kamu mau"],
  },
  {
    shot: "sahfi",
    shotLabel: "Tanya Sahfi di BizSah: jawaban tentang persiapan NIB dengan sumber",
    tag: "Tanya Sahfi",
    title: "Tanya apa saja, jawabannya ada sumbernya.",
    body: "Sahfi mencari dulu di KBLI 2025, data OSS dan FAQ Klinik SiniBisa BPIFK, lalu menampilkan kutipan yang dipakai. Di perangkat dengan Apple Intelligence, Sahfi menambahkan ringkasan yang dibuat di perangkatmu sendiri.",
    points: ["Pertanyaan siap ketuk untuk NIB dan SIINas", "Kalau Sahfi tidak bisa menjawab, kamu diarahkan ke staf BPIFK", "Hanya alat bantu riset, bukan nasihat hukum"],
  },
];

const more = [
  { t: "Panduan SIINas", b: "Untuk kamu yang memproduksi sendiri: teks FAQ BPIFK apa adanya, lengkap dengan sumbernya." },
  { t: "Konsultasi dengan mentor", b: "Pilih jadwal 30 menit dari jam kerja staf BPIFK dan kirim permintaan. Masuk dengan akun Google untuk mengirimnya." },
  { t: "Glosarium", b: "Istilah perizinan seperti NIB, PB-UMKU dan SIINas, dijelaskan dalam Bahasa Indonesia dan Inggris." },
  { t: "Bahasa & tampilan", b: "Bahasa Indonesia atau Inggris, tampilan terang atau gelap. Teks resmi KBLI dan OSS tetap berbahasa Indonesia." },
];

export function Features() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6 md:py-28">
      <SectionHead eyebrow="Fitur" title="Semua yang kamu perlukan untuk mulai legal." />

      <div className="mt-16 space-y-24 md:space-y-32">
        {main.map((f, i) => (
          <div key={f.tag} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <Reveal className="mx-auto w-[min(68vw,280px)]">
              <div className="relative">
                <div aria-hidden className="absolute -inset-10 -z-10 rounded-full" style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }} />
                <PhoneShot name={f.shot} label={f.shotLabel} />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">{f.tag}</p>
              <h3 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.01em] sm:text-4xl">{f.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{f.body}</p>
              <ul className="mt-6 space-y-2.5">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush text-red-text">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>

      <ul className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {more.map((m, i) => (
          <Reveal key={m.t} delay={i * 0.08}>
            <li className="h-full rounded-3xl border border-card-border bg-surface p-5">
              <p className="font-display text-lg font-extrabold">{m.t}</p>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{m.b}</p>
            </li>
          </Reveal>
        ))}
      </ul>

      <Reveal>
        <p className="mt-8 rounded-2xl bg-blush px-5 py-4 text-sm leading-relaxed text-ink-soft">
          <strong className="text-ink">Catatan:</strong> BizSah adalah alat bantu, bukan nasihat hukum. Semua teks hukum di aplikasi berasal dari
          KBLI 2025, OSS dan FAQ BPIFK, dan selalu menyebut sumbernya. Periksa ke sumber resmi terbaru sebelum mengambil keputusan.
        </p>
      </Reveal>
    </section>
  );
}
