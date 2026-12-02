// ===== KUSTOMASI PERJALANAN (kustom.html) =====
// Memakai createEl() (dan createBarcode() kalau ada) dari script.js,
// serta array destinasi dari data.js.

const BG_FADE_MS = 300;
const MAX_TAMU = 20;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FACILITY_RATES = [
  { name: "Transportasi", rate: 0.1 },
  { name: "Penginapan", rate: 0.1 },
  { name: "Tiket masuk", rate: 0.03 },
  { name: "Pemandu", rate: 0.02 },
];

// Mendukung array bernama `destinations` maupun `destinasi`
const DEST_LIST =
  typeof destinations !== "undefined" ? destinations : destinasi;

// Harga dasar per orang untuk satu destinasi (paket standar).
// Destinasi yang punya paket di data.js otomatis memakai harga paketnya,
// supaya selalu sama dengan section Paket. Angka lainnya adalah CONTOH,
// silakan ubah sesuai kebutuhan.
const HARGA_DASAR = {
  bali: { price: 2450000, duration: "3 Hari 2 Malam" },
  bromo: { price: 1350000, duration: "2 Hari 1 Malam" },
  "raja-ampat": { price: 5750000, duration: "4 Hari 3 Malam" },
  "labuan-bajo": { price: 3950000, duration: "3 Hari 2 Malam" },
  borobudur: { price: 1150000, duration: "2 Hari 1 Malam" },
  "danau-toba": { price: 2650000, duration: "3 Hari 2 Malam" },
  lombok: { price: 2750000, duration: "3 Hari 2 Malam" },
  yogya: { price: 1450000, duration: "2 Hari 1 Malam" },
  "kawah-ijen": { price: 1650000, duration: "2 Hari 1 Malam" },
  dieng: { price: 1250000, duration: "2 Hari 1 Malam" },
  karimunjawa: { price: 2350000, duration: "3 Hari 2 Malam" },
  "gili-trawangan": { price: 2550000, duration: "3 Hari 2 Malam" },
  "tana-toraja": { price: 3250000, duration: "3 Hari 2 Malam" },
  ubud: { price: 2150000, duration: "3 Hari 2 Malam" },
};

// Mengambil elemen halaman berdasarkan ID.
function getEl(id) {
  return document.getElementById(id);
}

// Memformat angka sebagai nominal rupiah.
function rupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

// Menyusun keterangan persentase biaya fasilitas.
function facilityRateText() {
  return FACILITY_RATES.map(function (facility) {
    return facility.name + " " + Math.round(facility.rate * 100) + "%";
  }).join(", ");
}

// Menghitung biaya tambahan untuk fasilitas yang dipilih.
function calculateFacilityCharges(basePrice, selectedFacilities) {
  return FACILITY_RATES.filter(function (facility) {
    return selectedFacilities.includes(facility.name);
  }).map(function (facility) {
    return {
      name: facility.name,
      rate: facility.rate,
      amount: Math.round(basePrice * facility.rate),
    };
  });
}

// Menghasilkan tanggal lokal dalam format yang diterima input tanggal.
function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

