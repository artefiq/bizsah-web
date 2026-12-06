import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Bagaimana BizSah menangani datamu: data usaha tersimpan di perangkat, akun hanya untuk konsultasi, dan tanpa iklan atau pelacakan.",
};

const toc = [
  ["ringkasan", "Ringkasnya"],
  ["siapa", "Siapa kami"],
  ["perangkat", "Data yang tersimpan di perangkatmu"],
  ["akun", "Akun dan konsultasi dengan mentor"],
  ["statistik", "Statistik Sahfi yang anonim"],
  ["sahfi", "Tanya Sahfi dan Apple Intelligence"],
  ["suara", "Mikrofon dan pengenalan suara"],
  ["notifikasi", "Notifikasi dan pengingat"],
  ["kontak-bpifk", "Email dan WhatsApp ke BPIFK"],
  ["situs", "Situs web ini"],
  ["berbagi", "Berbagi, menjual dan melacak"],
  ["simpan", "Penyimpanan dan keamanan"],
  ["hak", "Hak dan pilihanmu"],
  ["anak", "Anak-anak"],
  ["perubahan", "Perubahan kebijakan ini"],
  ["kontak", "Kontak"],
] as const;

export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  const p = site.partner;
  return (
    <div className="page-glow">
      <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 md:pt-20">
        <Reveal>
          <p className="font-display text-sm font-extrabold tracking-widest text-good uppercase">Kebijakan Privasi</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl">Data usahamu milikmu.</h1>
          <p className="mt-4 text-ink-soft">Berlaku sejak {site.privacyEffectiveDate}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 rounded-[1.75rem] bg-blush p-6 sm:p-8" id="ringkasan">
          <h2 className="font-display text-xl font-extrabold">Ringkasnya</h2>
          <ul className="mt-4 space-y-2.5">
            {[
              "Kamu bisa memakai BizSah tanpa akun. Cerita usaha, KBLI, skala usaha dan progres checklist disimpan di perangkatmu.",
              "Pertanyaan ke Sahfi diproses di perangkat. Kami hanya menerima hitungan anonim jenis topiknya, tanpa isi pertanyaan, nama atau ID perangkat.",
              `Akun hanya diperlukan untuk meminta konsultasi dengan mentor ${p.short}. Untuk itu kami menyimpan nama, email dan isi permintaan konsultasimu. Akun bisa kamu hapus dari aplikasi.`,
              "Tanpa iklan, tanpa pelacakan, dan kami tidak menjual datamu.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-ink">
                <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-good" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <nav aria-label="Di halaman ini" className="mt-10 rounded-3xl border border-card-border bg-surface p-6">
          <p className="font-display font-extrabold">Di halaman ini</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-ink-soft hover:text-ink hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-legal mt-6">
          <h2 id="siapa">Siapa kami</h2>
          <p>
            BizSah (“aplikasi”) adalah aplikasi untuk iPhone dan iPad yang membantu pemilik usaha fesyen dan kriya mengurus perizinan usaha.
            BizSah diterbitkan di App Store oleh <strong>{site.publisher}</strong> dan dibuat oleh tim BizSah (“kami”), bersama {p.short} ({p.full},{" "}
            {p.ministry}). Kebijakan ini berlaku untuk aplikasi dan situs web ini. Ada pertanyaan? Kirim email ke {mail}.
          </p>

          <h2 id="perangkat">Data yang tersimpan di perangkatmu</h2>
          <p>Agar aplikasi bisa bekerja, data berikut disimpan di perangkatmu saja:</p>
          <ul>
            <li>cerita usahamu: produk, kegiatan (membuat atau menjual) dan bahan, serta KBLI yang kamu pilih;</li>
            <li>status NIB dan SIINas-mu, dan skala usaha (mikro, kecil, menengah atau besar);</li>
            <li>progres checklist NIB dan daftar dokumen;</li>
            <li>riwayat percakapan dengan Sahfi;</li>
            <li>pengaturan seperti bahasa, tampilan dan pengingat.</li>
          </ul>
          <p>
            Data ini ikut dalam cadangan (backup) perangkatmu, yang dikelola Apple sesuai pengaturan cadanganmu. Kami tidak bisa melihatnya.
            Menghapus aplikasi akan menghapus data ini. Kalau kamu masuk ke akun, sesi masukmu disimpan di Keychain perangkat.
          </p>

          <h2 id="akun">Akun dan konsultasi dengan mentor</h2>
          <p>
            Untuk mengirim permintaan konsultasi kepada mentor {p.short}, kamu perlu masuk dengan akun Google (atau Apple, bila tersedia). Saat itu
            kami menyimpan data berikut di layanan basis data Supabase milik tim:
          </p>
          <ul>
            <li>
              <strong>Akun:</strong> nama dan alamat email dari akun yang kamu pakai untuk masuk.
            </li>
            <li>
              <strong>Permintaan konsultasi:</strong> jadwal yang kamu pilih, format pertemuan (daring atau di kantor), produk, kegiatan usaha, kode
              KBLI, ringkasan progres checklist-mu, dan pesan yang kamu tulis.
            </li>
            <li>
              <strong>Riwayat konsultasi:</strong> status permintaan (menunggu, diterima, ditolak, dibatalkan), tautan pertemuan dari staf, alasan
              penolakan, dan apakah kamu hadir.
            </li>
            <li>
              <strong>Token notifikasi perangkat</strong>, supaya kami bisa memberi kabar tentang permintaanmu. Token ini dihapus saat kamu keluar
              dari akun.
            </li>
          </ul>
          <p>
            Data ini hanya dipakai untuk mengatur konsultasi dan hanya bisa dibaca olehmu dan staf {p.short} yang menangani konsultasi. Kami tidak
            menyimpan NIK, nomor telepon, dokumen atau omzetmu.
          </p>
          <p>
            Kamu bisa menghapus akun kapan saja dari <strong>Profil › Hapus akun</strong>. Ini menghapus akun, nama, email dan permintaan
            konsultasimu dari server kami. Data usaha di perangkatmu tetap ada.
          </p>

          <h2 id="statistik">Statistik Sahfi yang anonim</h2>
          <p>
            Setiap kali kamu bertanya ke Sahfi, aplikasi mengirim satu hitungan anonim berisi jenis sumber yang dipakai untuk menjawab (KBLI,
            OSS, FAQ, langkah checklist, atau tidak terjawab), dan satu hitungan setiap kali kamu diarahkan ke WhatsApp atau konsultasi. Server
            hanya menyimpan total keseluruhan per jenis. Tidak ada isi pertanyaan, nama, akun, ID perangkat atau waktu pertanyaan yang disimpan.
            Statistik ini membantu {p.short} melihat topik apa yang paling dibutuhkan.
          </p>

          <h2 id="sahfi">Tanya Sahfi dan Apple Intelligence</h2>
          <p>
            Sahfi mencari jawaban dari data KBLI 2025, OSS dan FAQ {p.short} yang ada di dalam aplikasi. Di perangkat dengan Apple Intelligence,
            Sahfi memakai model bahasa Apple yang berjalan di perangkatmu untuk merangkum hasil pencarian itu. Pertanyaanmu tidak dikirim ke kami.
          </p>

          <h2 id="suara">Mikrofon dan pengenalan suara</h2>
          <p>
            Kamu bisa menceritakan usahamu dengan suara, bukan mengetik. Mikrofon hanya dipakai saat tombol mikrofon aktif, dan rekamannya tidak
            disimpan. Suaramu diubah menjadi teks dengan pengenalan suara Apple. Di perangkat tertentu, proses ini dapat dikirim ke Apple dan
            ditangani sesuai{" "}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
              Kebijakan Privasi Apple
            </a>
            ; tidak pernah dikirim ke kami. Kalau tidak mau, cukup ketik saja.
          </p>

          <h2 id="notifikasi">Notifikasi dan pengingat</h2>
          <p>
            Pengingat mingguan dan pengingat jadwal konsultasi dijadwalkan langsung di perangkatmu. Kabar tentang permintaan konsultasi dapat
            dikirim sebagai notifikasi push melalui layanan Apple Push Notification. Kamu bisa mematikan notifikasi di Pengaturan perangkat.
          </p>

          <h2 id="kontak-bpifk">Email dan WhatsApp ke {p.short}</h2>
          <p>
            Aplikasi dapat menyiapkan draf email atau pesan WhatsApp ke {p.short}, misalnya berisi ringkasan checklist-mu. Draf itu dibuka di
            aplikasi Mail atau WhatsApp-mu, dan hanya terkirim kalau kamu sendiri yang mengirimnya. Setelah terkirim, pesan itu ditangani oleh{" "}
            {p.short} dan penyedia layanan tersebut.
          </p>

          <h2 id="situs">Situs web ini</h2>
          <p>
            Situs ini tidak memakai cookie, analitik, iklan atau skrip pelacak, dan tidak punya formulir. Huruf disajikan dari situs ini sendiri.
            Kalau kamu memilih tampilan terang atau gelap, pilihan itu disimpan di browsermu dan tidak dikirim ke kami. Seperti situs web pada
            umumnya, penyedia hosting dapat memproses data teknis seperti alamat IP sebentar untuk menyajikan halaman dan menjaga keamanannya.
          </p>
          <p>
            Kalau kamu mengirim email ke kami, kami menerima alamat email dan isi pesanmu, dan hanya memakainya untuk membalas dan membantumu.
          </p>

          <h2 id="berbagi">Berbagi, menjual dan melacak</h2>
          <p>
            Kami tidak menjual datamu, tidak menampilkan iklan, dan tidak melacakmu di aplikasi atau situs lain. Data konsultasi hanya dibagikan
            kepada staf {p.short} yang menanganinya, dan kepada penyedia layanan yang membantu kami menjalankan aplikasi (Supabase untuk basis
            data, Google dan Apple untuk proses masuk, Apple untuk notifikasi), sebatas yang diperlukan. Kami dapat mengungkapkan data bila
            diwajibkan oleh hukum.
          </p>

          <h2 id="simpan">Penyimpanan dan keamanan</h2>
          <p>
            Data akun dan konsultasi disimpan di Supabase dengan akses yang dibatasi per pengguna: kamu hanya bisa melihat permintaanmu sendiri,
            dan hanya akun staf yang terdaftar yang bisa melihat semua permintaan. Data disimpan selama akunmu ada, dan dihapus saat kamu
            menghapus akun. Tidak ada sistem yang sepenuhnya aman, tetapi kami berusaha melindungi datamu dengan wajar.
          </p>

          <h2 id="hak">Hak dan pilihanmu</h2>
          <p>
            Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu berhak mengakses, memperbaiki dan menghapus data
            pribadimu, serta menarik persetujuanmu. Caranya:
          </p>
          <ul>
            <li>pakai BizSah tanpa masuk ke akun, kalau tidak butuh konsultasi;</li>
            <li>hapus akunmu dari Profil › Hapus akun;</li>
            <li>matikan akses mikrofon atau notifikasi di Pengaturan perangkat;</li>
            <li>hapus aplikasi untuk menghapus data di perangkat;</li>
            <li>atau kirim email ke {mail} untuk permintaan lain terkait datamu.</li>
          </ul>

          <h2 id="anak">Anak-anak</h2>
          <p>
            BizSah ditujukan untuk pemilik usaha dewasa dan tidak dirancang untuk anak-anak. Kami tidak dengan sengaja mengumpulkan data pribadi
            anak. Kalau kamu yakin seorang anak telah mengirim data kepada kami, hubungi kami dan kami akan menghapusnya.
          </p>

          <h2 id="perubahan">Perubahan kebijakan ini</h2>
          <p>
            Kalau cara aplikasi menangani data berubah, kami akan memperbarui halaman ini dan tanggal berlakunya di bagian atas. Perubahan penting
            juga akan disebutkan di catatan pembaruan aplikasi.
          </p>

          <h2 id="kontak">Kontak</h2>
          <p>Pertanyaan tentang kebijakan ini atau tentang datamu: {mail}.</p>
        </div>
      </article>
    </div>
  );
}
