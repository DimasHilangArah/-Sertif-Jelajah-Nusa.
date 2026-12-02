// ===== HELPER =====
// Membuat elemen HTML dan mengisi class serta teks jika diberikan.
function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ===== NAVBAR =====
// Menandai tautan navbar sesuai section yang sedang terlihat.
function initNavbar() {
  const links = document.querySelectorAll(".navbar .nav-link");
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        links.forEach(function (link) {
          const isActive = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", isActive);

          if (isActive) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

// Mengubah tampilan navbar saat menu dibuka atau halaman digulir.
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const navbarCollapse = navbar.querySelector(".navbar-collapse");
  if (navbarCollapse) {
    navbarCollapse.addEventListener("show.bs.collapse", function () {
      navbar.classList.add("menu-open");
    });
    navbarCollapse.addEventListener("hidden.bs.collapse", function () {
      navbar.classList.remove("menu-open");
    });
  }

  // Memperbarui status navbar berdasarkan posisi scroll.
  function update() {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

// ===== SLIDER DESTINASI POPULER =====

// Menyiapkan slider destinasi populer beserta tombol navigasinya.
function initDestinations() {
  const items = destinations.filter(function (item) {
    return item.starred;
  });

  const bgEl = document.getElementById("destBg");
  const infoEl = document.getElementById("destInfo");
  if (items.length === 0 || !bgEl || !infoEl) return;

  const showcaseEl = bgEl.parentElement;
  const headingEl = showcaseEl.querySelector(".dest-heading");
  const titleEl = document.getElementById("destTitle");
  const locationEl = document.getElementById("destLocation");
  const descEl = document.getElementById("destDesc");
  const prevBtn = document.getElementById("destPrev");
  const nextBtn = document.getElementById("destNext");
  const counterEl = document.getElementById("destPage");
  const mobileQuery = window.matchMedia("(max-width: 767px)");

  const total = items.length;
  const FADE_MS = 300;

  let activeIndex = 0;
  let fadeTimer;

  // Menyesuaikan deskripsi destinasi dengan ukuran layar.
  function fillDescription(item) {
    descEl.textContent = mobileQuery.matches
      ? item.shortDesc || item.desc
      : item.desc;
  }

  // Mengisi informasi dan gambar untuk destinasi yang aktif.
  function fillInfo() {
    const item = items[activeIndex];
    const detailLink = document.getElementById("destDetailLink");

    if (detailLink) {
      detailLink.href = "detail.html?id=" + encodeURIComponent(item.id);
    }

    bgEl.src = item.image;
    titleEl.textContent = item.name;
    locationEl.textContent = item.location;
    fillDescription(item);
    counterEl.textContent = activeIndex + 1 + " / " + total;
  }

  // Mengaktifkan atau menonaktifkan efek transisi slider.
  function setFading(isFading) {
    showcaseEl.classList.toggle("is-changing", isFading);
    bgEl.classList.toggle("is-changing", isFading);
    infoEl.classList.toggle("is-changing", isFading);
    if (headingEl) headingEl.classList.toggle("is-changing", isFading);
  }

  // Berpindah ke item slider berikutnya atau sebelumnya.
  function goTo(index) {
    activeIndex = (index + total) % total;

    clearTimeout(fadeTimer);
    setFading(true);
    fadeTimer = setTimeout(function () {
      fillInfo();
      setFading(false);
    }, FADE_MS);
  }

  prevBtn.addEventListener("click", function () {
    goTo(activeIndex - 1);
  });

  mobileQuery.addEventListener("change", function () {
    fillDescription(items[activeIndex]);
  });

  nextBtn.addEventListener("click", function () {
    goTo(activeIndex + 1);
  });

  // Nonaktifkan tombol navigasi jika hanya ada satu destinasi.
  prevBtn.disabled = total <= 1;
  nextBtn.disabled = total <= 1;

  fillInfo();
}

// ===== PENJELAJAH DESTINASI =====
const state = { category: "all", query: "" };

// Membuat kartu destinasi untuk grid penjelajah.
function createGridCard(item) {
  const col = createEl("div", "col-6 col-md-4 col-xl-3");
  const card = createEl("article", "card dest-item h-100");
  card.classList.toggle("is-starred", item.starred);

  const imgWrap = createEl("div", "dest-item-img");
  const img = createEl("img");
  img.src = item.image;
  img.alt = item.name;
  img.loading = "lazy";
  imgWrap.append(img);

  // Tampilkan tanda populer pada foto destinasi pilihan.
  if (item.starred) {
    const star = createEl("i", "fa-solid fa-star dest-item-star");
    star.setAttribute("role", "img");
    star.setAttribute("aria-label", "Destinasi populer");
    imgWrap.append(star);
  }

  const loc = createEl("p", "dest-item-loc");
  loc.append(createEl("i", "fa-solid fa-location-dot"), " " + item.location);

  const btn = createEl("a", "btn btn-orange btn-sm w-100", "Lihat Detail");
  btn.href = "detail.html?id=" + encodeURIComponent(item.id);

  const body = createEl("div", "card-body");
  body.append(
    createEl("h5", "dest-item-name", item.name),
    loc,
    createEl("p", "dest-item-desc", item.shortDesc),
    btn,
  );

  card.append(imgWrap, body);
  col.append(card);
  return col;
}

// Memeriksa kecocokan destinasi dengan filter kategori dan pencarian.
function matchesFilter(item) {
  const q = state.query.trim().toLowerCase();
  const categories = item.category.map(function (c) {
    return c.toLowerCase();
  });

  const byCategory =
    state.category === "all" || categories.includes(state.category);

  const byQuery =
    q === "" ||
    [item.name, item.location, ...categories].join(" ").toLowerCase().includes(q);

  return byCategory && byQuery;
}

const GROUPS = {
  popular: { wrap: "destPopularWrap", grid: "destGridPopular" },
  other: { wrap: "destOtherWrap", grid: "destGridOther" },
  packageRecommended: {
    wrap: "packageRecommendedWrap",
    grid: "packageRecommendedGrid",
  },
  packageFavorite: {
    wrap: "packageFavoriteWrap",
    grid: "packageFavoriteGrid",
  },
  packageOther: { wrap: "packageOtherWrap", grid: "packageOtherGrid" },
};

// Memulai ulang animasi kartu dengan jeda sesuai urutan.
function playAnim(el, index) {
  el.style.setProperty("--i", Math.min(index, 8));
  el.classList.remove("dest-anim");
  void el.offsetWidth; // Paksa reflow agar animasi dimulai ulang.
  el.classList.add("dest-anim");
}

// Menyimpan status apakah setiap grup kartu sedang diperluas.
const expanded = {
  popular: false,
  other: false,
  packageRecommended: false,
  packageFavorite: false,
  packageOther: false,
};

// Mengatur jumlah kartu yang terlihat dan status tombol perluasan.
function updateRows(key, animate) {
  const wrap = document.getElementById(GROUPS[key].wrap);
  const cols = Array.from(document.getElementById(GROUPS[key].grid).children);
  const toggle = wrap.querySelector(".dest-toggle");
  if (cols.length === 0) return;

  // Tampilkan semua kartu sementara untuk mengukur jumlah kolom pada baris pertama.
  cols.forEach(function (col) {
    col.hidden = false;
  });

  const firstTop = cols[0].offsetTop;
  const perRow = cols.filter(function (col) {
    return col.offsetTop === firstTop;
  }).length;
  const hasMore = cols.length > perRow;

  toggle.hidden = !hasMore;
  toggle.textContent = expanded[key] ? "Lihat Lebih Sedikit" : "Lihat Semuanya";
  toggle.setAttribute("aria-expanded", expanded[key]);

  if (hasMore && !expanded[key]) {
    cols.forEach(function (col, i) {
      col.hidden = i >= perRow;
    });
  } else if (hasMore && animate) {
    // Tampilkan kartu di luar baris pertama secara berurutan saat grup diperluas.
    cols.slice(perRow).forEach(function (col, i) {
      playAnim(col, i);
    });
  }
}

// Merender satu grup kartu destinasi dan memperbarui tata letaknya.
function renderGroup(key, list, animate) {
  const wrap = document.getElementById(GROUPS[key].wrap);
  const grid = document.getElementById(GROUPS[key].grid);
  const cols = list.map(createGridCard);

  wrap.hidden = list.length === 0; // Terapkan visibilitas sebelum mengukur tata letak.
  grid.replaceChildren(...cols);

  if (animate) {
    cols.forEach(function (col, i) {
      playAnim(col, i);
    });
  }
  updateRows(key);
}

// Menyaring destinasi lalu membaginya ke grup populer dan lainnya.
function renderExplorer(animate) {
  const results = destinations.filter(matchesFilter);
  const isFiltered = state.category !== "all" || state.query.trim() !== "";
  const popular = isFiltered
    ? []
    : results.filter(function (d) {
        return d.starred;
      });
  const others = isFiltered
    ? results
    : results.filter(function (d) {
        return !d.starred;
      });

  renderGroup("popular", popular, animate);
  renderGroup("other", others, animate);

  document.getElementById("destEmpty").hidden = results.length > 0;
}1

// Menghubungkan kontrol filter, pencarian, modal, dan resize halaman.
function initExplorer() {
  const resultsEl = document.getElementById("destResults");
  if (!resultsEl) return;

  const filters = document.querySelectorAll(".dest-filter");
  const search = document.getElementById("destSearch");
  const modalEl = document.getElementById("destModal");

  if (modalEl) destModal = new bootstrap.Modal(modalEl);

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.category = btn.dataset.category;

      filters.forEach(function (b) {
        const isOn = b === btn;
        b.classList.toggle("active", isOn);
        b.setAttribute("aria-pressed", isOn);
      });

      renderExplorer(true);
    });
  });

  search.addEventListener("input", function () {
    state.query = search.value;
    renderExplorer();
  });

  // Gunakan satu listener untuk tombol detail dan perluasan di seluruh grid.
  resultsEl.addEventListener("click", function (e) {
    const toggle = e.target.closest(".dest-toggle");
    if (toggle) {
      const key = toggle.dataset.group;
      expanded[key] = !expanded[key];
      updateRows(key, expanded[key]);
      return;
    }

    const btn = e.target.closest("[data-id]");
    if (btn) openDestModal(btn.dataset.id);
  });

  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      updateRows("popular");
      updateRows("other");
    }, 150);
  });

  renderExplorer();
}

