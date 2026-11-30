/* Data shared by every page; keep paths relative for file:// support. */
window.SITE_CONTENT = {
  name: "Pancasila dalam Budaya",
  subtitle: "Jejak Nilai, Etika, dan Kearifan Bali di Dunia Digital",
  pages: [
    { id: "beranda", title: "Beranda", url: "index.html", cta: "Mulai Menjelajah", shortCta: "Jelajahi", credit: "Nama penanggung jawab" },
    { id: "budaya", title: "Budaya", url: "budaya.html", cta: "Lanjut ke Etika", shortCta: "Lanjut", credit: "Nama penanggung jawab" },
    { id: "etika", title: "Etika", url: "etika.html", cta: "Lanjut ke Cek Fakta", shortCta: "Lanjut", credit: "Nama penanggung jawab" },
    { id: "cekfakta", title: "Cek Fakta", url: "cekfakta.html", cta: "Lanjut ke Komitmen", shortCta: "Lanjut", credit: "Nama penanggung jawab" },
    { id: "komitmen", title: "Komitmen", url: "komitmen.html", cta: "Kembali ke Beranda", shortCta: "Kembali", credit: "Nama penanggung jawab" }
  ]
};

/* Salinan teks untuk section isu di beranda. */
window.contentIsu = {
  heroButton: "Lihat Isu yang Kami Angkat",
  sourcePrefix: "Sumber: ",
  note: "Data diakses pada 23 November 2026. Angka dapat berubah mengikuti pembaruan sumber.",
  label: "01 · Isu Aktual",
  title: "Setiap Informasi Punya Dampak",
  intro: "Di tengah derasnya arus informasi, tidak semua yang kita baca mencerminkan kebenaran. Tiga isu berikut menjadi titik awal untuk memahami apa yang terjadi di baliknya.",
  items: [
    {
      number: "01",
      title: "Kabar yang Terlalu Cepat Dipercaya",
      text: "Informasi keliru sering menyebar lebih cepat daripada klarifikasinya, apalagi bila dikemas dengan judul yang memancing emosi. Satu hal sederhana bisa memutus rantainya: periksa sumber sebelum menekan bagikan.",
      dataLabel: "DATA",
      data: "Ditemukan **1.890** konten hoaks sepanjang 20 Okt 2024 - 6 Des 2025 (Komdigi).",
      sumberLabel: "Koran Jakarta, 8 Des 2025",
      sumberUrl: "https://koran-jakarta.com/2025-12-08/menkomdigi-ada-1890-konten-hoaks-dalam-setahun-terakhir",
      sila: "Sila 4",
      silaText: "Berpikir jernih sebelum bersikap."
    },
    {
      number: "02",
      title: "Kata yang Memecah",
      text: "Komentar yang merendahkan seseorang atau kelompok bisa diketik dalam hitungan detik, tetapi dampaknya pada rasa kebersamaan bisa bertahan lama.",
      dataLabel: "DATA",
      data: "Ujaran kebencian menjadi risiko kedua dalam penilaian kesopanan warganet Indonesia: **27%** (Microsoft Digital Civility Index, survei 2020).",
      sumberLabel: "Metro TV",
      sumberUrl: "https://metrotvnews.com/read/bw6Co3jQ-ini-alasan-warganet-ri-dapat-julukan-netizen-paling-tak-sopan",
      sila: "Sila 3",
      silaText: "Perbedaan untuk merekatkan, bukan memisahkan."
    },
    {
      number: "03",
      title: "Data yang Terlanjur Tersebar",
      text: "Foto, alamat, atau percakapan pribadi orang lain kerap dibagikan tanpa izin, seolah milik bersama. Di balik layar, ada manusia yang berhak dihormati.",
      dataLabel: "DATA",
      data: "**56** kasus dugaan pelanggaran perlindungan data pribadi tercatat Okt 2024 - Nov 2025 (Komdigi).",
      sumberLabel: "detikInet, 28 Des 2025",
      sumberUrl: "https://inet.detik.com/law-and-policy/d-8281251/komdigi-terima-ratusan-aduan-soal-perlindungan-data-pribadi",
      sila: "Sila 2",
      silaText: "Martabat manusia di atas rasa penasaran."
    }
  ],
  closingHeadline: "Budaya Bali adalah bagian dari kekayaan Indonesia.",
  closingBefore: "Pancasila dan ",
  closingHighlight: "Bhinneka Tunggal Ika",
  closingAfter: " menyatukan keberagaman, sekaligus mengingatkan kita bahwa menjaga budaya juga berarti menjaga sikap—termasuk di dunia maya."
};

