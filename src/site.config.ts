// Semua yang berubah saat ada detail yang berubah ada di sini.
// Lihat TODO.md untuk nilai yang masih perlu dipastikan.

export type TeamMember = {
  /** Nama panggilan; judul kartu. */
  name: string;
  /** Tampil di bawah judul dan di metadata halaman. */
  fullName: string;
  role: string;
  blurb: string;
  /** Path di /public. */
  avatar: string;
  linkedin?: string;
  github?: string;
};

export const site = {
  appName: "BizSah",
  /** Nama penjual (seller) di App Store. Harus sama persis dengan App Store Connect. */
  publisher: "Brandon Jones",
  email: "bizsah.legal@gmail.com",
  /** URL publik situs ini, dipakai untuk pratinjau tautan. Ganti saat domain sendiri sudah aktif. */
  url: "https://bizsah-web.vercel.app",
  /** Saat rilis: isi dengan link App Store dan ubah `ctaKind` menjadi "appstore". */
  ctaUrl: "",
  ctaKind: "soon" as "soon" | "appstore",
  privacyEffectiveDate: "6 Desember 2026",
  copyrightYear: 2026,
  partner: {
    short: "BPIFK",
    /** Nama lengkap mitra. */
    full: "Balai Pengembangan Industri Fesyen dan Kriya",
    formerly: "BCIC",
    ministry: "Kementerian Perindustrian",
  },
  /** Kosongkan untuk menyembunyikan bagian tim. Ikon tautan hanya muncul kalau diisi. */
  team: [
    {
      name: "Aline",
      fullName: "Agatha Paskaline",
      role: "Design lead",
      blurb: "Desain dan memimpin tim desain",
      avatar: "/team/aline.png",
      linkedin: "https://www.linkedin.com/in/agatha-paskaline/",
    },
    {
      name: "Adi",
      fullName: "Adi Artha Wibawa",
      role: "UI/UX designer",
      blurb: "Antarmuka dan pengalaman pengguna",
      avatar: "/team/adi.png",
      linkedin: "https://www.linkedin.com/in/adi-artha-wibawa/",
    },
    {
      name: "Ryan",
      fullName: "Ida Bagus Putu Ryan Paramasatya Putra",
      role: "Developer",
      blurb: "Pengembangan aplikasi",
      avatar: "/team/ryan.png",
      linkedin: "https://www.linkedin.com/in/ida-bagus-putu-ryan-paramasatya-putra-414913250/",
      github: "https://github.com/GustuRyan",
    },
    {
      name: "Taufiq",
      fullName: "Ahmad Taufiq Hidayat",
      role: "Developer",
      blurb: "Pengembangan aplikasi dan Sahfi",
      avatar: "/team/taufiq.png",
      linkedin: "https://www.linkedin.com/in/ataufiqh/",
      github: "https://github.com/artefiq",
    },
    {
      name: "Brandon",
      fullName: "Brandon M. Jones",
      role: "PM & lead developer",
      blurb: "Manajemen proyek dan aplikasi",
      avatar: "/team/brandon.png",
      linkedin: "https://www.linkedin.com/in/letsgobjones/",
      github: "https://github.com/letsgobjones",
    },
  ] as TeamMember[],
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};

export const isLive = site.ctaKind === "appstore" && site.ctaUrl !== "";
export const ctaLabel = isLive ? "Unduh di App Store" : "Segera hadir di App Store";
export const ctaShort = isLive ? "Unduh" : "Segera hadir";