// ===== PACKAGES =====

const PACKAGE_GROUP_KEYS = [
  "packageRecommended",
  "packageFavorite",
  "packageOther",
];

const pkgState = { category: "semua", query: "" };
let recommendedPackageIds = new Set();

// Memformat angka sebagai nominal rupiah.
function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

// Mengambil data destinasi yang terhubung dengan paket.
function packageDest(item) {
  return destinations.find(function (d) {
    return d.id === item.destinationId;
  });
}

// Membuat barcode SVG yang konsisten untuk setiap identitas paket.
function createBarcode(seed) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "ticket-barcode");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("preserveAspectRatio", "none");

  let n = 0;
  for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  // Menghasilkan nilai berikutnya untuk menentukan lebar batang barcode.
  function next() {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n >>> 16;
  }

  let x = 0;
  while (x < 110) {
    const w = 1 + (next() % 4); // Lebar batang: 1-4.
    const gap = 1 + (next() % 3); // Jarak batang: 1-3.

    const bar = document.createElementNS(NS, "rect");
    bar.setAttribute("x", x);
    bar.setAttribute("y", 0);
    bar.setAttribute("width", w);
    bar.setAttribute("height", 40);
    svg.append(bar);

    x += w + gap;
  }
  svg.setAttribute("viewBox", "0 0 " + x + " 40");
  return svg;
}

