/* Penghubung UI: deteksi lokasi -> ambil cuaca -> klasifikasi -> tampilkan 3 rekomendasi. */
(function () {
  var MENU = window.MENU;
  var Cuaca = window.Cuaca;
  var Rekomendasi = window.Rekomendasi;

  var elStatus = document.getElementById("status-cuaca");
  var elTombolKondisi = document.getElementById("tombol-kondisi");
  var elTombolDeteksi = document.getElementById("tombol-deteksi");
  var elPesan = document.getElementById("pesan-kondisi");
  var elRekomendasi = document.getElementById("rekomendasi");
  var elMenuLengkap = document.getElementById("menu-lengkap");

  var formatRupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

  function buat(tag, kelas, teks) {
    var el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks != null) el.textContent = teks;
    return el;
  }

  function setStatus(teks, galat) {
    elStatus.textContent = teks;
    elStatus.classList.toggle("galat", Boolean(galat));
  }

  function tampilkan(kondisi) {
    var info = Cuaca.KONDISI[kondisi];
    var hasil = Rekomendasi.rekomendasikan(MENU, kondisi);

    elPesan.textContent = info.ikon + " " + info.pesan;

    elRekomendasi.innerHTML = "";
    hasil.forEach(function (item, i) {
      var kartu = buat("article", "kartu");
      kartu.appendChild(buat("span", "kartu__urutan", "Pilihan " + (i + 1) + " · " + item.kategori));
      kartu.appendChild(buat("h3", null, item.nama));
      kartu.appendChild(buat("p", "kartu__deskripsi", item.deskripsi));
      var bawah = buat("div", "kartu__bawah");
      bawah.appendChild(buat("span", "harga", formatRupiah.format(item.harga)));
      bawah.appendChild(buat("span", "label", "Disajikan " + item.sajian));
      kartu.appendChild(bawah);
      elRekomendasi.appendChild(kartu);
    });

    Array.prototype.forEach.call(elTombolKondisi.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.kondisi === kondisi));
    });

    renderMenuLengkap(hasil.map(function (x) { return x.id; }));
  }

  function renderMenuLengkap(idDisarankan) {
    elMenuLengkap.innerHTML = "";
    [["minuman", "Minuman"], ["makanan", "Makanan"]].forEach(function (pasangan) {
      var blok = buat("div");
      blok.appendChild(buat("h3", null, pasangan[1]));
      var ul = buat("ul");
      MENU.filter(function (m) { return m.jenis === pasangan[0]; }).forEach(function (m) {
        var li = buat("li", idDisarankan.indexOf(m.id) >= 0 ? "disarankan" : "");
        li.appendChild(buat("span", "nama", m.nama));
        li.appendChild(buat("span", "harga", formatRupiah.format(m.harga)));
        ul.appendChild(li);
      });
      blok.appendChild(ul);
      elMenuLengkap.appendChild(blok);
    });
  }

  function buatTombolKondisi() {
    Object.keys(Cuaca.KONDISI).forEach(function (kunci) {
      var info = Cuaca.KONDISI[kunci];
      var btn = buat("button", "chip", info.ikon + " " + info.label);
      btn.type = "button";
      btn.dataset.kondisi = kunci;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        setStatus("Cuaca dipilih manual: " + info.label);
        tampilkan(kunci);
      });
      elTombolKondisi.appendChild(btn);
    });
  }

  function deteksi() {
    if (!("geolocation" in navigator)) {
      setStatus("Browser tidak mendukung deteksi lokasi. Silakan pilih cuaca di bawah.", true);
      return;
    }
    setStatus("Mendeteksi cuaca di lokasimu…");
    navigator.geolocation.getCurrentPosition(function (pos) {
      Cuaca.ambilCuaca(pos.coords.latitude, pos.coords.longitude)
        .then(function (data) {
          var kondisi = Cuaca.klasifikasiCuaca(data);
          setStatus("Cuaca sekarang: " + Cuaca.KONDISI[kondisi].label + ", " + Math.round(data.suhu) + "°C");
          tampilkan(kondisi);
        })
        .catch(function () {
          setStatus("Gagal mengambil data cuaca. Silakan pilih cuaca di bawah.", true);
        });
    }, function () {
      setStatus("Lokasi tidak diizinkan atau tidak tersedia. Silakan pilih cuaca di bawah.", true);
    }, { timeout: 10000, maximumAge: 10 * 60 * 1000 });
  }

  buatTombolKondisi();
  tampilkan("cerah"); // tampilan awal sambil menunggu deteksi
  elTombolDeteksi.addEventListener("click", deteksi);
  deteksi();
})();
