// ============================================================
// PENGATURAN KADO ULANG TAHUN
// Edit bagian di bawah ini untuk menyesuaikan nama, ucapan,
// doa, dan foto-foto sesuai keinginanmu.
// ============================================================

const GIFT_CONFIG = {
  // Nama panggilan pacar & nama kamu
  partnerName: "Sayang",
  partnerFullName: "Nama Lengkap Pacar",
  senderName: "Dari Aku yang Selalu Sayang Kamu",
  birthdayDate: "23 Desember 2026",
  birthdayAge: "", // Opsional, misal: "ke-23" (kosongkan jika tidak ingin ditampilkan)

  // Teks di sampul depan sebelum surat dibuka
  coverTagline: "Sebuah kado kecil untuk orang paling spesial",
  coverTitle: "Selamat Ulang Tahun,",
  coverButtonText: "Buka Surat & Kenangan",

  // Kutipan pembuka
  openingQuote:
    "Di antara miliaran hari di dunia ini, hari kelahiranmu adalah salah satu hal terbaik yang pernah terjadi untukku.",

  // Isi ucapan ulang tahun (tiap item adalah 1 paragraf)
  letterTitle: "Untuk Kamu, di Hari Spesialmu",
  letterParagraphs: [
    "Selamat ulang tahun ya, Sayang. Terima kasih sudah hadir, bertahan, dan tumbuh menjadi pribadi yang begitu hangat sampai hari ini.",
    "Terima kasih untuk setiap tawa, setiap cerita receh sebelum tidur, setiap sabar yang kamu beri saat aku sedang tidak baik-baik saja, dan setiap hal kecil yang selalu kamu usahakan untuk kita.",
    "Aku mungkin tidak selalu pandai merangkai kata setiap hari, tapi lewat halaman kecil ini aku ingin kamu tahu: kamu sangat berarti, sangat dicintai, dan kehadiranmu selalu jadi rumah paling nyaman buatku."
  ],

  // Daftar doa & harapan
  prayersTitle: "Doa & Harapan Terbaikku Untukmu",
  prayers: [
    {
      icon: "🌸",
      title: "Kesehatan & Ketenangan",
      text: "Semoga kamu selalu diberi kesehatan, hati yang tenang, dan langkah yang selalu dimudahkan dalam setiap urusanmu."
    },
    {
      icon: "✨",
      title: "Mimpi yang Terwujud",
      text: "Semoga semua hal yang diam-diam kamu perjuangkan dan doakan selama ini, satu per satu dikabulkan di waktu yang paling indah."
    },
    {
      icon: "🤍",
      title: "Kebahagiaan yang Utuh",
      text: "Semoga hari-harimu ke depan dipenuhi hal-hal baik, tawa yang tulus, dan orang-orang yang tulus menyayangimu."
    },
    {
      icon: "🫶",
      title: "Tentang Kita",
      text: "Semoga kita terus saling menggenggam, saling belajar, dan merayakan lebih banyak ulang tahun bersama di tahun-tahun berikutnya."
    }
  ],

  // Foto-foto pacar (taruh file foto di folder "photos/", lalu tulis namanya di sini)
  // Jika file belum ada, tampilan akan otomatis memakai ilustrasi cantik sementara.
  partnerPhotos: [
    {
      src: "photos/pacar-1.jpg.JPG",
      caption: "Senyum favoritku sepanjang masa ✨",
      date: "Favorit"
    },
    {
      src: "photos/pacar-2.jpg.JPG",
      caption: "Selalu manis di setiap suasana 🌸",
      date: "Momen Manis"
    },
    {
      src: "photos/pacar-3.jpg.JPG",
      caption: "Orang paling kuat & hebat yang aku kenal 🤍",
      date: "Special One"
    },
    {
      src: "photos/pacar-4.jpg.JPG",
      caption: "Terima kasih sudah selalu hadir & bersinar ✨",
      date: "Always"
    }
  ],

  // Foto-foto bersama
  togetherPhotos: [
    {
      src: "photos/kita-1.jpg.JPG",
      caption: "Salah satu hari paling bahagia bareng kamu 📸",
      date: "Kita"
    },
    {
      src: "photos/kita-2.jpg.JPG",
      caption: "Tempatnya boleh biasa, asal perginya sama kamu 🥰",
      date: "Jalan Bareng"
    },
    {
      src: "photos/kita-4.jpg.JPG",
      caption: "Momen kecil yang selalu bikin kangen 💗",
      date: "Kenangan"
    },
    {
      src: "photos/kita-5.jpg.JPG",
      caption: "Tertawa bareng kamu itu obat paling ampuh 🌸",
      date: "Bahagia"
    },
    {
      src: "photos/kita-6.jpg.JPG",
      caption: "Semoga masih banyak foto kita setelah ini 🫶",
      date: "Selamanya"
    }
  ],

  // Pesan rahasia setelah tiup lilin
  wishTitle: "Buat Harapan & Tiup Lilinnya",
  wishInstruction: "Pejamkan mata sebentar, ucapkan satu harapan dalam hati, lalu klik tombol di bawah ini.",
  secretNote:
    "Selamat ulang tahun sekali lagi, Sayang. Apa pun yang terjadi nanti, aku selalu ada di pihakmu. I love you more than words can say! 🎂💗",

  // Kutipan pesan WhatsApp spesial
  whatsappTitle: "Pesan Manis di Hari Ulang Tahunmu",
  whatsappMessage: [
    "sayanggggggg cantikkkkkk hellooooo. Sekarangggg tanggalll 23 Desemberr manissssss, selamat ulang tahunnnn cintakuuu, duniakuuu, manusia favorit akuuu panjang umurr yaaa sayanggg, semoga usia barumuu ini kamuu selalu diberikan kesehatan, kebahagiaan, ketenangan, dan banyak banget hal baik yang datang ke hidup kamuuu.",
    "aku happy bangettt karena di angka baru usia kamuu ini akuu masih ada di samping kamuuu, masih bisa nemenin kamuuuu, masih bisa lihat kamuuuu bertambah dewasa, dan pastinyaa aku bisa terus samaa kamuu di usiausiaa berikutnyaaa, aamin. akuu ngga tauu nanti perjalanan kita akan seperti apa, tapi satu hal yang aku tauu, selama aku masih diberi kesempatan, aku akan selalu berusaha ada buat kamuuu, mendukung kamuu, mendengarkan cerita kamuu, nemenin kamuu di saat senang maupun saat lagi capeee dan berat.",
    "sayanggg, semoga kamuu selalu sehat yaaa, jangan terlalu sering memaksakan diri, jangan lupa mamm, istirahat yang cukup, dan selalu jaga diri baikbaikk, karena ada seseorang di sini yang sayanggg banget sama kamuuu dan selalu pengen lihat kamuu baikbaikk ajaaa. semoga semua impian dan hal-hal yang sedang kamuu usahakan satu per satu bisa tercapai, semoga langkah kamuu selalu dimudahkan, rezeki kamuu dilancarkan dilimpahkann, dan semoga apa pun yang kamuu perjuangkan hari ini nantinya membawa kamuu ke kehidupan yang kamuu impikan.",
    "kalau nanti ada hari yang terasa berat, jangan lupa kamuu nggaa sendirian yaaa cantikkk, ada aku yang siap dengerin keluh kesah kamuu, nemenin kamuu, dan mengingatkan kamuu klo kamuu sudah sejauh ini dan kamuu hebat bangetbangetbangetttt karena berhasil melewati semuanya. aku juga mau berterima kasih banyakbanyakbanyakk karena kamuu sudah hadir di hidup aku dan memberikan begitu banyak cerita, tawa, rasa nyaman, dan hal-hal kecil yang mungkin kelihatannya sederhana tapi sangat berarti banget buat akuuu.",
    "di hari ulang tahun kamuu ini aku cuma mau kamuu tauu kalau aku benerbenerr bersyukur bisa mengenal kamuu dan bisa menjadi bagian kecil dari perjalanan hidup kamuuu. semoga bertambahnya usia bukan cuma tentang angka yang berubah, tapi juga tentang semakin banyak bahagia yang kamuu rasakan, semakin banyak hal baik yang kamu dapatkan, dan semakin dekat kamuu dengan semua impianmu.",
    "sekali lagi selamat ulang tahunnnn sayanggg, panjang umur yaaa cintakuuu, sehat selaluuu, bahagia selaluuu, dan tetap jadi kamuu yang aku kenal dan aku banggakan. aku sayanggg banget sama kamuu, dan aku berharap di setiap ulang tahun kamuu berikutnya, aku masih menjadi orang yang bisa mengucapkan hal yang sama: \"selamat ulang tahun, sayanggg, aku masih di sini cantikkk.\""
  ],
  whatsappEmojis: "🤍 💖 ❤️‍🔥 💟 🫰🏻 🤲🏻 🫶🏻 ‼️ 👸🏻 💯 ✨ 🏡 😚 😍 😘 🥰",

  // URL website setelah di-hosting (dipakai sebagai link & QR Code default di kartu-qr.html)
  // Contoh: "https://username.github.io/kado-ultah/"
  websiteUrl: "https://contoh-link-kado-kamu.netlify.app"
};