/* Salinan teks dan aset untuk preview budaya pada beranda. */
window.contentBudaya = {
  label: "02 · Budaya",
  title: "Warisan yang Mengajarkan Cara Hidup Bersama",
  intro: "Di balik setiap tradisi Bali, tersimpan nilai tentang kebersamaan, keharmonisan, dan rasa saling menghargai. Dari kuliner hingga kesenian, mari mengenali bagaimana warisan budaya mengajarkan kita hidup berdampingan dalam keberagaman.",
  button: "Jelajahi Budaya",
  href: "budaya.html",
  fallbackPrefix: "FOTO: ",
  panels: [
    {
      type: "Kuliner",
      name: "Lawar",
      description: "Dibuat dan dinikmati bersama, dari dapur banjar sampai meja upacara.",
      sila: "Sila 3",
      message: "Bagikan hal yang mempersatukan.",
      photo: "assets/budaya/kuliner.jpeg",
      placeholder: "Hidangan lawar Bali",
      alt: "Hidangan lawar Bali"
    },
    {
      type: "Tarian",
      name: "Tari Kecak",
      description: "Ratusan suara menyatu tanpa satu pun alat musik.",
      sila: "Sila 4",
      message: "Banyak suara, satu irama musyawarah.",
      photo: "assets/budaya/tarian.jpeg",
      placeholder: "Pementasan Tari Kecak",
      alt: "Pementasan Tari Kecak"
    },
    {
      type: "Musik",
      name: "Gamelan",
      description: "Tiap alat berbeda, tetapi harmoni lahir saat dimainkan bersama.",
      sila: "Sila 3 dan 4",
      message: "Perbedaan pendapat tidak harus jadi pertengkaran.",
      photo: "assets/budaya/musik.jpeg",
      placeholder: "Pemain gamelan Bali",
      alt: "Pemain gamelan Bali"
    },
    {
      type: "Kerajinan",
      name: "Ukiran",
      description: "Lahir dari ketelatenan dan penghargaan pada proses.",
      sila: "Sila 5",
      message: "Hargai karya dan pembuatnya, cantumkan sumbernya.",
      photo: "assets/budaya/kerajinan.jpeg",
      placeholder: "Pengrajin ukiran kayu Bali",
      alt: "Pengrajin ukiran kayu Bali"
    }
  ]
};

/* Salinan teks untuk preview etika bermedia pada beranda. */
window.contentEtika = {
  label: "03 · ETIKA",
  title: "Bijak Mengelola Informasi",
  intro: "Etika bermedia bukan aturan yang rumit. Ia dimulai dari tiga kebiasaan kecil yang bisa dilakukan hari ini.",
  closing: "Tiga kebiasaan kecil ini adalah wujud nyata sila kedua, keempat, dan kelima di layar kita.",
  button: "Baca Selengkapnya",
  href: "etika.html",
  items: [
    {
      number: "01",
      title: "Saring sebelum sharing",
      text: "Periksa siapa yang menulis, kapan ditulis, dan apakah ada sumber lain yang mengatakan hal yang sama.",
      sila: "Sila 4",
    },,
    {
      number: "02", title: "Hormati orang di balik layar",
      text: "Minta izin sebelum membagikan foto atau cerita orang lain, dan pikirkan bagaimana perasaanmu bila berada di posisinya.",
      sila: "Sila 2"
    },
    {
      number: "03", title: "Hargai karya",
      text: "Cantumkan sumber setiap foto, tulisan, atau video yang kamu pakai.",
      sila: "Sila 5"
    }
  ]
};

