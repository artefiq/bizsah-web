# Situs BizSah

Situs promosi untuk aplikasi BizSah (iPhone & iPad), dalam Bahasa Indonesia dan Inggris: beranda, dukungan dan kebijakan privasi. Ketiganya adalah URL Marketing, Support dan Privacy Policy di App Store Connect.

| Halaman | Indonesia | Inggris |
| --- | --- | --- |
| Beranda (Marketing URL) | `/` | `/en` |
| Dukungan (Support URL) | `/support` | `/en/support` |
| Kebijakan privasi (Privacy Policy URL) | `/privacy` | `/en/privacy` |

Dibuat dengan Next.js (static export), Tailwind CSS dan Motion. Warna mengikuti aplikasi: merah `#E20020`, pink `#FE6C81`, krem `#FCF4F4`.

## Menjalankan

```bash
npm install
npm run dev
```

`npm run build` menulis situs statis ke `out/`.

## Letak isi

- `src/site.config.ts`: nama penerbit, email, link App Store, URL situs, mitra (BPIFK) dan daftar tim.
- `src/app/(id)/` dan `src/app/(en)/en/`: rute tiap bahasa. Masing-masing punya root layout sendiri supaya `<html lang>` benar; isinya ada di `src/components/pages/`.
- `src/components/pages/PrivacyPage.tsx`: kebijakan privasi dalam dua bahasa. Harus selalu sesuai dengan yang benar-benar dilakukan aplikasi (lihat `README.md` dan `supabase/` di repo aplikasi). Kalau satu bahasa diubah, ubah juga yang lain.
- Teks setiap komponen ada di objek `text = { id, en }` di file komponennya. `src/i18n.ts` membuat path per bahasa.
- `src/content/faq.tsx`: tanya jawab. Yang bertanda `home: true` juga tampil di beranda.
- `src/components/home/`: bagian-bagian beranda.
- `public/screens/`: screenshot aplikasi (WebP, lebar 600 px) dari iOS Simulator, dengan contoh usaha fiktif "batik tulis".
- `public/brand/`: ikon aplikasi, Sahfi dan logo BPIFK.

Untuk mengganti screenshot: ambil dari simulator (`xcrun simctl io booted screenshot x.png`), lalu ubah ke WebP lebar 600 px dengan kualitas sekitar 80. Tidak ada video, supaya situs tetap ringan di Vercel gratis.

## Deploy

Import repo GitHub ini ke Vercel; Next.js terdeteksi otomatis. `vercel.json` mengarahkan URL lama `/dukungan` ke `/support` dan `/privasi` ke `/privacy`.

Lihat [TODO.md](TODO.md) untuk yang masih tersisa.
