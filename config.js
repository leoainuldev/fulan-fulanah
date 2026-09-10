const WEDDING_DATA = {
  // Pengaturan Backsound
  audio: "wedding-nasheed.mp3",

  // Pengaturan Background
  theme: {
    primary: "#0f5132",
    secondary: "#c9a227",
    background: "#ffff",
    text: "#22281f",
    fontHeading: "Cormorant Garamond",
    fontBody: "Poppins",
  },

  // Data Mempelai Pria
  groom: {
    fullName: "Moh. Ainul Yaqin",
    nickname: "Ainul",
    father: "Abbasi",
    mother: "Khosnol Hotimah",
    photo: "pria.jpg",
  },

  // Data Mempelai Wanita
  bride: {
    fullName: "Noor Rania Bint Abdullah",
    nickname: "Rania",
    father: "Abdullah Bin Hussein",
    mother: "Rania Al-Yassin",
    photo: "wanita.jpg",
  },

  // Data Acara & Countdown
  event: {
    countdownDate: "2027-01-01T18:00:00", // Format: YYYY-MM-DDTHH:MM:SS
    akad: {
      day: "Jum'at",
      date: "01 Januari 2027",
      time: "18.00 - Selesai",
      locationName: "Dhalem Pengasuh PP Nurul Jadid",
      address: "Karanganyar, Paiton, Probolinggo",
      gcalStart: "2027-01-01T18:00:00",
      gcalEnd: "2027-01-01T18:00:00",
    },
    resepsi: {
      day: "Jum'at",
      date: "08 Januari 2027",
      time: "13.00 - Selesai",
      locationName: "Halaman Rumah Mempelai Pria",
      address: "Jabung Wetan, Paiton, Probolinggo",
      gcalStart: "2027-01-08T13:00:00",
      gcalEnd: "2027-01-08T16:00:00",
    },
    map: {
      iframeSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2974792618997!2d106.81177651!3d-6.2244249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f47d95fd09%3A0xc3163768408f62c0!2sSenayan%20City!5e0!3m2!1sen!2sid!4v1690000000000!5m2!1sen!2sid",
      buttonLink: "https://goo.gl/maps/example",
    },
  },

  // Galeri Foto
  gallery: ["pria.jpg", "wanita.jpg", "pria.jpg", "wanita.jpg"],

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

  // Database / API Terintegrasi (Tamu,Ucapan, & RSVP)
  api: {
    guestBookUrl:
      "https://script.google.com/macros/s/AKfycbxyvv-TqJ0se7mYLm31HsBi7L71UOZeAlzZfBDagKNW70xgvRhDEIcRQOzBiLIolCo/exec",
  },
};