/* Satu contoh klaim untuk preview cek fakta. */
window.contentCekfakta = {
  label: "04 · CEK FAKTA",
  title: "Bisakah Kamu Membedakannya?",
  intro: "Coba satu contoh. Baca klaimnya, tebak, lalu lihat faktanya.",
  closing: "Masih ada kartu hoaks lain dan lima soal kuis menunggu di halaman Cek Fakta.",
  button: "Ikuti Kuis Lengkapnya",
  href: "cekfakta.html",
  question: "Menurutmu, klaim ini...",
  hoaxChoice: "Hoaks",
  factChoice: "Fakta",
  correctGuess: "Tebakanmu benar.",
  incorrectGuess: "Tebakanmu keliru.",
  verdictAnnouncement: "Putusan: ",
  retry: "Coba lagi",
  sourcePrefix: "Sumber:",
  cards: [
    {
      type: "Video lama",
      claim: "Gempa besar dan tsunami baru saja melanda Bali pada 14 Juli 2026.",
      verdict: "hoaks",
      explanation: "BMKG Bali hanya mencatat dua gempa kecil pada 14 Juli 2026, yaitu di Kuta Selatan (magnitudo 2,5) dan Gianyar (magnitudo 2,1). Keduanya tidak memicu tsunami. Video yang beredar memakai rekaman lama dari kejadian di Medan (2025) dan Nusa Penida (2022).",
      steps: [
        "Cek informasi gempa dan peringatan tsunami di kanal resmi BMKG, bukan dari video atau pesan berantai.",
        "Telusuri tanggal dan asal rekaman dengan pencarian gambar balik (misalnya Google Lens) untuk melihat apakah video itu pernah muncul sebelumnya.",
        "Cari apakah media tepercaya atau pemeriksa fakta sudah membahas klaim yang sama sebelum membagikannya."
      ],
      sourceLabel: "INP Polri, 21 Juli 2026 (artikel berbahasa Inggris)",
      sourceUrl: "https://inp.polri.go.id/artikel/video-claims-of-earthquake-and-tsunami-in-bali-is-fake"
    },
    {
      type: "Memancing panik",
      claim: "Internet di seluruh Indonesia akan dimatikan selama tiga hari, 25 sampai 27 September 2026, karena gangguan satelit.",
      verdict: "hoaks",
      explanation: "Komdigi memastikan kabar ini hoaks. Surat edaran yang beredar adalah dokumen palsu yang memakai kop dan tanda tangan kementerian. Jaringan seluler, serat optik, perbankan, dan ATM tetap berjalan normal. Polisi dan Komdigi memburu pembuat dan penyebar dokumen palsu itu.",
      steps: [
        "Cek pengumuman di situs dan akun resmi Komdigi sebelum percaya atau meneruskan surat edaran.",
        "Cari apakah media tepercaya memberitakan pengumuman yang sama.",
        "Jangan panik dan jangan ikut menarik uang tunai atau menyebarkan pesan itu sebelum ada konfirmasi resmi."
      ],
      sourceLabel: "Viva, 25 September 2026",
      sourceUrl: "https://gadget.viva.co.id/gadget/52496-heboh-isu-pemadaman-internet-nasional-komdigi-hoaks"
    },
    {
      type: "Tanpa sumber",
      claim: "Ditjen Bimas Hindu Kemenag meresmikan program bantuan pasraman dan pembangunan pura. Umat Hindu bisa mendaftar dengan KTP asli dan buku rekening.",
      verdict: "hoaks",
      explanation: "Tidak ada pengumuman resmi Ditjen Bimas Hindu tentang program itu, dan tidak ada pemberitaan Kompas TV yang logonya dipakai di video tersebut. Pemeriksaan dengan alat deteksi AI menunjukkan audio video itu 90,9% terindikasi buatan AI. Bantuan pura yang asli melalui seleksi dan verifikasi, bukan pendaftaran lewat unggahan media sosial.",
      steps: [
        "Periksa informasi di akun resmi dan situs bimashindu.kemenag.go.id.",
        "Waspadai ajakan menyerahkan KTP dan data rekening lewat unggahan media sosial.",
        "Cari pemberitaan media tepercaya atau pemeriksa fakta. Jika tidak ada yang memberitakan, jangan percaya dulu."
      ],
      sourceLabel: "Antara, 31 Oktober 2026",
      sourceUrl: "https://www.antaranews.com/berita/5822963/hoaks-kemenag-resmikan-program-bantuan-pasraman-dan-pembangunan-pura"
    },
    {
      type: "Ternyata benar",
      claim: "Saat Hari Raya Nyepi, layanan data seluler di Bali dimatikan selama 24 jam.",
      verdict: "fakta",
      explanation: "Benar. Untuk menghormati Hari Suci Nyepi pada 19 Maret 2026, Komdigi mengimbau operator menonaktifkan layanan data seluler dan siaran IPTV di Bali selama 24 jam. Layanan di tempat vital seperti rumah sakit, bandara, dan kantor polisi tetap dijaga. Pengumumannya resmi dan disampaikan operator lewat SMS.",
      steps: [
        "Cari surat edaran atau pengumuman resmi dari Komdigi atau Pemprov Bali.",
        "Lihat apakah media tepercaya memberitakan hal yang sama, lengkap dengan tanggalnya.",
        "Bandingkan dengan hoaks: kabar yang benar datang dari sumber resmi, berlaku di wilayah dan waktu yang jelas, dan diumumkan terbuka."
      ],
      sourceLabel: "CNBC Indonesia, 18 Maret 2026",
      sourceUrl: "https://www.cnbcindonesia.com/tech/20260318192749-37-720163/pemerintah-imbau-provider-matikan-internet-24-jam-saat-nyepi-di-bali"
    }
  ],  page: {
    hero: {
      label: "PERIKSA DULU, BAGIKAN KEMUDIAN",
      title: "Hoaks atau Bukan?",
      subtitle: "Baca klaimnya, tebak jawabannya, lalu lihat faktanya. Gampang, dan kamu jadi lebih paham ciri-ciri kabar hoaks.",
      button: "Coba Sekarang",
      href: "#langkah",
      scrollLabel: "Lanjut ke empat cara pemeriksaan"
    },
    steps: {
      label: "Cara mengecek kabar",
      title: "Empat Cara Mudah Mengecek Kabar",
      intro: "Tidak perlu alat canggih. Empat kebiasaan ini bisa kamu lakukan dalam hitungan detik, langsung dari ponsel.",
      items: [
        { title: "Baca sampai habis", text: "Jangan berhenti di judulnya. Judul sering dibuat heboh supaya orang cepat percaya dan ikut membagikan." },
        { title: "Cek siapa yang bilang", text: "Siapa penulisnya? Apakah ada lembaga atau media yang jelas? Kabar tanpa sumber layak diragukan." },
        { title: "Lihat tanggalnya", text: "Banyak hoaks memakai kejadian lama yang dibilang baru terjadi. Pastikan kapan kejadiannya." },
        { title: "Cari kabar yang sama", text: "Coba cari di media tepercaya atau situs cek fakta. Kalau tidak ada yang memberitakan, jangan buru-buru percaya." }
      ],
    },
    cards: {
      label: "Uji tebakanmu",
      title: "Hoaks atau Fakta?",
      intro: "Baca klaimnya, tebak, lalu balik kartunya untuk melihat faktanya.",
      indicatorsLabel: "Indikator empat kartu cek fakta",
      factsHeading: "Faktanya",
      stepsHeading: "Cara memeriksanya",
      indicatorLabel: "Kartu",
      unansweredLabel: "belum dijawab",
      correctAnswerLabel: "jawaban benar",
      incorrectAnswerLabel: "jawaban keliru"
    },
    quiz: {
      label: "05 Soal",
      title: "Kuis Cepat: Seberapa Jeli Kamu?",
      intro: "Pilih jawaban yang menurutmu paling tepat. Setelah itu kamu akan melihat penjelasannya.",
      checkButton: "Periksa Jawaban",
      nextButton: "Soal Berikutnya",
      resultButton: "Lihat Hasil",
      retryButton: "Ulangi Kuis",
      questionLabel: "Soal",
      finishedAnnouncement: "Kuis selesai.",
      scoreAnnouncementLabel: "Skor",
      ofLabel: "dari",
      correctFeedback: "Jawabanmu benar.",
      incorrectFeedback: "Jawabanmu belum tepat.",
      success: "Sempurna. Kamu jeli membaca kabar.",
      good: "Bagus. Sedikit lagi, dan kamu makin sulit dikelabui.",
      retry: "Tidak apa-apa. Baca lagi empat cara di atas, lalu coba lagi.",
      commitLink: "Lanjut ke Komitmen",
      items: [
        {
          question: "Sebuah pesan berantai bertuliskan 'SEBARKAN SEKARANG! Jangan sampai terlambat!' tanpa menyebut sumber. Apa tanda yang paling patut dicurigai?",
          options: [
            { text: "Desakan untuk segera menyebarkan tanpa sumber yang jelas", correct: true },
            { text: "Pesannya ditulis dalam bahasa Indonesia" },
            { text: "Pesannya memuat beberapa emoji" },
            { text: "Pesannya dikirim oleh teman dekat" }
          ],
          explanation: "Desakan menyebarkan cepat tanpa sumber adalah pola umum hoaks. Teman dekat pun bisa meneruskan kabar keliru tanpa sadar."
        },
        {
          question: "Kamu menerima video yang katanya menunjukkan bencana yang baru terjadi di daerahmu. Apa langkah pertama yang paling tepat sebelum membagikannya?",
          options: [
            { text: "Memeriksa kanal resmi seperti BMKG atau BNPB", correct: true },
            { text: "Membagikannya dulu agar orang lain waspada" },
            { text: "Menunggu sampai banyak orang membagikannya" },
            { text: "Menambahkan tulisan 'hati-hati' lalu membagikannya" }
          ],
          explanation: "Kanal resmi adalah rujukan paling cepat dan tepercaya untuk kabar bencana. Membagikan sebelum memeriksa bisa memicu kepanikan."
        },
        {
          question: "Sebuah video viral diklaim 'baru terjadi kemarin', tetapi kamu ragu. Cara apa yang paling membantu memeriksa asal video itu?",
          options: [
            { text: "Mencari asal dan tanggal rekaman lewat pencarian gambar balik", correct: true },
            { text: "Melihat berapa banyak orang yang menyukai video itu" },
            { text: "Menebak dari kualitas gambarnya" },
            { text: "Menanyakan di kolom komentar video itu" }
          ],
          explanation: "Pencarian gambar balik dapat menunjukkan apakah rekaman itu sudah pernah muncul sebelumnya. Jumlah suka tidak membuktikan kebenaran."
        },
        {
          question: "Sebuah kabar sudah dibagikan puluhan ribu kali. Apa artinya?",
          options: [
            { text: "Belum tentu benar, kabar keliru pun bisa menyebar luas", correct: true },
            { text: "Pasti benar karena banyak yang membagikan" },
            { text: "Pasti hoaks karena terlalu viral" },
            { text: "Benar jika yang membagikan akun terverifikasi" }
          ],
          explanation: "Popularitas bukan bukti kebenaran. Kabar yang benar maupun keliru bisa menyebar luas, jadi tetap perlu diperiksa."
        },
        {
          question: "Kamu mendapati temanmu membagikan kabar yang ternyata hoaks. Sikap mana yang paling bijak?",
          options: [
            { text: "Memberitahunya dengan sopan sambil menyertakan sumber bantahan", correct: true },
            { text: "Mengabaikannya agar tidak ribut" },
            { text: "Menyindirnya di kolom komentar" },
            { text: "Membagikan ulang kabar itu sambil mengejeknya" }
          ],
          explanation: "Mengoreksi dengan sopan dan bersumber membantu menghentikan penyebaran tanpa merendahkan siapa pun, sejalan dengan semangat saling menghargai."
        }
      ]
    },
    closing: {
      title: "Sudah Tahu Caranya. Sekarang Berjanji.",
      copy: "Memeriksa sebelum membagikan baru berarti bila menjadi kebiasaan. Tuliskan komitmenmu dan bagikan kartunya.",
      button: "Lanjut ke Komitmen",
      href: "komitmen.html"
    }
  }
};