// Membuat kartu tiket untuk satu paket perjalanan.
function createPackageCard(item) {
  const dest = packageDest(item);

  const col = createEl("div", "col-6 col-xl-3");
  const ticket = createEl("article", "ticket w-100");
  const body = createEl("div", "ticket-body");

  // --- Foto destinasi ---
  const photo = createEl("div", "ticket-photo");
  const img = createEl("img");
  img.src = dest.image;
  img.alt = dest.name;
  img.loading = "lazy";
  photo.append(img);

  // --- Informasi paket ---
  const main = createEl("div", "ticket-main");

  const place = createEl("p", "ticket-dest");
  place.append(createEl("i", "fa-solid fa-location-dot"), " " + dest.name);

  const meta = createEl("div", "ticket-meta");

  const duration = createEl("div");
  duration.append(
    createEl("span", "ticket-label", "Durasi"),
    createEl("span", "ticket-value", item.duration),
  );

  const price = createEl("div");
  price.append(
    createEl("span", "ticket-label", "Harga / orang"),
    createEl("strong", "ticket-price", formatRupiah(item.price)),
  );
  meta.append(duration, price);

  main.append(
    place,
    createEl("h3", "ticket-name", item.name),
    createEl("p", "ticket-highlight", item.highlight),
    meta,
  );

  // --- Bagian sobek ---
  const stub = createEl("div", "ticket-stub");
  // Nomor tiket mengikuti urutan paket dalam data.
  const code = "JN-" + String(packages.indexOf(item) + 1).padStart(4, "0");

  const btn = createEl("button", "btn btn-orange w-100", "Detail Paket");
  btn.type = "button";
  btn.dataset.package = item.id;
  btn.setAttribute("aria-label", "Detail Paket " + item.name);

  stub.append(createBarcode(item.id), createEl("span", "ticket-code", code), btn);

  body.append(photo, main, stub);
  ticket.append(body);
  col.append(ticket);
  return col;
}

