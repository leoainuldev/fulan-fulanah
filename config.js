// config.js
const WEDDING_DATA = {
  // Pengaturan Musik & Latar
  audio: "wedding-nasheed.mp3",

  theme: {
    primary: "#f80505", // Warna utama (Contoh: Emas)
    secondary: "#5fbdfc", // Warna aksen/gelap (Contoh: Coklat)
    background: "#c2c1c1", // Warna latar belakang (Contoh: Krem terang)
    text: "#1d04ff", // Warna teks utama
  },

  // Data Mempelai Pria
  groom: {
    fullName: "Fulan",
    nickname: "Fulan",
    father: "Bapak Fulan",
    mother: "Ibu Fulanah",
    photo: "fulan.png",
  },

  // Data Mempelai Wanita
  bride: {
    fullName: "Fulanah",
    nickname: "Fulanah",
    father: "Bapak Fulan",
    mother: "Ibu Fulanah",
    photo: "fulanah.png",
  },

  // Data Acara & Hitung Mundur
  event: {
    countdownDate: "2026-08-30T08:00:00", // Format: YYYY-MM-DDTHH:MM:SS
    akad: {
      day: "Minggu",
      date: "25 Mei 2026",
      time: "08.00 - 10.00 WIB",
      locationName: "Kediaman Mempelai Wanita",
      address: "Jl. Melati No. 123, Jakarta Selatan",
      gcalStart: "2026-05-25T08:00:00",
      gcalEnd: "2026-05-25T10:00:00",
    },
    resepsi: {
      day: "Minggu",
      date: "25 Mei 2026",
      time: "11.00 - Selesai",
      locationName: "Gedung Serbaguna Bahagia",
      address: "Jl. Mawar No. 45, Jakarta Selatan",
      gcalStart: "2026-05-25T11:00:00",
      gcalEnd: "2026-05-25T16:00:00",
    },
    map: {
      iframeSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2974792618997!2d106.81177651!3d-6.2244249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f47d95fd09%3A0xc3163768408f62c0!2sSenayan%20City!5e0!3m2!1sen!2sid!4v1690000000000!5m2!1sen!2sid",
      buttonLink: "https://goo.gl/maps/example",
    },
  },

  gallery: [],

  // Hadiah & Rekening
  gift: {
    bankName: "BCA",
    bankLogo:
      "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg",
    accountNumber: "1234567890",
    accountName: "Fulan",
  },

  // Kontak Konfirmasi (RSVP)
  contact: {
    whatsappNumber: "6283157941198", // Gunakan format 62 tanpa + atau 0 di depan
  },

  // Database / API Terintegrasi
  api: {
    guestBookUrl:
      "https://script.google.com/macros/s/AKfycbxyvv-TqJ0se7mYLm31HsBi7L71UOZeAlzZfBDagKNW70xgvRhDEIcRQOzBiLIolCo/exec",
  },

  // Data Galeri Foto
  gallery: [
    // "foto1.jpg",
    // "foto2.jpg"
  ],
};