/* Salinan teks untuk preview kartu komitmen pada beranda. */
window.contentKomitmen = {
  label: "05 · Komitmen",
  title: "Satu Janji Kecil, Dibagikan Bersama",
  intro: "Pilih komitmen digitalmu, tuliskan namamu, lalu unduh kartunya dan bagikan ke Instagram atau TikTok. Kebiasaan baik menular lewat contoh.",
  legend: "Pilih komitmenmu",
  commitments: [
    "Saya akan memeriksa sumber sebelum membagikan.",
    "Saya akan menulis komentar yang menghargai, bukan merendahkan.",
    "Saya akan meminta izin sebelum membagikan data atau foto orang lain.",
    "Saya akan mencantumkan sumber karya yang saya pakai."
  ],
  nameLabel: "Namamu",
  namePlaceholder: "Tulis namamu",
  privacy: "Namamu hanya tampil di layar ini dan tidak disimpan.",
  cardTitle: "Saya berkomitmen bijak bermedia.",
  defaultName: "Namamu",
  hashtag: "#PancasilaDalamBudaya",
  caption: "Pratinjau kartu",
  button: "Buat Kartu Komitmen",
  href: "komitmen.html",
  logoAlt: "Logo Pancasila dalam Budaya",
  nameAnnouncementPrefix: "Namamu: "
};

