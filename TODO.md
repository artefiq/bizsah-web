# Nanti

Hal yang sengaja ditunda. Sebagian besar nilainya ada di `src/site.config.ts`.

- [ ] **Rilis di App Store**: isi `ctaUrl` dengan link App Store dan ubah `ctaKind` menjadi `"appstore"`. Tombol "Segera hadir" otomatis berubah jadi "Unduh di App Store". Kalimat di CTA penutup (`src/components/pages/HomePage.tsx`) ikut berubah.
- [ ] **Nama penjual**: pastikan nama seller di App Store Connect. Sementara "Brandon Jones" (`publisher`).
- [ ] **Izin logo BPIFK**: izin sudah diberikan secara lisan. Minta konfirmasi tertulis (email cukup) dan simpan.
- [x] **Nama lengkap BPIFK**: "Balai Pemberdayaan Industri Fesyen dan Kriya", sama dengan footer di aplikasi (`partner.full`).
- [ ] **Domain sendiri**: arahkan ke proyek Vercel, ubah `url` di `src/site.config.ts`, lalu perbarui URL Privacy Policy, Support dan Marketing di App Store Connect.
- [ ] **Sign in with Apple dan notifikasi push**: belum aktif di aplikasi. Saat push aktif, tambahkan lagi baris token notifikasi perangkat di bagian "Akun" kebijakan privasi (sudah dihapus untuk 1.0). Periksa juga FAQ "Apakah aku perlu membuat akun?" dan bagian "Akun" serta "Notifikasi" di kebijakan privasi, dalam kedua bahasa.
- [ ] **Peran tim**: periksa peran dan deskripsi setiap anggota di `team`.
