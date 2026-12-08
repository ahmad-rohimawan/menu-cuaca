/*
 * Logika rekomendasi: 3 item = 2 minuman + 1 makanan dengan skor tertinggi
 * untuk kondisi cuaca yang diberikan. Jika skor sama, urutan di daftar menu yang dipakai.
 */
(function (root) {
  var JUMLAH_MINUMAN = 2;
  var JUMLAH_MAKANAN = 1;

  function urutkanBerdasarkanSkor(items, kondisi) {
    return items
      .map(function (item, i) { return { item: item, urutan: i }; })
      .sort(function (a, b) {
        var selisih = (b.item.skor[kondisi] || 0) - (a.item.skor[kondisi] || 0);
        return selisih !== 0 ? selisih : a.urutan - b.urutan;
      })
      .map(function (x) { return x.item; });
  }

  /**
   * @param {Array} menu daftar item menu
   * @param {string} kondisi salah satu kunci KONDISI (panas, cerah, ...)
   * @returns {Array} 3 item rekomendasi (minuman dulu, lalu makanan)
   */
  function rekomendasikan(menu, kondisi) {
    if (!menu || !menu.length) return [];
    var adaKondisi = menu.some(function (m) { return m.skor && kondisi in m.skor; });
    if (!adaKondisi) throw new Error("Kondisi cuaca tidak dikenal: " + kondisi);

    var minuman = urutkanBerdasarkanSkor(menu.filter(function (m) { return m.jenis === "minuman"; }), kondisi);
    var makanan = urutkanBerdasarkanSkor(menu.filter(function (m) { return m.jenis === "makanan"; }), kondisi);
    return minuman.slice(0, JUMLAH_MINUMAN).concat(makanan.slice(0, JUMLAH_MAKANAN));
  }

  var api = { rekomendasikan: rekomendasikan };
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.Rekomendasi = api;
  }
})(this);