/* Penutup beranda dan salinan footer bersama semua halaman. */
window.contentPenutup = {
  titleBefore: "Mulai dari Satu ",
  titleHighlight: "Jeda",
  titleAfter: " Kecil",
  copy: "Menjaga budaya dan menjaga informasi sama-sama dimulai dari hal sederhana: berhenti sejenak sebelum membagikan. Telusuri halaman-halamannya, lalu bawa pulang satu komitmen untuk dibagikan.",
  button: "Mulai Menjelajah",
  href: "budaya.html",
  shareBefore: "Bagikan di Instagram, TikTok, dan YouTube dengan ",
  hashtag: "#PancasilaDalamBudaya"
};

window.contentFooter = {
  subtitle: "Jejak Nilai, Etika, dan Kearifan Bali di Dunia Digital",
  projectNote: "Proyek kelompok mata kuliah Pancasila.",
  exploreTitle: "Jelajahi",
  followTitle: "Ikuti & Bagikan",
  navLabel: "Navigasi footer",
  social: [
    { name: "Instagram", url: "" },
    { name: "TikTok", url: "" },
    { name: "YouTube", url: "" }
  ],
  hashtag: "#PancasilaDalamBudaya",
  hakCipta: "© 2026 Pancasila dalam Budaya",
  kembaliKeAtas: "Kembali ke atas",
  logoAlt: "Pancasila dalam Budaya"
};