// Mengubah tanggal ISO menjadi format tanggal Indonesia.
function formatTanggal(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Menghitung durasi perjalanan dari tanggal berangkat dan pulang.
function durationText(fromISO, toISO) {
  const nights = Math.round(
    (new Date(toISO + "T00:00:00") - new Date(fromISO + "T00:00:00")) /
      86400000,
  );
  return nights > 0 ? nights + 1 + " Hari " + nights + " Malam" : "1 Hari";
}

// Menentukan harga paket terpilih atau harga standar destinasi.
function priceFor(item, selectedPackage) {
  const pkg =
    selectedPackage ||
    packages.find(function (p) {
      return p.destinationId === item.id;
    });

  if (pkg) {
    return { price: pkg.price, duration: pkg.duration, label: pkg.name };
  }

  const base = HARGA_DASAR[item.id];
  if (!base) return null;
  return {
    price: base.price,
    duration: base.duration,
    label: "Paket " + item.name,
  };
}

// ----- Struk -----
// Membuat satu baris label dan nilai pada struk.
function receiptRow(label, value, extra) {
  const row = createEl("div", "receipt-row" + (extra ? " " + extra : ""));
  row.append(
    createEl("span", "receipt-label", label),
    createEl("span", "receipt-value", value),
  );
  return row;
}

// Membuat garis pemisah antarbagian struk.
function receiptLine() {
  return createEl("div", "receipt-line");
}

// Mengisi struk dengan data permintaan dan rincian estimasi harga.
function buildReceipt(d) {
  const box = getEl("kReceipt");
  box.replaceChildren();

  box.append(
    createEl("p", "receipt-brand", "JELAJAHNUSA"),
    createEl("p", "receipt-sub", "Struk Permintaan Kustomasi"),
    receiptLine(),
    receiptRow("Kode", d.code),
    receiptRow("Dibuat", d.created),
    receiptLine(),
    receiptRow("Nama", d.nama),
    receiptRow("Email", d.email),
    receiptRow("Paket", d.paket),
    receiptRow("Destinasi", d.destinasi),
    receiptRow("Berangkat", d.berangkat),
    receiptRow("Pulang", d.pulang),
    receiptRow("Durasi", d.durasi),
    receiptRow("Wisatawan", d.tamu + " orang"),
    receiptRow("Fasilitas", d.fasilitas),
  );

  if (d.catatan) box.append(receiptRow("Catatan", d.catatan));

  box.append(receiptLine());

  if (d.price) {
    const facilityRows = d.facilityCharges.map(function (facility) {
      return receiptRow(
        facility.name + " (+" + Math.round(facility.rate * 100) + "%)",
        "+" + rupiah(facility.amount),
      );
    });

    box.append(
      receiptLine(),
      receiptRow("Harga / orang", rupiah(d.price.price)),
      createEl(
        "p",
        "receipt-hint",
        (d.paket === "Kustom" ? "Paket standar " : "Paket terpilih ") +
          d.price.label +
          " (" +
          d.price.duration +
          ")",
      ),
      ...facilityRows,
      receiptRow("Total / orang", rupiah(d.pricePerPerson), "is-subtotal"),
      receiptRow("Wisatawan", "x " + d.tamu),
      receiptRow(
        "TOTAL",
        rupiah(d.pricePerPerson * d.tamu),
        "is-total",
      ),
      createEl(
        "p",
        "receipt-hint",
        "Tambahan fasilitas dihitung per orang dari harga dasar. Tarif: " +
          facilityRateText() +
          ". Penawaran akhir dikonfirmasi tim JelajahNusa.",
      ),
    );
  } else {
    box.append(
      createEl(
        "p",
        "receipt-hint",
        "Harga akan dikonfirmasi oleh tim JelajahNusa.",
      ),
    );
  }

  box.append(receiptLine());

  if (typeof createBarcode === "function") {
    const barcode = createBarcode(d.code);
    barcode.setAttribute("class", "receipt-barcode");
    box.append(barcode);
  }

  box.append(
    createEl("p", "receipt-code", d.code),
    createEl(
      "p",
      "receipt-note",
      "Terima kasih telah merencanakan perjalanan bersama JelajahNusa. " +
        "Struk ini hanya simulasi dan bukan bukti pembayaran.",
    ),
  );
}

// Menyiapkan form kustomasi, pilihan paket, validasi, dan interaksi halaman.
function initKustom() {
  const form = getEl("kustomForm");
  if (!form) return;

  const page = getEl("kustomPage");
  const bg = getEl("kustomBg");
  const preview = getEl("kustomPreview");

  const f = {
    nama: getEl("kNama"),
    email: getEl("kEmail"),
    destinasi: getEl("kDestinasi"),
    tamu: getEl("kTamu"),
    berangkat: getEl("kBerangkat"),
    pulang: getEl("kPulang"),
    catatan: getEl("kCatatan"),
  };

  const packagePicker = getEl("kPackagePicker");
  const packageCategories = getEl("kPackageCategories");
  const packageList = getEl("kPackageList");
  const packageSearch = getEl("kPackageSearch");
  const packagePageLabel = getEl("kPackagePageLabel");
  const packagePageSize = 4;
  const packagePickerState = { category: "semua", query: "", page: 1 };
  let selectedPackage = null;
  let detachedPackageDuration = "";

  // Urutan = urutan di form; label dipakai di notifikasi
  const FIELDS = [
    [f.nama, "Nama Lengkap"],
    [f.email, "Email"],
    [f.destinasi, "Destinasi"],
    [f.tamu, "Wisatawan"],
    [f.berangkat, "Tanggal Berangkat"],
    [f.pulang, "Tanggal Pulang"],
  ];

  f.tamu.min = 1;
  f.tamu.max = MAX_TAMU;

  // --- Isi pilihan destinasi dari data.js ---
  DEST_LIST.forEach(function (d) {
    const opt = createEl("option", "", d.name);
    opt.value = d.id;
    f.destinasi.append(opt);
  });

  // Mengambil destinasi yang sedang dipilih pada form.
  function selectedDestination() {
    return DEST_LIST.find(function (d) {
      return d.id === f.destinasi.value;
    });
  }

  // Mengambil destinasi terkait paket atau memberi error jika tidak ditemukan.
  function packageDestination(item) {
    const destination = DEST_LIST.find(function (d) {
      return d.id === item.destinationId;
    });
    if (!destination) {
      throw new Error("Destinasi untuk paket " + item.name + " tidak ditemukan.");
    }
    return destination;
  }

  // Menyamakan tampilan tombol dengan mode perjalanan yang aktif.
  function updateModeButtons() {
    const packageMode = selectedPackage !== null || !packagePicker.hidden;
    const customButton = getEl("kModeCustom");
    const packageButton = getEl("kModePackage");

    customButton.classList.toggle("btn-orange", !packageMode);
    customButton.classList.toggle("btn-outline-secondary", packageMode);
    customButton.setAttribute("aria-pressed", String(!packageMode));
    packageButton.classList.toggle("btn-orange", packageMode);
    packageButton.classList.toggle("btn-outline-secondary", !packageMode);
    packageButton.setAttribute("aria-pressed", String(packageMode));
  }

  // Membuat tombol filter kategori untuk pemilih paket.
  function renderPackageCategories() {
    const categories = Array.from(
      new Set(
        packages.reduce(function (all, item) {
          return all.concat(packageDestination(item).category);
        }, []),
      ),
    ).sort();
    const options = ["semua", ...categories.map(function (category) {
      return category.toLowerCase();
    })];

    packageCategories.replaceChildren(
      ...options.map(function (category) {
        const label =
          category === "semua"
            ? "Semua"
            : category.charAt(0).toUpperCase() + category.slice(1);
        const button = createEl(
          "button",
          "k-package-filter" +
            (packagePickerState.category === category ? " active" : ""),
          label,
        );
        button.type = "button";
        button.dataset.category = category;
        button.setAttribute(
          "aria-pressed",
          String(packagePickerState.category === category),
        );
        return button;
      }),
    );
  }

  // Menampilkan hasil pencarian paket dengan pagination.
  function renderPackageOptions() {
    const query = packagePickerState.query.trim().toLowerCase();
    const results = packages.filter(function (item) {
      const destination = packageDestination(item);
      const categories = destination.category.map(function (category) {
        return category.toLowerCase();
      });
      const matchesCategory =
        packagePickerState.category === "semua" ||
        categories.includes(packagePickerState.category);
      const matchesQuery =
        query === "" ||
        [item.name, destination.name, item.highlight, ...categories]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesQuery;
    });
    const pageCount = Math.max(1, Math.ceil(results.length / packagePageSize));
    packagePickerState.page = Math.min(packagePickerState.page, pageCount);

    const start = (packagePickerState.page - 1) * packagePageSize;
    const currentPageItems = results.slice(start, start + packagePageSize);
    packageList.replaceChildren(
      ...currentPageItems.map(function (item) {
        const destination = packageDestination(item);
        const card = createEl("article", "k-package-option");
        const details = createEl("div", "k-package-option-details");
        const button = createEl(
          "button",
          "btn btn-orange btn-sm",
          selectedPackage && selectedPackage.id === item.id
            ? "Terpilih"
            : "Pilih Paket",
        );

        details.append(
          createEl("h4", "k-package-option-name", item.name),
          createEl(
            "p",
            "k-package-option-meta",
            destination.name + " | " + item.duration,
          ),
          createEl("p", "k-package-option-highlight", item.highlight),
          createEl("strong", "k-package-option-price", rupiah(item.price)),
        );
        button.type = "button";
        button.dataset.packageId = item.id;
        button.disabled = Boolean(
          selectedPackage && selectedPackage.id === item.id,
        );
        card.append(details, button);
        return card;
      }),
    );

    if (results.length === 0) {
      packageList.append(
        createEl("p", "k-package-empty", "Paket tidak ditemukan."),
      );
    }

    packagePageLabel.textContent =
      "Halaman " + packagePickerState.page + " dari " + pageCount;
    getEl("kPackagePrev").disabled = packagePickerState.page === 1;
    getEl("kPackageNext").disabled = packagePickerState.page === pageCount;
  }

  // Membuka pemilih paket dan memperbarui isinya.
  function openPackagePicker() {
    packagePicker.hidden = false;
    renderPackageCategories();
    renderPackageOptions();
    updateModeButtons();
  }

  // Menutup pemilih paket dan memperbarui status tombol mode.
  function closePackagePicker() {
    packagePicker.hidden = true;
    updateModeButtons();
  }

  // Mengisi form dengan paket terpilih dan memperbarui estimasinya.
  function selectPackage(item) {
    const destination = packageDestination(item);
    selectedPackage = item;
    getEl("kPaket").value = item.id;
    f.destinasi.value = destination.id;
    f.destinasi.disabled = true;
    f.pulang.disabled = true;
    getEl("kPulangHelp").hidden = false;
    getEl("kSelectedPackageName").textContent =
      "Paket dipilih: " + item.name + " (" + item.duration + ")";
    getEl("kSelectedPackage").hidden = false;
    setError(f.destinasi, "");
    setError(f.pulang, "");
    renderAlert();

    showDestination(destination);
    f.pulang.min = f.berangkat.value || todayISO();
    if (f.berangkat.value) setPackageReturnDate();
    else f.pulang.value = "";

    updateDuration();
    updatePrice();
    closePackagePicker();
  }

  // Menghapus paket terpilih dan mengaktifkan kembali mode kustom.
  function selectCustomMode() {
    if (selectedPackage) {
      detachedPackageDuration = selectedPackage.duration;
    }
    selectedPackage = null;
    getEl("kPaket").value = "";
    getEl("kSelectedPackage").hidden = true;
    f.destinasi.disabled = false;
    f.pulang.disabled = false;
    getEl("kPulangHelp").hidden = true;
    closePackagePicker();
    updateDuration();
    updatePrice();
  }

  // --- Background foto mengikuti destinasi yang dipilih ---
  let fadeTimer;

  // Memperbarui foto dan ringkasan berdasarkan destinasi terpilih.
  function showDestination(item) {
    clearTimeout(fadeTimer);
    bg.onload = null;

    preview.hidden = !item;
    page.classList.toggle("has-photo", Boolean(item));
    bg.classList.add("is-changing"); // fade out

    if (!item) return;

    getEl("kPreviewName").textContent = item.name;
    getEl("kPreviewLoc").textContent = item.location;
    getEl("kPreviewDesc").textContent = item.shortDesc;

    fadeTimer = setTimeout(function () {
      // foto sama: tidak perlu dimuat ulang
      if (bg.getAttribute("src") === item.image) {
        bg.classList.remove("is-changing");
        return;
      }
      bg.onload = function () {
        bg.classList.remove("is-changing"); // fade in setelah foto siap
      };
      bg.src = item.image;
    }, BG_FADE_MS);
  }

  // --- Tanggal: tidak boleh sebelum hari ini ---
  const today = todayISO();
  f.berangkat.min = today;
  f.pulang.min = today;

  // Mengambil jumlah malam dari durasi paket.
  function packageNightCount(item) {
    const match = item.duration.match(/(\d+)\s*Hari(?:\s*(\d+)\s*Malam)?/i);
    if (!match) {
      throw new Error("Durasi paket tidak valid: " + item.duration);
    }
    return match[2] === undefined
      ? Math.max(Number(match[1]) - 1, 0)
      : Number(match[2]);
  }

  // Mengatur tanggal pulang berdasarkan durasi paket.
  function setPackageReturnDate() {
    if (!selectedPackage || !f.berangkat.value) return;

    const returnDate = new Date(f.berangkat.value + "T00:00:00");
    returnDate.setDate(returnDate.getDate() + packageNightCount(selectedPackage));
    f.pulang.value = [
      returnDate.getFullYear(),
      String(returnDate.getMonth() + 1).padStart(2, "0"),
      String(returnDate.getDate()).padStart(2, "0"),
    ].join("-");
    f.pulang.min = f.berangkat.value;
  }

  // Memperbarui teks durasi perjalanan yang ditampilkan.
  function updateDuration() {
    if (selectedPackage) {
      getEl("kDurasiRow").hidden = false;
      getEl("kDurasi").textContent =
        "Durasi paket: " + selectedPackage.duration;
      return;
    }

    const a = f.berangkat.value;
    const b = f.pulang.value;
    const ok = a !== "" && b !== "" && b >= a;

    getEl("kDurasiRow").hidden = !ok && detachedPackageDuration === "";
    if (ok) {
      getEl("kDurasi").textContent = "Durasi perjalanan: " + durationText(a, b);
    } else if (detachedPackageDuration !== "") {
      getEl("kDurasi").textContent =
        "Durasi perjalanan: " + detachedPackageDuration;
    }
  }

  // --- Estimasi biaya: harga destinasi x jumlah wisatawan ---
  // Memvalidasi jumlah wisatawan dan menghasilkan pesan kesalahan.
  function tamuMessage() {
    const raw = f.tamu.value.trim();
    const n = Number(raw);

    if (raw === "") return "Jumlah wisatawan tidak boleh kosong.";
    if (!Number.isInteger(n) || n < 1) return "Minimal 1 wisatawan.";
    if (n > MAX_TAMU) return "Maksimal " + MAX_TAMU + " wisatawan per permintaan.";
    return "";
  }

  // Menghitung dan menampilkan estimasi biaya perjalanan.
  function updatePrice() {
    const item = selectedDestination();
    const info = item ? priceFor(item, selectedPackage) : null;
    const tamuOk = tamuMessage() === "";
    const tamu = Number(f.tamu.value);

    const empty = getEl("kPriceEmpty");
    getEl("kPriceBody").hidden = !info;
    empty.hidden = Boolean(info);

    if (!item) {
      empty.textContent = "Pilih destinasi untuk melihat estimasi biaya.";
      return;
    }
    if (!info) {
      empty.textContent =
        "Harga untuk destinasi ini akan dikonfirmasi oleh tim JelajahNusa.";
      return;
    }

    getEl("kPricePer").textContent = rupiah(info.price);
    const facilityCharges = calculateFacilityCharges(
      info.price,
      checkedFacilities(),
    );
    const facilityTotal = facilityCharges.reduce(function (total, facility) {
      return total + facility.amount;
    }, 0);
    getEl("kPriceFacilities").replaceChildren(
      ...facilityCharges.map(function (facility) {
        const row = createEl("div", "kustom-price-row");
        row.append(
          createEl(
            "span",
            "",
            facility.name +
              " (+" +
              Math.round(facility.rate * 100) +
              "%)",
          ),
          createEl("span", "", "+" + rupiah(facility.amount)),
        );
        return row;
      }),
    );
    getEl("kPricePersonTotal").textContent = rupiah(
      info.price + facilityTotal,
    );
    getEl("kPriceQty").textContent = tamuOk ? tamu + " orang" : "-";
    getEl("kPriceTotal").textContent = tamuOk
      ? rupiah((info.price + facilityTotal) * tamu)
      : "-";
    getEl("kPriceNote").textContent =
      (selectedPackage ? "Berdasarkan paket yang dipilih: " : "Paket standar ") +
      info.label +
      " (" +
      info.duration +
      "). Tambahan fasilitas dihitung dari harga dasar per orang: " +
      facilityRateText() +
      ". Penawaran akhir dikonfirmasi tim kami.";
  }

  // --- Validasi ---
  // Menampilkan atau menghapus status error pada satu field.
  function setError(field, message) {
    field.classList.toggle("is-invalid", message !== "");
    getEl(field.id + "Error").textContent = message;
  }

  // Mengambil daftar fasilitas yang dicentang.
  function checkedFacilities() {
    return Array.from(
      form.querySelectorAll('input[name="fasilitas"]:checked'),
    ).map(function (input) {
      return input.value;
    });
  }

  // Menampilkan atau menghapus status error pada fasilitas.
  function setFacilityError(message) {
    const el = getEl("kFasilitasError");
    el.textContent = message;
    el.classList.toggle("d-block", message !== "");
  }

  // Menampilkan ringkasan validasi dan tautan ke field bermasalah.
  function renderAlert() {
    const alertBox = getEl("kustomAlert");
    const list = getEl("kAlertList");
    list.replaceChildren();

    // Menambahkan satu kesalahan ke ringkasan beserta tautan ke field.
    function addItem(label, message, target) {
      const li = createEl("li");
      const link = createEl("button", "kustom-alert-link", label);
      link.type = "button";
      link._target = target;
      li.append(link, " - " + message);
      list.append(li);
    }

    FIELDS.forEach(function (pair) {
      if (pair[0].classList.contains("is-invalid")) {
        addItem(pair[1], getEl(pair[0].id + "Error").textContent, pair[0]);
      }
    });

    const facilityMsg = getEl("kFasilitasError").textContent;
    if (facilityMsg !== "") addItem("Fasilitas", facilityMsg, getEl("kF1"));

    alertBox.hidden = list.children.length === 0;
    return list.children.length;
  }

  // Klik nama kolom di notifikasi: langsung loncat ke kolomnya
  getEl("kAlertList").addEventListener("click", function (e) {
    const link = e.target.closest(".kustom-alert-link");
    if (!link) return;
    link._target.scrollIntoView({ behavior: "smooth", block: "center" });
    link._target.focus({ preventScroll: true });
  });

  // Memeriksa input dan menentukan apakah form dapat dikirim.
  function validateForm() {
    const invalid = [];

    // Memperbarui status field dan menyimpan field yang tidak valid.
    function check(field, message) {
      setError(field, message);
      if (message !== "") invalid.push(field);
    }

    // Nama
    check(
      f.nama,
      f.nama.value.trim().length < 3 ? "Nama lengkap minimal 3 karakter." : "",
    );

    // Email
    const email = f.email.value.trim();
    let emailMsg = "";
    if (email === "") emailMsg = "Email tidak boleh kosong.";
    else if (!EMAIL_RE.test(email))
      emailMsg = "Format email belum valid, contoh: nama@email.com.";
    check(f.email, emailMsg);

    // Destinasi
    check(f.destinasi, f.destinasi.value === "" ? "Pilih destinasi tujuan." : "");

    // Jumlah wisatawan (maks 20)
    check(f.tamu, tamuMessage());

    // Tanggal
    const a = f.berangkat.value;
    const b = f.pulang.value;

    let aMsg = "";
    if (a === "") aMsg = "Pilih tanggal berangkat.";
    else if (a < today) aMsg = "Tanggal berangkat tidak boleh sebelum hari ini.";
    check(f.berangkat, aMsg);

    let bMsg = "";
    if (selectedPackage) {
      if (a !== "" && b === "")
        bMsg = "Tanggal pulang paket belum dapat dihitung.";
    } else if (b === "") {
      bMsg = "Pilih tanggal pulang.";
    } else if (a !== "" && b < a) {
      bMsg = "Tanggal pulang tidak boleh sebelum tanggal berangkat.";
    }
    check(f.pulang, bMsg);

    // Fasilitas: minimal satu
    const noFacility = checkedFacilities().length === 0;
    setFacilityError(noFacility ? "Pilih minimal satu fasilitas." : "");

    const count = renderAlert();

    if (count > 0) {
      // Naikkan kartu ke atas supaya notifikasi terlihat, lalu fokus ke kolom pertama
      getEl("kustomCard").scrollIntoView({ behavior: "smooth", block: "start" });
      const first = invalid[0] || getEl("kF1");
      first.focus({ preventScroll: true });
    }

    return count === 0;
  }

  // Error hilang begitu kolomnya diperbaiki (notifikasi ikut diperbarui)
  [f.nama, f.email, f.destinasi, f.berangkat, f.pulang].forEach(function (field) {
    const evt = field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(evt, function () {
      setError(field, "");
      renderAlert();
    });
  });

  // Wisatawan dicek langsung (supaya angka di atas 20 langsung ketahuan)
  f.tamu.addEventListener("input", function () {
    setError(f.tamu, tamuMessage());
    renderAlert();
    updatePrice();
  });

  form.querySelectorAll('input[name="fasilitas"]').forEach(function (box) {
    box.addEventListener("change", function () {
      setFacilityError("");
      renderAlert();
      updatePrice();
    });
  });

  f.destinasi.addEventListener("change", function () {
    showDestination(selectedDestination());
    updatePrice();
  });

  getEl("kModeCustom").addEventListener("click", selectCustomMode);
  getEl("kRemovePackage").addEventListener("click", selectCustomMode);
  getEl("kModePackage").addEventListener("click", openPackagePicker);
  getEl("kPackagePickerClose").addEventListener("click", closePackagePicker);

  packageCategories.addEventListener("click", function (e) {
    const button = e.target.closest("[data-category]");
    if (!button) return;

    packagePickerState.category = button.dataset.category;
    packagePickerState.page = 1;
    renderPackageCategories();
    renderPackageOptions();
  });

  packageSearch.addEventListener("input", function () {
    packagePickerState.query = packageSearch.value;
    packagePickerState.page = 1;
    renderPackageOptions();
  });

  packageList.addEventListener("click", function (e) {
    const button = e.target.closest("[data-package-id]");
    if (!button) return;

    const item = packages.find(function (pkg) {
      return pkg.id === button.dataset.packageId;
    });
    if (!item) {
      throw new Error("Paket yang dipilih tidak ditemukan.");
    }
    selectPackage(item);
  });

  getEl("kPackagePrev").addEventListener("click", function () {
    if (packagePickerState.page <= 1) return;
    packagePickerState.page -= 1;
    renderPackageOptions();
  });

  getEl("kPackageNext").addEventListener("click", function () {
    packagePickerState.page += 1;
    renderPackageOptions();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !packagePicker.hidden) closePackagePicker();
  });

  f.berangkat.addEventListener("change", function () {
    if (!selectedPackage) detachedPackageDuration = "";
    f.pulang.min = f.berangkat.value || today;
    if (selectedPackage) setPackageReturnDate();
    updateDuration();
  });
  f.pulang.addEventListener("change", function () {
    if (!selectedPackage) detachedPackageDuration = "";
    updateDuration();
  });

  // --- Kirim (simulasi) ---
  // Membuat struk dan menampilkan konfirmasi setelah validasi berhasil.
  function showSuccess() {
    const item = selectedDestination();
    const a = f.berangkat.value;
    const b = f.pulang.value;
    const price = priceFor(item, selectedPackage);
    const facilityCharges = price
      ? calculateFacilityCharges(price.price, checkedFacilities())
      : [];
    const facilityTotal = facilityCharges.reduce(function (total, facility) {
      return total + facility.amount;
    }, 0);

    buildReceipt({
      code: "KS-" + String(Math.floor(1000 + Math.random() * 9000)),
      created: new Date().toLocaleString("id-ID", {
        dateStyle: "long",
        timeStyle: "short",
      }),
      nama: f.nama.value.trim(),
      email: f.email.value.trim(),
      paket: selectedPackage ? selectedPackage.name : "Kustom",
      destinasi: item.name + ", " + item.location,
      berangkat: formatTanggal(a),
      pulang: formatTanggal(b),
      durasi: selectedPackage
        ? selectedPackage.duration
        : durationText(a, b),
      tamu: Number(f.tamu.value),
      fasilitas: checkedFacilities().join(", "),
      catatan: f.catatan.value.trim(),
      price: price,
      facilityCharges: facilityCharges,
      pricePerPerson: price ? price.price + facilityTotal : 0,
    });

    getEl("kustomAlert").hidden = true;
    form.hidden = true;
    getEl("kustomSuccess").hidden = false;
    getEl("kustomCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) showSuccess();
  });

  getEl("kPrint").addEventListener("click", function () {
    window.print();
  });

  getEl("kReset").addEventListener("click", function () {
    form.reset();
    selectedPackage = null;
    detachedPackageDuration = "";
    getEl("kPaket").value = "";
    getEl("kSelectedPackage").hidden = true;
    getEl("kPulangHelp").hidden = true;
    f.destinasi.disabled = false;
    f.pulang.disabled = false;
    packagePickerState.category = "semua";
    packagePickerState.query = "";
    packagePickerState.page = 1;
    packageSearch.value = "";
    closePackagePicker();
    FIELDS.forEach(function (pair) {
      setError(pair[0], "");
    });
    setFacilityError("");
    renderAlert();

    f.pulang.min = today;
    updateDuration();
    showDestination(null);
    updatePrice();

    getEl("kustomSuccess").hidden = true;
    form.hidden = false;
  });

  const params = new URLSearchParams(window.location.search);
  const prePackageId = params.get("paket");
  const prePackage = packages.find(function (item) {
    return item.id === prePackageId;
  });

  if (prePackage) {
    selectPackage(prePackage);
  } else {
    const preDestinationId = params.get("destinasi");
    const preDestination = DEST_LIST.find(function (item) {
      return item.id === preDestinationId;
    });
    if (preDestination) {
      f.destinasi.value = preDestination.id;
      showDestination(preDestination);
    }
  }

  updateModeButtons();
  updatePrice();
}

initKustom();