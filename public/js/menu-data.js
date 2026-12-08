/*
 * Data menu DUMMY Kedai Kopi Senja.
 * Nama, harga, dan deskripsi hanya contoh, bukan menu asli.
 *
 * skor: seberapa cocok item untuk tiap kondisi cuaca (0 = tidak cocok, 5 = sangat cocok).
 * Kondisi: panas, cerah, berawan, hujan, badai, sejuk (lihat js/cuaca.js).
 */
(function (root) {
  var MENU = [
    // ---------- Minuman ----------
    { id: "es-kopi-susu-senja", nama: "Es Kopi Susu Senja", jenis: "minuman", kategori: "Kopi", sajian: "dingin", harga: 22000,
      deskripsi: "Espresso, susu segar, dan gula aren dengan es batu.",
      skor: { panas: 5, cerah: 4, berawan: 3, hujan: 1, badai: 0, sejuk: 1 } },
    { id: "kopi-tubruk-aren", nama: "Kopi Tubruk Gula Aren", jenis: "minuman", kategori: "Kopi", sajian: "panas", harga: 15000,
      deskripsi: "Kopi robusta tubruk dengan gula aren cair.",
      skor: { panas: 1, cerah: 2, berawan: 3, hujan: 5, badai: 4, sejuk: 4 } },
    { id: "cappuccino", nama: "Cappuccino", jenis: "minuman", kategori: "Kopi", sajian: "panas", harga: 25000,
      deskripsi: "Espresso dengan busa susu tebal.",
      skor: { panas: 1, cerah: 2, berawan: 4, hujan: 4, badai: 4, sejuk: 5 } },
    { id: "cold-brew-jeruk", nama: "Cold Brew Jeruk", jenis: "minuman", kategori: "Kopi", sajian: "dingin", harga: 27000,
      deskripsi: "Cold brew 12 jam dengan perasan jeruk segar.",
      skor: { panas: 5, cerah: 5, berawan: 3, hujan: 0, badai: 0, sejuk: 1 } },
    { id: "affogato", nama: "Affogato", jenis: "minuman", kategori: "Kopi", sajian: "dingin", harga: 28000,
      deskripsi: "Satu sendok es krim vanila disiram espresso.",
      skor: { panas: 4, cerah: 4, berawan: 3, hujan: 1, badai: 0, sejuk: 1 } },
    { id: "kopi-jahe-rempah", nama: "Kopi Jahe Rempah", jenis: "minuman", kategori: "Kopi", sajian: "panas", harga: 20000,
      deskripsi: "Kopi dengan jahe bakar, kayu manis, dan cengkih.",
      skor: { panas: 0, cerah: 1, berawan: 3, hujan: 5, badai: 5, sejuk: 5 } },
    { id: "es-teh-lemon-serai", nama: "Es Teh Lemon Serai", jenis: "minuman", kategori: "Teh", sajian: "dingin", harga: 15000,
      deskripsi: "Teh melati, lemon, dan serai dengan es.",
      skor: { panas: 5, cerah: 4, berawan: 3, hujan: 1, badai: 0, sejuk: 1 } },
    { id: "teh-tarik-hangat", nama: "Teh Tarik Hangat", jenis: "minuman", kategori: "Teh", sajian: "panas", harga: 18000,
      deskripsi: "Teh hitam dan susu kental manis yang ditarik.",
      skor: { panas: 1, cerah: 2, berawan: 3, hujan: 4, badai: 4, sejuk: 5 } },
    { id: "wedang-uwuh", nama: "Wedang Uwuh", jenis: "minuman", kategori: "Non-kopi", sajian: "panas", harga: 18000,
      deskripsi: "Minuman rempah: secang, jahe, cengkih, dan kayu manis.",
      skor: { panas: 0, cerah: 1, berawan: 2, hujan: 5, badai: 5, sejuk: 4 } },
    { id: "cokelat-panas", nama: "Cokelat Panas", jenis: "minuman", kategori: "Non-kopi", sajian: "panas", harga: 24000,
      deskripsi: "Cokelat hitam leleh dengan susu hangat.",
      skor: { panas: 0, cerah: 1, berawan: 3, hujan: 4, badai: 5, sejuk: 5 } },
    { id: "es-kelapa-pandan", nama: "Es Kelapa Muda Pandan", jenis: "minuman", kategori: "Non-kopi", sajian: "dingin", harga: 20000,
      deskripsi: "Air dan daging kelapa muda dengan sirup pandan.",
      skor: { panas: 5, cerah: 5, berawan: 2, hujan: 0, badai: 0, sejuk: 0 } },
    { id: "es-matcha-latte", nama: "Es Matcha Latte", jenis: "minuman", kategori: "Non-kopi", sajian: "dingin", harga: 26000,
      deskripsi: "Matcha dan susu segar dengan es.",
      skor: { panas: 4, cerah: 4, berawan: 4, hujan: 1, badai: 0, sejuk: 2 } },

    // ---------- Makanan ----------
    { id: "pisang-goreng-keju", nama: "Pisang Goreng Keju", jenis: "makanan", kategori: "Camilan", sajian: "panas", harga: 18000,
      deskripsi: "Pisang kepok goreng dengan parutan keju dan susu kental manis.",
      skor: { panas: 1, cerah: 2, berawan: 3, hujan: 5, badai: 4, sejuk: 3 } },
    { id: "mi-rebus-telur", nama: "Mi Rebus Telur", jenis: "makanan", kategori: "Makanan berat", sajian: "panas", harga: 20000,
      deskripsi: "Mi kuah hangat dengan telur, sawi, dan cabai rawit.",
      skor: { panas: 0, cerah: 1, berawan: 3, hujan: 5, badai: 5, sejuk: 4 } },
    { id: "roti-bakar-srikaya", nama: "Roti Bakar Srikaya", jenis: "makanan", kategori: "Camilan", sajian: "panas", harga: 17000,
      deskripsi: "Roti bakar mentega dengan selai srikaya.",
      skor: { panas: 2, cerah: 3, berawan: 4, hujan: 3, badai: 3, sejuk: 4 } },
    { id: "croissant-mentega", nama: "Croissant Mentega", jenis: "makanan", kategori: "Pastri", sajian: "suhu ruang", harga: 22000,
      deskripsi: "Croissant renyah dengan mentega.",
      skor: { panas: 3, cerah: 4, berawan: 4, hujan: 2, badai: 2, sejuk: 3 } },
    { id: "salad-buah-yogurt", nama: "Salad Buah Yogurt", jenis: "makanan", kategori: "Camilan", sajian: "dingin", harga: 23000,
      deskripsi: "Potongan buah segar dengan yogurt dan madu.",
      skor: { panas: 5, cerah: 4, berawan: 2, hujan: 0, badai: 0, sejuk: 1 } },
    { id: "singkong-sambal-roa", nama: "Singkong Goreng Sambal Roa", jenis: "makanan", kategori: "Camilan", sajian: "panas", harga: 16000,
      deskripsi: "Singkong goreng merekah dengan sambal roa.",
      skor: { panas: 1, cerah: 2, berawan: 3, hujan: 4, badai: 5, sejuk: 4 } }
  ];

  if (typeof module === "object" && module.exports) {
    module.exports = { MENU: MENU };
  } else {
    root.MENU = MENU;
  }
})(this);