// Memeriksa paket berdasarkan kategori destinasi dan kata pencarian.
function matchesPackage(item) {
  const dest = packageDest(item);
  const categories = dest.category.map(function (c) {
    return c.toLowerCase();
  });
  const q = pkgState.query.trim().toLowerCase();

  const byCategory =
    pkgState.category === "semua" || categories.includes(pkgState.category);

  const byQuery =
    q === "" ||
    [item.name, dest.name, item.highlight, ...categories]
      .join(" ")
      .toLowerCase()
      .includes(q);

  return byCategory && byQuery;
}

// Menyaring paket lalu menampilkannya ke grup yang sesuai.
function renderPackages(animate) {
  const results = packages.filter(matchesPackage);
  const isFiltered =
    pkgState.category !== "semua" || pkgState.query.trim() !== "";
  const recommended = isFiltered
    ? []
    : results.filter(function (item) {
        return recommendedPackageIds.has(item.id);
      });
  const favorites = isFiltered
    ? []
    : results.filter(function (item) {
        return item.starred;
      });

  renderPackageGroup("packageRecommended", recommended, animate);
  renderPackageGroup("packageFavorite", favorites, animate);
  renderPackageGroup("packageOther", results, animate);

  document.getElementById("packageEmpty").hidden = results.length > 0;
}

// Merender satu grup paket dan menata ulang baris kartu.
function renderPackageGroup(key, list, animate) {
  const wrap = document.getElementById(GROUPS[key].wrap);
  const grid = document.getElementById(GROUPS[key].grid);
  const cols = list.map(createPackageCard);

  wrap.hidden = list.length === 0;
  grid.replaceChildren(...cols);

  if (animate) {
    cols.forEach(function (col, i) {
      playAnim(col, i);
    });
  }

  updateRows(key);
}

// Memilih hingga tiga paket rekomendasi secara acak.
function chooseRecommendedPackages() {
  const shuffled = packages.slice();

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return new Set(
    shuffled.slice(0, 3).map(function (item) {
      return item.id;
    }),
  );
}

// Memperbarui status aktif dan panel dari tab detail paket.
function activatePackageDetailTab(activeTab) {
  const tabs = Array.from(
    document.querySelectorAll("#packageDetailTabs [data-package-tab]"),
  );

  tabs.forEach(function (tab) {
    const isActive = tab === activeTab;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !isActive;
  });
}

// Mengisi modal dengan informasi paket dan destinasi.
function renderPackageDetail(item) {
  const dest = packageDest(item);
  if (!dest) return;

  const image = document.getElementById("packageModalImg");
  image.src = dest.image;
  image.alt = "Pemandangan " + dest.name;
  document.getElementById("packageModalTitle").textContent = item.name;
  document.getElementById("packageModalDestination").textContent =
    dest.name === dest.location ? dest.name : dest.name + ", " + dest.location;
  document.getElementById("packageModalDuration").textContent = item.duration;
  document.getElementById("packageModalPrice").textContent = formatRupiah(
    item.price,
  );
  document.getElementById("packageModalHighlight").textContent = item.highlight;
  document.getElementById("packageModalDescription").textContent = dest.desc;
  document.getElementById("packageModalLocation").textContent = dest.location;
  document.getElementById("packageModalCategories").textContent =
    dest.category.join(", ");
  document.getElementById("packageModalBooking").href =
    "kustom.html?paket=" + encodeURIComponent(item.id);

  const bestTimeRow = document.getElementById("packageBestTimeRow");
  bestTimeRow.hidden = !dest.bestTime;
  document.getElementById("packageModalBestTime").textContent =
    dest.bestTime || "";

  const highlights = document.getElementById("packageModalHighlights");
  highlights.replaceChildren(
    ...dest.highlights.map(function (highlight) {
      return createEl("li", "", highlight);
    }),
  );
}

