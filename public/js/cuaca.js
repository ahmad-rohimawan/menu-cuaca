/*
 * Klasifikasi cuaca dan pengambilan data cuaca dari Open-Meteo (gratis, tanpa API key).
 * Kode cuaca mengikuti standar WMO yang dipakai Open-Meteo.
 */
(function (root) {
  var KONDISI = {
    panas:   { label: "Panas terik", ikon: "☀️", pesan: "Lagi panas, saatnya yang dingin dan segar." },
    cerah:   { label: "Cerah",       ikon: "🌤️", pesan: "Cuaca cerah, cocok untuk yang ringan dan segar." },
    berawan: { label: "Berawan",     ikon: "☁️", pesan: "Mendung tipis, pilihan apa saja tetap pas." },
    hujan:   { label: "Hujan",       ikon: "🌧️", pesan: "Hujan turun, yang hangat paling pas." },
    badai:   { label: "Hujan petir", ikon: "⛈️", pesan: "Hujan petir, lebih baik di dalam dengan yang hangat dan mengenyangkan." },
    sejuk:   { label: "Sejuk",       ikon: "🌬️", pesan: "Udara sejuk, hangatkan badan dulu." }
  };

  var BATAS_PANAS = 30; // derajat Celsius, cerah dan >= batas ini dianggap panas
  var BATAS_SEJUK = 24; // derajat Celsius, di bawah ini dianggap sejuk (jika tidak hujan)

  /**
   * Ubah kode cuaca WMO + suhu menjadi salah satu kunci KONDISI.
   * @param {{kodeCuaca:number, suhu:number}} data
   * @returns {string}
   */
  function klasifikasiCuaca(data) {
    var kode = Number(data.kodeCuaca);
    var suhu = Number(data.suhu);
    if (!isFinite(kode) || !isFinite(suhu)) {
      throw new Error("kodeCuaca dan suhu harus berupa angka");
    }

    if (kode >= 95) return "badai";                                   // 95, 96, 99: badai petir
    if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) {   // gerimis, hujan, hujan lokal
      return "hujan";
    }
    if ((kode >= 71 && kode <= 77) || kode === 85 || kode === 86) {   // salju (jarang di Indonesia)
      return "sejuk";
    }
    if (suhu < BATAS_SEJUK) return "sejuk";
    if (kode <= 2) return suhu >= BATAS_PANAS ? "panas" : "cerah";     // cerah s.d. sebagian berawan
    return "berawan";                                                 // 3 (mendung), 45/48 (kabut)
  }

  /**
   * Ambil cuaca terkini dari Open-Meteo untuk koordinat tertentu.
   * @returns {Promise<{suhu:number, kodeCuaca:number}>}
   */
  function ambilCuaca(lat, lon, fetchFn) {
    var f = fetchFn || root.fetch;
    var url = "https://api.open-meteo.com/v1/forecast" +
      "?latitude=" + encodeURIComponent(lat) +
      "&longitude=" + encodeURIComponent(lon) +
      "&current=temperature_2m,weather_code&timezone=auto";
    return f(url).then(function (res) {
      if (!res.ok) throw new Error("Layanan cuaca membalas status " + res.status);
      return res.json();
    }).then(function (json) {
      if (!json || !json.current) throw new Error("Format data cuaca tidak dikenali");
      return { suhu: json.current.temperature_2m, kodeCuaca: json.current.weather_code };
    });
  }

  var api = { KONDISI: KONDISI, klasifikasiCuaca: klasifikasiCuaca, ambilCuaca: ambilCuaca };
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.Cuaca = api;
  }
})(this);
