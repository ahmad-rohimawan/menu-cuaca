const test = require("node:test");
const assert = require("node:assert/strict");
const { MENU } = require("../public/js/menu-data.js");
const { KONDISI, klasifikasiCuaca, ambilCuaca } = require("../public/js/cuaca.js");
const { rekomendasikan } = require("../public/js/rekomendasi.js");

const SEMUA_KONDISI = Object.keys(KONDISI);

test("data menu: id unik dan skor lengkap 0-5 untuk semua kondisi", () => {
  const ids = new Set(MENU.map((m) => m.id));
  assert.equal(ids.size, MENU.length);
  for (const m of MENU) {
    assert.ok(["minuman", "makanan"].includes(m.jenis), m.id);
    assert.ok(Number.isInteger(m.harga) && m.harga > 0, m.id);
    for (const k of SEMUA_KONDISI) {
      assert.ok(Number.isInteger(m.skor[k]) && m.skor[k] >= 0 && m.skor[k] <= 5, `${m.id}.${k}`);
    }
  }
});

test("rekomendasi: selalu 3 item unik, 2 minuman + 1 makanan, untuk tiap kondisi", () => {
  for (const k of SEMUA_KONDISI) {
    const hasil = rekomendasikan(MENU, k);
    assert.equal(hasil.length, 3, k);
    assert.equal(new Set(hasil.map((x) => x.id)).size, 3, k);
    assert.deepEqual(hasil.map((x) => x.jenis), ["minuman", "minuman", "makanan"], k);
  }
});

test("rekomendasi: item terpilih punya skor >= semua item sejenis yang tidak terpilih", () => {
  for (const k of SEMUA_KONDISI) {
    const hasil = rekomendasikan(MENU, k);
    for (const jenis of ["minuman", "makanan"]) {
      const dipilih = hasil.filter((x) => x.jenis === jenis);
      const minDipilih = Math.min(...dipilih.map((x) => x.skor[k]));
      const sisa = MENU.filter((m) => m.jenis === jenis && !dipilih.includes(m));
      for (const m of sisa) assert.ok(m.skor[k] <= minDipilih, `${k}: ${m.id}`);
    }
  }
});

test("rekomendasi: hujan/badai/sejuk minuman panas, panas terik minuman dingin", () => {
  for (const k of ["hujan", "badai", "sejuk"]) {
    rekomendasikan(MENU, k).filter((x) => x.jenis === "minuman")
      .forEach((x) => assert.equal(x.sajian, "panas", `${k}: ${x.id}`));
  }
  rekomendasikan(MENU, "panas").filter((x) => x.jenis === "minuman")
    .forEach((x) => assert.equal(x.sajian, "dingin", x.id));
});

test("rekomendasi: kondisi tidak dikenal ditolak, menu kosong menghasilkan []", () => {
  assert.throws(() => rekomendasikan(MENU, "salju-abadi"));
  assert.deepEqual(rekomendasikan([], "cerah"), []);
});

test("klasifikasi cuaca dari kode WMO dan suhu", () => {
  const kasus = [
    [{ kodeCuaca: 0, suhu: 33 }, "panas"],
    [{ kodeCuaca: 1, suhu: 30 }, "panas"],
    [{ kodeCuaca: 2, suhu: 28 }, "cerah"],
    [{ kodeCuaca: 3, suhu: 29 }, "berawan"],
    [{ kodeCuaca: 45, suhu: 26 }, "berawan"],
    [{ kodeCuaca: 0, suhu: 20 }, "sejuk"],
    [{ kodeCuaca: 3, suhu: 23.9 }, "sejuk"],
    [{ kodeCuaca: 51, suhu: 27 }, "hujan"],
    [{ kodeCuaca: 63, suhu: 31 }, "hujan"],
    [{ kodeCuaca: 81, suhu: 18 }, "hujan"],
    [{ kodeCuaca: 95, suhu: 28 }, "badai"],
    [{ kodeCuaca: 99, suhu: 20 }, "badai"],
    [{ kodeCuaca: 71, suhu: 2 }, "sejuk"],
  ];
  for (const [input, harapan] of kasus) {
    assert.equal(klasifikasiCuaca(input), harapan, JSON.stringify(input));
  }
  assert.throws(() => klasifikasiCuaca({ kodeCuaca: "x", suhu: 20 }));
});

test("ambilCuaca: memetakan respons Open-Meteo dan menolak status gagal", async () => {
  let urlDipanggil;
  const fetchPalsu = async (url) => {
    urlDipanggil = url;
    return { ok: true, json: async () => ({ current: { temperature_2m: 31.4, weather_code: 1 } }) };
  };
  const data = await ambilCuaca(-6.2, 106.8, fetchPalsu);
  assert.deepEqual(data, { suhu: 31.4, kodeCuaca: 1 });
  assert.match(urlDipanggil, /latitude=-6\.2&longitude=106\.8/);

  await assert.rejects(ambilCuaca(0, 0, async () => ({ ok: false, status: 500 })));
});