// Menghubungkan filter, pencarian, modal detail, dan tab paket.
function initPackages() {
  const resultsEl = document.getElementById("packageResults");
  if (!resultsEl) return;

  const filters = document.querySelectorAll(".pkg-filter");
  const search = document.getElementById("packageSearch");
  const detailModalEl = document.getElementById("packageModal");
  const detailModal = detailModalEl
    ? new bootstrap.Modal(detailModalEl)
    : null;
  const detailTabs = document.getElementById("packageDetailTabs");
  recommendedPackageIds = chooseRecommendedPackages();

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      pkgState.category = btn.dataset.category;

      filters.forEach(function (b) {
        const isOn = b === btn;
        b.classList.toggle("active", isOn);
        b.setAttribute("aria-pressed", isOn);
      });

      renderPackages(true);
    });
  });

  search.addEventListener("input", function () {
    pkgState.query = search.value;
    renderPackages();
  });

  resultsEl.addEventListener("click", function (e) {
    const detailButton = e.target.closest("[data-package]");
    if (detailButton) {
      const item = packages.find(function (pkg) {
        return pkg.id === detailButton.dataset.package;
      });

      if (!item || !detailModal) return;
      renderPackageDetail(item);
      activatePackageDetailTab(
        document.querySelector("#packageDetailTabs [data-package-tab]"),
      );
      detailModal.show();
      return;
    }

    const toggle = e.target.closest(".dest-toggle");
    if (!toggle) return;

    const key = toggle.dataset.group;
    expanded[key] = !expanded[key];
    updateRows(key, expanded[key]);
  });

  if (detailTabs) {
    detailTabs.addEventListener("click", function (e) {
      const tab = e.target.closest("[data-package-tab]");
      if (tab) activatePackageDetailTab(tab);
    });

    detailTabs.addEventListener("keydown", function (e) {
      const tabs = Array.from(
        detailTabs.querySelectorAll("[data-package-tab]"),
      );
      const currentIndex = tabs.indexOf(document.activeElement);
      let nextIndex = currentIndex;

      if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
      else if (e.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (e.key === "Home") nextIndex = 0;
      else if (e.key === "End") nextIndex = tabs.length - 1;
      else return;

      e.preventDefault();
      activatePackageDetailTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  }

  // Tata ulang jumlah kartu per baris saat ukuran layar berubah.
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      PACKAGE_GROUP_KEYS.forEach(function (key) {
        updateRows(key);
      });
    }, 150);
  });

  renderPackages();
}

// Mengatur tampilan ulasan agar sesuai dengan lebar layar.
function initReviews() {
  const section = document.getElementById("gallery");
  const button = document.getElementById("reviewsToggle");
  if (!section || !button) return;

  const responsiveQuery = window.matchMedia("(max-width: 1199px)");

  // Menampilkan atau menyembunyikan kontrol ulasan untuk layar kecil.
  function setResponsiveState(isResponsive) {
    section.classList.toggle("reviews-collapsed", isResponsive);
    section.classList.remove("reviews-expanded");
    button.hidden = !isResponsive;
    button.textContent = "Lihat Ulasan Lainnya";
    button.setAttribute("aria-expanded", "false");
  }

  button.addEventListener("click", function () {
    const isExpanded = section.classList.toggle("reviews-expanded");
    section.classList.toggle("reviews-collapsed", !isExpanded);
    button.textContent = isExpanded
      ? "Sembunyikan Ulasan"
      : "Lihat Ulasan Lainnya";
    button.setAttribute("aria-expanded", String(isExpanded));
  });

  responsiveQuery.addEventListener("change", function (event) {
    setResponsiveState(event.matches);
  });
  setResponsiveState(responsiveQuery.matches);
}

// Menangani simulasi pengiriman formulir kontak dan notifikasinya.
function initContactForm() {
  const form = document.getElementById("contactForm");
  const toast = document.getElementById("contactToast");
  const closeButton = document.getElementById("contactToastClose");
  if (!form || !toast || !closeButton) return;

  let dismissTimer;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    toast.hidden = false;
    clearTimeout(dismissTimer);
    dismissTimer = setTimeout(function () {
      toast.hidden = true;
    }, 5000);
  });

  closeButton.addEventListener("click", function () {
    clearTimeout(dismissTimer);
    toast.hidden = true;
  });
}

// ===== INIT =====
initNavbar();
initDestinations();
initExplorer();
initNavbarScroll();
initReviews();
initContactForm();

// Memulai paket; fungsi akan berhenti jika halaman tidak memiliki elemennya.
if (typeof initPackages === "function") initPackages();
