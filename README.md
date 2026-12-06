# Situs BizSah

Situs promosi untuk aplikasi BizSah (iPhone & iPad), dalam Bahasa Indonesia: beranda, dukungan (`/dukungan`) dan kebijakan privasi (`/privasi`). Ketiganya adalah URL Marketing, Support dan Privacy Policy di App Store Connect.

Dibuat dengan Next.js (static export), Tailwind CSS dan Motion. Warna mengikuti aplikasi: merah `#E20020`, pink `#FE6C81`, krem `#FCF4F4`.

## Menjalankan

```bash
npm install
npm run dev
```

`npm run build` menulis situs statis ke `out/`.

## Letak isi

- `src/site.config.ts`: nama penerbit, email, link App Store, URL situs, mitra (BPIFK) dan daftar tim.
- `src/app/privasi/page.tsx`: kebijakan privasi. Harus selalu sesuai dengan yang benar-benar dilakukan aplikasi (lihat `README.md` dan `supabase/` di repo aplikasi).
- `src/content/faq.tsx`: tanya jawab. Yang bertanda `home: true` juga tampil di beranda.
- `src/components/home/`: bagian-bagian beranda.
- `public/screens/`: screenshot aplikasi (WebP, lebar 600 px) dari iOS Simulator, dengan contoh usaha fiktif "batik tulis".
- `public/brand/`: ikon aplikasi, Sahfi dan logo BPIFK.

Untuk mengganti screenshot: ambil dari simulator (`xcrun simctl io booted screenshot x.png`), lalu ubah ke WebP lebar 600 px dengan kualitas sekitar 80. Tidak ada video, supaya situs tetap ringan di Vercel gratis.

## Deploy

Import repo GitHub ini ke Vercel; Next.js terdeteksi otomatis. `vercel.json` mengarahkan `/support` ke `/dukungan` dan `/privacy` ke `/privasi`.

Lihat [TODO.md](TODO.md) untuk yang masih tersisa.