/* Data khusus halaman Komitmen; terpisah dari preview di Beranda. */
window.contentKomitmenPage = {
  hero: {
    label: "TULIS JANJIMU, AJAK TEMANMU",
    title: "Satu Janji Kecil",
    copy: "Setelah tahu caranya, saatnya mencoba. Pilih satu kebiasaan baik, buat kartunya, lalu ajak teman-temanmu melakukan hal yang sama.",
    button: "Buat Kartu Saya",
    href: "#kartu",
    scrollLabel: "Gulir ke pembuat kartu",
    photoPlaceholder: "FOTO: [deskripsi]"
  },
  pledge: {
    label: "Buat kartumu",
    title: "Pilih Janjimu",
    intro: "Pilih satu komitmen, tulis namamu, lalu unduh kartunya. Namamu hanya tampil di layar ini dan tidak disimpan.",
    legend: "Pilih komitmenmu",
    commitments: [
      "Saya akan memeriksa sumber sebelum membagikan.",
      "Saya akan menulis komentar yang menghargai, bukan merendahkan.",
      "Saya akan meminta izin sebelum membagikan data atau foto orang lain.",
      "Saya akan mencantumkan sumber karya yang saya pakai."
    ],
    nameLabel: "Namamu",
    namePlaceholder: "Tulis namamu",
    nameMaxLength: 24,
    cardTitle: "Saya berkomitmen bijak bermedia.",
    defaultName: "Namamu",
    hashtag: "#PancasilaDalamBudaya",
    previewLabel: "Pratinjau kartu",
    logoAlt: "Lambang Pancasila dalam Budaya",
    downloadButton: "Unduh Kartu",
    shareButton: "Bagikan",
    copyButton: "Salin Caption",
    shareUnavailable: "Browser ini belum mendukung berbagi langsung. Gunakan Unduh Kartu, lalu unggah manual.",
    changedAnnouncement: "Komitmen kartu diperbarui.",
    nameAnnouncement: "Nama pada kartu diperbarui.",
    downloadSuccess: "Kartumu sudah tersimpan. Sekarang bagikan ke story-mu.",
    downloadFailure: "Buka lewat alamat website (bukan file lokal) untuk mengunduh kartu.",
    shareSuccess: "Kartu siap dibagikan.",
    shareFailure: "Kartu tidak dapat dibagikan dari browser ini.",
    copySuccess: "Caption disalin.",
    copyFailure: "Caption belum dapat disalin. Silakan salin secara manual.",
    captionTemplate: "Saya berkomitmen bijak bermedia. {komitmen} Kamu mau ikut? #PancasilaDalamBudaya"
  },
  share: {
    label: "Sebarkan kebaikan",
    title: "Tiga Langkah Berbagi di Media Sosial",
    steps: [
      { title: "Unduh kartumu", copy: "Simpan gambarnya ke ponsel atau laptop." },
      { title: "Buka Instagram atau TikTok", copy: "Pilih Story atau unggahan baru, lalu tambahkan kartumu." },
      { title: "Ajak temanmu", copy: "Tulis ajakan singkat dan sertakan #PancasilaDalamBudaya." }
    ],
    note: "Website ini tidak mengunggah apa pun ke akunmu. Kamu yang memilih kapan dan di mana membagikannya.",
    accountsLabel: "Akun proyek"
  },
  discussion: {
    label: "Ngobrol bareng",
    title: "Bagaimana Menurutmu?",
    intro: "Pendapatmu membantu kami memperbaiki proyek ini. Ceritakan pengalamanmu, sekecil apa pun.",
    questions: [
      "Kebiasaan mana yang paling sulit kamu lakukan?",
      "Pernahkah kamu hampir membagikan kabar yang ternyata keliru?",
      "Budaya daerah apa yang mengajarkanmu bersikap baik?"
    ],
    formButton: "Tulis Pendapatmu",
    formUrl: "[TAUTAN GOOGLE FORM]",
    formUnavailable: "Formulir segera hadir",
    replyNote: "Bisa juga ditanggapi lewat kolom komentar di unggahan kami."
  },
  about: {
    label: "Tentang proyek",
    title: "Tiga Hal yang Kami Satukan",
    intro: "Proyek ini merangkai nilai Pancasila, etika mengelola informasi, dan budaya Bali ke dalam satu karya digital.",
    items: [
      { title: "Pancasila", copy: "Lima sila sebagai pegangan di dunia maya." },
      { title: "Etika informasi", copy: "Saring sebelum share, hormati orang di balik layar, hargai karya." },
      { title: "Budaya Bali", copy: "Lawar, Tari Kecak, gamelan, dan ukiran sebagai teladan." }
    ],
    issueNote: "Isu yang diangkat: hoaks, ujaran kebencian, dan pelanggaran privasi."
  },
  team: {
    label: "Di balik proyek",
    title: "Tim Kami",
    intro: "Lima orang, lima halaman, satu tujuan.",
    members: [
      { name: "[NAMA]", role: "[PERAN]", page: "Beranda", photo: "" },
      { name: "[NAMA]", role: "[PERAN]", page: "Budaya", photo: "" },
      { name: "[NAMA]", role: "[PERAN]", page: "Etika", photo: "" },
      { name: "[NAMA]", role: "[PERAN]", page: "Cek Fakta", photo: "" },
      { name: "[NAMA]", role: "[PERAN]", page: "Komitmen", photo: "" }
    ],
    pageLabel: "Halaman:",
    caption: "Proyek kelompok mata kuliah Pancasila, ITB STIKOM Bali, kelas BB263."
  },
  sources: {
    title: "Sumber dan Kredit",
    intro: "Semua data di situs ini berasal dari rujukan berikut. Diakses pada [TANGGAL].",
    sourcesTitle: "Sumber",
    creditsTitle: "Kredit visual",
    links: [
      { label: "Koran Jakarta, 8 Des 2025", url: "https://koran-jakarta.com/2025-12-08/menkomdigi-ada-1890-konten-hoaks-dalam-setahun-terakhir" },
      { label: "Metro TV (Microsoft DCI 2020)", url: "https://metrotvnews.com/read/bw6Co3jQ-ini-alasan-warganet-ri-dapat-julukan-netizen-paling-tak-sopan" },
      { label: "detikInet, 28 Des 2025", url: "https://inet.detik.com/law-and-policy/d-8281251/komdigi-terima-ratusan-aduan-soal-perlindungan-data-pribadi" },
      { label: "INP Polri, 21 Juli 2026", url: "https://inp.polri.go.id/artikel/video-claims-of-earthquake-and-tsunami-in-bali-is-fake" },
      { label: "Viva, 25 September 2026", url: "https://gadget.viva.co.id/gadget/52496-heboh-isu-pemadaman-internet-nasional-komdigi-hoaks" },
      { label: "Antara, 31 Oktober 2026", url: "https://www.antaranews.com/berita/5822963/hoaks-kemenag-resmikan-program-bantuan-pasraman-dan-pembangunan-pura-lewat-media-sosial" },
      { label: "CNBC Indonesia, 18 Maret 2026", url: "https://www.cnbcindonesia.com/tech/20260318192749-37-720163/pemerintah-imbau-provider-matikan-internet-24-jam-saat-nyepi-di-bali" },
      { label: "Komdigi, Layanan Aduan Konten", url: "https://jdih.komdigi.go.id/index.php/infografis/view/59" },
      { label: "Bisnis.com, 10 Maret 2025", url: "https://teknologi.bisnis.com/read/20250310/101/1860077/komdigi-berantas-13-juta-konten-negatif-judi-online-terbanyak" },
      { label: "Jawa Pos, 25 November 2026", url: "https://www.jawapos.com/teknologi/2611250155/komdigi-tangani-67578-konten-penipuan-daring-aduan-masyarakat-tembus-ratusan-ribu" },
      { label: "UU Nomor 27 Tahun 2022 (BPK)", url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022" }
    ],
    credits: [
      "Foto hero: [SUMBER FOTO HERO].",
      "Foto budaya: [SUMBER/LISENSI].",
      "Foto ilustrasi budaya dihasilkan dengan AI.",
      "Foto patung GWK: [SUMBER FOTO]."
    ]
  },
  closing: {
    title: "Sampai Jumpa di Linimasa",
    copy: "Menjaga budaya dan menjaga informasi sama-sama dimulai dari satu jeda kecil. Terima kasih sudah menjelajah.",
    button: "Kembali ke Beranda",
    href: "index.html"
  }
};
