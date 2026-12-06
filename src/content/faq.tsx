import Link from "next/link";
import { site } from "@/site.config";
import { path, type Lang } from "@/i18n";

export type Faq = { q: string; a: React.ReactNode; home?: boolean };

const linkClass = "font-semibold text-red-text underline underline-offset-2";
const mail = (
  <a href={`mailto:${site.email}`} className={linkClass}>
    {site.email}
  </a>
);

const id: Faq[] = [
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
        <Link href={path("id", "/privacy")} className={linkClass}>
          kebijakan privasi
        </Link>
        .
      </>
    ),
  },
];

const en: Faq[] = [
  {
    home: true,
    q: "Who is BizSah for?",
    a: "For fashion and craft business owners in Indonesia, such as batik, clothing, bags, shoes, jewellery, woodwork and rattan, who want to get an NIB or register with SIINas. Whether you make your products yourself or only sell them.",
  },
  {
    home: true,
    q: "Can BizSah get an NIB for me?",
    a: "No. You still register your NIB yourself in OSS. BizSah helps you choose a KBLI code, shows the steps and documents to prepare, and answers questions with their sources.",
  },
  {
    home: true,
    q: "Can I rely on Sahfi's answers as legal advice?",
    a: "Sahfi is a research aid, not legal advice. Every answer shows the passages it came from (KBLI 2025, OSS, or the BPIFK Klinik SiniBisa FAQ). For important decisions, check the latest official sources or talk to a BPIFK mentor.",
  },
  {
    q: "Is the app in English?",
    a: "Yes. The app is in Indonesian by default, and you can switch it to English in Settings. Official KBLI, OSS and FAQ text always stays in Indonesian, because that is the legal wording.",
  },
  {
    q: "Which devices are supported?",
    a: "iPhone and iPad. Sahfi's AI-written summaries only appear on devices that support Apple Intelligence. On other devices, Sahfi still shows the relevant source passages.",
  },
  {
    q: "Do I need an account?",
    a: "Not for Code Finder, the checklists, Ask Sahfi, the SIINas guide or the glossary. An account is only needed to send a consultation request to a mentor. Sign in with Google from the Profile menu.",
  },
  {
    q: "How do I book a consultation with a BPIFK mentor?",
    a: "Open Consult with mentor on Home, pick a free 30-minute slot, and send the request. BPIFK staff will accept it (with a meeting link) or decline it. You can cancel or move the request in the app.",
  },
  {
    q: "The suggested KBLI code doesn't fit. What now?",
    a: "Swipe to see other suggestions, or tap Choose your own KBLI to search the KBLI 2025 list. You can also change your KBLI at any time from Home.",
  },
  {
    q: "What happens to my data if I delete the app?",
    a: "Your business details and checklist progress are stored only on your device, so they are deleted with the app. If you signed in for a consultation, first delete your account from Profile › Delete account to remove your name, email and consultation requests from our server.",
  },
  {
    q: "How do I report a problem or send feedback?",
    a: (
      <>
        Email {mail}. Tell us your iPhone or iPad model and iOS version, and attach a screenshot if you can. For questions about licensing your
        business, use Ask Sahfi or Consult with mentor in the app. Wondering what happens to your data? Read the{" "}
        <Link href={path("en", "/privacy")} className={linkClass}>
          privacy policy
        </Link>
        .
      </>
    ),
  },
];

export const faqs: Record<Lang, Faq[]> = { id, en };
