import Link from "next/link";
import { site } from "@/site.config";

export type Faq = { q: string; a: React.ReactNode; home?: boolean };

const mail = (
  <a href={`mailto:${site.email}`} className="font-semibold text-red-text underline underline-offset-2">
    {site.email}
  </a>
);

export const faqs: Faq[] = [
  {
    home: true,
    q: "BizSah itu untuk siapa?",
    a: "Untuk pemilik usaha fesyen dan kriya di Indonesia, misalnya batik, pakaian, tas, sepatu, perhiasan, kerajinan kayu dan rotan, yang ingin mengurus NIB atau SIINas. Baik yang membuat produk sendiri maupun yang hanya menjualnya.",
  },
  {
    home: true,
    q: "Apakah BizSah bisa membuatkan NIB untukku?",
    a: "Tidak. NIB tetap kamu daftarkan sendiri di OSS. BizSah membantumu memilih KBLI, menunjukkan langkah dan dokumen yang perlu disiapkan, serta menjawab pertanyaan dengan sumbernya.",
  },
  {
    home: true,
    q: "Apakah jawaban Sahfi bisa dijadikan pegangan hukum?",
    a: "Sahfi adalah alat bantu riset, bukan nasihat hukum. Setiap jawaban menampilkan kutipan sumbernya (KBLI 2025, OSS, atau FAQ Klinik SiniBisa BPIFK). Untuk keputusan penting, periksa ke sumber resmi terbaru atau konsultasikan dengan mentor BPIFK.",
  },
  {
    q: "Perangkat apa yang didukung?",
    a: "iPhone dan iPad. Ringkasan jawaban Sahfi yang dibuat AI hanya muncul di perangkat yang mendukung Apple Intelligence. Di perangkat lain, Sahfi tetap menampilkan kutipan sumber yang relevan.",
  },
  {
    q: "Apakah aku perlu membuat akun?",
    a: "Tidak untuk memakai Code Finder, checklist, Tanya Sahfi, panduan SIINas dan glosarium. Akun hanya diperlukan untuk mengirim permintaan konsultasi dengan mentor. Masuk dari menu Profil dengan akun Google.",
  },
  {
    q: "Bagaimana cara konsultasi dengan mentor BPIFK?",
    a: "Buka Konsultasi dengan mentor di Beranda, pilih jadwal 30 menit yang masih kosong, lalu kirim permintaan. Staf BPIFK akan menerima (dengan tautan pertemuan) atau menolaknya. Kamu bisa membatalkan atau memindahkan jadwal dari aplikasi.",
  },
  {
    q: "KBLI yang disarankan tidak cocok. Bagaimana?",
    a: "Geser untuk melihat saran lain, atau ketuk Pilih KBLI sendiri untuk mencari dari daftar KBLI 2025. Kamu juga bisa mengubah KBLI kapan saja dari Beranda.",
  },
  {
    q: "Apa yang terjadi pada dataku kalau aplikasinya dihapus?",
    a: "Data usaha dan progres checklist hanya tersimpan di perangkatmu, jadi ikut terhapus bersama aplikasi. Kalau kamu pernah masuk untuk konsultasi, hapus akunmu dulu dari menu Profil › Hapus akun untuk menghapus nama, email dan permintaan konsultasimu dari server kami.",
  },
  {
    q: "Bagaimana cara melaporkan masalah atau memberi masukan?",
    a: (
      <>
        Kirim email ke {mail}. Sebutkan model iPhone/iPad dan versi iOS-mu, dan lampirkan tangkapan layar kalau ada. Untuk pertanyaan seputar
        perizinan usahamu, gunakan Tanya Sahfi atau Konsultasi dengan mentor di aplikasi. Penasaran apa yang terjadi pada datamu? Baca{" "}
        <Link href="/privasi" className="font-semibold text-red-text underline underline-offset-2">
          kebijakan privasi
        </Link>
        .
      </>
    ),
  },
];
