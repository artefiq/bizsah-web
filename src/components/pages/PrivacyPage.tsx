import { Reveal } from "@/components/motion";
import { site } from "@/site.config";
import type { Lang } from "@/i18n";

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
const p = site.partner;
const applePrivacy = (label: string) => (
  <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const id = {
  eyebrow: "Kebijakan Privasi",
  title: "Data usahamu milikmu.",
  effective: `Berlaku sejak ${site.privacyEffectiveDate.id}`,
  summaryTitle: "Ringkasnya",
  onPage: "Di halaman ini",
  summary: [
    "Kamu bisa memakai BizSah tanpa akun. Cerita usaha, KBLI, skala usaha dan progres checklist disimpan di perangkatmu.",
    "Pertanyaan ke Sahfi diproses di perangkat. Kami hanya menerima hitungan anonim jenis topiknya, tanpa isi pertanyaan, nama atau ID perangkat.",
    `Akun hanya diperlukan untuk meminta konsultasi dengan mentor ${p.short}. Untuk itu kami menyimpan nama, email dan isi permintaan konsultasimu. Akun bisa kamu hapus dari aplikasi.`,
    "Tanpa iklan, tanpa pelacakan, dan kami tidak menjual datamu.",
  ],
  toc: [
    ["siapa", "Siapa kami"],
    ["perangkat", "Data yang tersimpan di perangkatmu"],
    ["akun", "Akun dan konsultasi dengan mentor"],
    ["statistik", "Statistik Sahfi yang anonim"],
    ["sahfi", "Tanya Sahfi dan Apple Intelligence"],
    ["suara", "Mikrofon dan pengenalan suara"],
    ["notifikasi", "Notifikasi dan pengingat"],
    ["kontak-bpifk", `Email dan WhatsApp ke ${p.short}`],
    ["situs", "Situs web ini"],
    ["berbagi", "Berbagi, menjual dan melacak"],
    ["simpan", "Penyimpanan dan keamanan"],
    ["hak", "Hak dan pilihanmu"],
    ["anak", "Anak-anak"],
    ["perubahan", "Perubahan kebijakan ini"],
    ["kontak", "Kontak"],
  ],
  body: {
    siapa: (
      <p>
        BizSah (“aplikasi”) adalah aplikasi untuk iPhone dan iPad yang membantu pemilik usaha fesyen dan kriya mengurus perizinan usaha. BizSah
        diterbitkan di App Store oleh <strong>{site.publisher}</strong> dan dibuat oleh tim BizSah (“kami”), bersama {p.short} ({p.full},{" "}
        {p.ministry.id}). Kebijakan ini berlaku untuk aplikasi dan situs web ini. Ada pertanyaan? Kirim email ke {mail}.
      </p>
    ),
    perangkat: (
      <>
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
      </>
    ),
    akun: (
      <>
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
            <strong>Token notifikasi perangkat</strong>, supaya kami bisa memberi kabar tentang permintaanmu. Token ini dihapus saat kamu keluar dari
            akun.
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
      </>
    ),
    statistik: (
      <p>
        Setiap kali kamu bertanya ke Sahfi, aplikasi mengirim satu hitungan anonim berisi jenis sumber yang dipakai untuk menjawab (KBLI, OSS,
        FAQ, langkah checklist, atau tidak terjawab), dan satu hitungan setiap kali kamu diarahkan ke WhatsApp atau konsultasi. Server hanya
        menyimpan total keseluruhan per jenis. Tidak ada isi pertanyaan, nama, akun, ID perangkat atau waktu pertanyaan yang disimpan. Statistik
        ini membantu {p.short} melihat topik apa yang paling dibutuhkan.
      </p>
    ),
    sahfi: (
      <p>
        Sahfi mencari jawaban dari data KBLI 2025, OSS dan FAQ {p.short} yang ada di dalam aplikasi. Di perangkat dengan Apple Intelligence, Sahfi
        memakai model bahasa Apple yang berjalan di perangkatmu untuk merangkum hasil pencarian itu. Pertanyaanmu tidak dikirim ke kami.
      </p>
    ),
    suara: (
      <p>
        Kamu bisa menceritakan usahamu dengan suara, bukan mengetik. Mikrofon hanya dipakai saat tombol mikrofon aktif, dan rekamannya tidak
        disimpan. Suaramu diubah menjadi teks dengan pengenalan suara Apple. Di perangkat tertentu, proses ini dapat dikirim ke Apple dan ditangani
        sesuai {applePrivacy("Kebijakan Privasi Apple")}; tidak pernah dikirim ke kami. Kalau tidak mau, cukup ketik saja.
      </p>
    ),
    notifikasi: (
      <p>
        Pengingat mingguan dan pengingat jadwal konsultasi dijadwalkan langsung di perangkatmu. Kabar tentang permintaan konsultasi dapat dikirim
        sebagai notifikasi push melalui layanan Apple Push Notification. Kamu bisa mematikan notifikasi di Pengaturan perangkat.
      </p>
    ),
    "kontak-bpifk": (
      <p>
        Aplikasi dapat menyiapkan draf email atau pesan WhatsApp ke {p.short}, misalnya berisi ringkasan checklist-mu. Draf itu dibuka di aplikasi
        Mail atau WhatsApp-mu, dan hanya terkirim kalau kamu sendiri yang mengirimnya. Setelah terkirim, pesan itu ditangani oleh {p.short} dan
        penyedia layanan tersebut.
      </p>
    ),
    situs: (
      <>
        <p>
          Situs ini tidak memakai cookie, analitik, iklan atau skrip pelacak, dan tidak punya formulir. Huruf disajikan dari situs ini sendiri.
          Pilihan bahasa ada di alamat halaman. Kalau kamu memilih tampilan terang atau gelap, pilihan itu disimpan di browsermu dan tidak dikirim
          ke kami. Seperti situs web pada umumnya, penyedia hosting dapat memproses data teknis seperti alamat IP sebentar untuk menyajikan halaman
          dan menjaga keamanannya.
        </p>
        <p>Kalau kamu mengirim email ke kami, kami menerima alamat email dan isi pesanmu, dan hanya memakainya untuk membalas dan membantumu.</p>
      </>
    ),
    berbagi: (
      <p>
        Kami tidak menjual datamu, tidak menampilkan iklan, dan tidak melacakmu di aplikasi atau situs lain. Data konsultasi hanya dibagikan kepada
        staf {p.short} yang menanganinya, dan kepada penyedia layanan yang membantu kami menjalankan aplikasi (Supabase untuk basis data, Google
        dan Apple untuk proses masuk, Apple untuk notifikasi), sebatas yang diperlukan. Kami dapat mengungkapkan data bila diwajibkan oleh hukum.
      </p>
    ),
    simpan: (
      <p>
        Data akun dan konsultasi disimpan di Supabase dengan akses yang dibatasi per pengguna: kamu hanya bisa melihat permintaanmu sendiri, dan
        hanya akun staf yang terdaftar yang bisa melihat semua permintaan. Data disimpan selama akunmu ada, dan dihapus saat kamu menghapus akun.
        Tidak ada sistem yang sepenuhnya aman, tetapi kami berusaha melindungi datamu dengan wajar.
      </p>
    ),
    hak: (
      <>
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
      </>
    ),
    anak: (
      <p>
        BizSah ditujukan untuk pemilik usaha dewasa dan tidak dirancang untuk anak-anak. Kami tidak dengan sengaja mengumpulkan data pribadi anak.
        Kalau kamu yakin seorang anak telah mengirim data kepada kami, hubungi kami dan kami akan menghapusnya.
      </p>
    ),
    perubahan: (
      <p>
        Kalau cara aplikasi menangani data berubah, kami akan memperbarui halaman ini dan tanggal berlakunya di bagian atas. Perubahan penting juga
        akan disebutkan di catatan pembaruan aplikasi.
      </p>
    ),
    kontak: <p>Pertanyaan tentang kebijakan ini atau tentang datamu: {mail}.</p>,
  } as Record<string, React.ReactNode>,
};

const en: typeof id = {
  eyebrow: "Privacy Policy",
  title: "Your business data is yours.",
  effective: `Effective ${site.privacyEffectiveDate.en}`,
  summaryTitle: "In short",
  onPage: "On this page",
  summary: [
    "You can use BizSah without an account. Your business story, KBLI code, business size and checklist progress are stored on your device.",
    "Questions to Sahfi are processed on your device. We only receive an anonymous count of the topic type, with no question text, name or device ID.",
    `An account is only needed to request a consultation with a ${p.short} mentor. For that, we store your name, email and the details of your consultation request. You can delete your account in the app.`,
    "No ads, no tracking, and we do not sell your data.",
  ],
  toc: [
    ["who", "Who we are"],
    ["device", "Data stored on your device"],
    ["account", "Accounts and mentor consultations"],
    ["stats", "Anonymous Sahfi statistics"],
    ["sahfi", "Ask Sahfi and Apple Intelligence"],
    ["speech", "Microphone and speech recognition"],
    ["notifications", "Notifications and reminders"],
    ["contact-bpifk", `Email and WhatsApp to ${p.short}`],
    ["website", "This website"],
    ["sharing", "Sharing, selling and tracking"],
    ["storage", "Storage and security"],
    ["rights", "Your rights and choices"],
    ["children", "Children"],
    ["changes", "Changes to this policy"],
    ["contact", "Contact"],
  ],
  body: {
    who: (
      <p>
        BizSah (“the app”) is an iPhone and iPad app that helps fashion and craft business owners in Indonesia get their business licences in
        order. BizSah is published on the App Store by <strong>{site.publisher}</strong> and built by the BizSah team (“we”, “us”), together with{" "}
        {p.short} ({p.full}, the Fashion and Craft Industry Development Center under {p.ministry.en}). This policy covers the app and this website.
        Questions? Email {mail}.
      </p>
    ),
    device: (
      <>
        <p>For the app to work, the following data is stored only on your device:</p>
        <ul>
          <li>your business story: products, activity (making or selling) and materials, and the KBLI code you chose;</li>
          <li>your NIB and SIINas status, and your business size (micro, small, medium or large);</li>
          <li>your NIB checklist progress and document list;</li>
          <li>your conversation history with Sahfi;</li>
          <li>settings such as language, appearance and reminders.</li>
        </ul>
        <p>
          This data is included in your device backups, which Apple manages according to your backup settings. We cannot see it. Deleting the app
          deletes this data. If you sign in, your sign-in session is stored in your device&apos;s Keychain.
        </p>
      </>
    ),
    account: (
      <>
        <p>
          To send a consultation request to a {p.short} mentor, you need to sign in with a Google account (or Apple, when available). We then store
          the following in the team&apos;s Supabase database:
        </p>
        <ul>
          <li>
            <strong>Account:</strong> the name and email address of the account you sign in with.
          </li>
          <li>
            <strong>Consultation requests:</strong> the time slot you chose, the meeting format (online or at the office), your product, business
            activity, KBLI code, a summary of your checklist progress, and the message you write.
          </li>
          <li>
            <strong>Consultation history:</strong> the request status (pending, accepted, declined, cancelled), the meeting link from staff, the
            reason for declining, and whether you attended.
          </li>
          <li>
            <strong>Device notification token</strong>, so we can update you about your requests. This token is removed when you sign out.
          </li>
        </ul>
        <p>
          This data is only used to arrange consultations and can only be read by you and the {p.short} staff who handle consultations. We do not
          store your national ID number (NIK), phone number, documents or revenue.
        </p>
        <p>
          You can delete your account at any time from <strong>Profile › Delete account</strong>. This deletes your account, name, email and
          consultation requests from our server. The business data on your device stays where it is.
        </p>
      </>
    ),
    stats: (
      <p>
        Each time you ask Sahfi a question, the app sends one anonymous count of the type of source used to answer it (KBLI, OSS, FAQ, a checklist
        step, or unanswered), and one count each time you are directed to WhatsApp or a consultation. The server only keeps running totals per
        type. No question text, name, account, device ID or time of the question is stored. These statistics help {p.short} see which topics are
        needed most.
      </p>
    ),
    sahfi: (
      <p>
        Sahfi searches the KBLI 2025, OSS and {p.short} FAQ data built into the app. On devices with Apple Intelligence, Sahfi uses Apple&apos;s
        on-device language model to summarise those search results. Your questions are not sent to us.
      </p>
    ),
    speech: (
      <p>
        You can describe your business by voice instead of typing. The microphone is only used while the microphone button is on, and recordings
        are not stored. Your speech is converted to text by Apple&apos;s speech recognition. On some devices this may be sent to Apple and handled
        under the {applePrivacy("Apple Privacy Policy")}; it is never sent to us. If you prefer, just type instead.
      </p>
    ),
    notifications: (
      <p>
        Weekly reminders and consultation reminders are scheduled locally on your device. Updates about your consultation requests may be sent as
        push notifications through the Apple Push Notification service. You can turn notifications off in your device&apos;s Settings.
      </p>
    ),
    "contact-bpifk": (
      <p>
        The app can prepare a draft email or WhatsApp message to {p.short}, for example with a summary of your checklist. The draft opens in your
        Mail or WhatsApp app and is only sent if you send it yourself. Once sent, the message is handled by {p.short} and that service provider.
      </p>
    ),
    website: (
      <>
        <p>
          This website uses no cookies, analytics, ads or tracking scripts, and has no forms. Fonts are served from this site itself. The language
          you read in is part of the page address. If you choose a light or dark theme, that choice is stored in your browser and is not sent to us.
          Like most websites, the hosting provider may briefly process technical data such as your IP address to serve pages and keep the site
          secure.
        </p>
        <p>If you email us, we receive your email address and message, and use them only to reply and help you.</p>
      </>
    ),
    sharing: (
      <p>
        We do not sell your data, show ads, or track you across other apps or websites. Consultation data is shared only with the {p.short} staff
        who handle it, and with service providers that help us run the app (Supabase for the database, Google and Apple for sign-in, Apple for
        notifications), only as far as needed. We may disclose data if required by law.
      </p>
    ),
    storage: (
      <p>
        Account and consultation data is stored in Supabase with per-user access controls: you can only see your own requests, and only registered
        staff accounts can see all requests. Data is kept for as long as your account exists and is deleted when you delete your account. No system
        is completely secure, but we take reasonable steps to protect your data.
      </p>
    ),
    rights: (
      <>
        <p>
          Under Indonesia&apos;s Personal Data Protection Law (Law No. 27 of 2022), you have the right to access, correct and delete your personal
          data, and to withdraw your consent. You can:
        </p>
        <ul>
          <li>use BizSah without signing in, if you do not need a consultation;</li>
          <li>delete your account from Profile › Delete account;</li>
          <li>turn off microphone or notification access in your device&apos;s Settings;</li>
          <li>delete the app to remove the data on your device;</li>
          <li>or email {mail} with any other request about your data.</li>
        </ul>
      </>
    ),
    children: (
      <p>
        BizSah is intended for adult business owners and is not designed for children. We do not knowingly collect personal data from children. If
        you believe a child has sent us data, contact us and we will delete it.
      </p>
    ),
    changes: (
      <p>
        If the way the app handles data changes, we will update this page and the effective date at the top. Significant changes will also be
        mentioned in the app&apos;s release notes.
      </p>
    ),
    contact: <p>Questions about this policy or your data: {mail}.</p>,
  },
};

const content = { id, en };

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <div className="page-glow">
      <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 md:pt-20">
        <Reveal>
          <p className="font-display text-sm font-extrabold tracking-widest text-good uppercase">{t.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-ink-soft">{t.effective}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 rounded-[1.75rem] bg-blush p-6 sm:p-8" id={lang === "id" ? "ringkasan" : "summary"}>
          <h2 className="font-display text-xl font-extrabold">{t.summaryTitle}</h2>
          <ul className="mt-4 space-y-2.5">
            {t.summary.map((s) => (
              <li key={s} className="flex gap-3 text-ink">
                <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-good" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <nav aria-label={t.onPage} className="mt-10 rounded-3xl border border-card-border bg-surface p-6">
          <p className="font-display font-extrabold">{t.onPage}</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {t.toc.map(([anchor, label]) => (
              <li key={anchor}>
                <a href={`#${anchor}`} className="text-ink-soft hover:text-ink hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-legal mt-6">
          {t.toc.map(([anchor, label]) => (
            <section key={anchor}>
              <h2 id={anchor}>{label}</h2>
              {t.body[anchor]}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
