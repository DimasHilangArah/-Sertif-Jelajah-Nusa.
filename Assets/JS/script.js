// ===== HELPER =====
function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ===== NAVBAR =====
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

function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  function update() {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

// ===== DESTINATIONS: SHOWCASE (popular destinations slider) =====

function initDestinations() {
  const items = destinations.filter(function (item) {
    return item.starred;
  });

  const bgEl = document.getElementById("destBg");
  const infoEl = document.getElementById("destInfo");
  if (items.length === 0 || !bgEl || !infoEl) return;

  const titleEl = document.getElementById("destTitle");
  const locationEl = document.getElementById("destLocation");
  const descEl = document.getElementById("destDesc");
  const prevBtn = document.getElementById("destPrev");
  const nextBtn = document.getElementById("destNext");
  const counterEl = document.getElementById("destPage");

  const total = items.length;
  const FADE_MS = 300;

  let activeIndex = 0;
  let fadeTimer;

  function fillInfo() {
    const item = items[activeIndex];
    const detailLink = document.getElementById("destDetailLink");

    if (detailLink) {
      detailLink.href = "detail.html?id=" + encodeURIComponent(item.id);
    }

    bgEl.src = item.image;
    titleEl.textContent = item.name;
    locationEl.textContent = item.location;
    descEl.textContent = item.desc;
    counterEl.textContent = activeIndex + 1 + " / " + total;
  }

  function setFading(isFading) {
    bgEl.classList.toggle("is-changing", isFading);
    infoEl.classList.toggle("is-changing", isFading);
  }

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

  nextBtn.addEventListener("click", function () {
    goTo(activeIndex + 1);
  });

  // Disable the arrows when only one destination is available
  prevBtn.disabled = total <= 1;
  nextBtn.disabled = total <= 1;

  fillInfo();
}

// ===== DESTINATIONS: EXPLORER (grid + filter + search) =====
const state = { category: "all", query: "" };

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

  // Star at the top center of the photo (only for starred destinations)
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

// Category and search are checked together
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

function playAnim(el, index) {
  el.style.setProperty("--i", Math.min(index, 8));
  el.classList.remove("dest-anim");
  void el.offsetWidth; // paksa reflow supaya animasi mulai ulang
  el.classList.add("dest-anim");
}

// true = the entire group is expanded
const expanded = {
  popular: false,
  other: false,
  packageRecommended: false,
  packageFavorite: false,
  packageOther: false,
};

function updateRows(key, animate) {
  const wrap = document.getElementById(GROUPS[key].wrap);
  const cols = Array.from(document.getElementById(GROUPS[key].grid).children);
  const toggle = wrap.querySelector(".dest-toggle");
  if (cols.length === 0) return;

  // Show everything first so the first row can be measured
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
    // Newly expanded: cards outside the first row appear in sequence
    cols.slice(perRow).forEach(function (col, i) {
      playAnim(col, i);
    });
  }
}

function renderGroup(key, list, animate) {
  const wrap = document.getElementById(GROUPS[key].wrap);
  const grid = document.getElementById(GROUPS[key].grid);
  const cols = list.map(createGridCard);

  wrap.hidden = list.length === 0; // Must run before measurement
  grid.replaceChildren(...cols);

  if (animate) {
    cols.forEach(function (col, i) {
      playAnim(col, i);
    });
  }
  updateRows(key);
}

function renderExplorer(animate) {
  const results = destinations.filter(matchesFilter);
  const popular = results.filter(function (d) {
    return d.starred;
  });
  const others = results.filter(function (d) {
    return !d.starred;
  });

  renderGroup("popular", popular, animate);
  renderGroup("other", others, animate);

  document.getElementById("destEmpty").hidden = results.length > 0;
}1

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

  // One listener for all "Lihat Detail" buttons in the grid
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

// ===== PACKAGES (kartu tiket + filter + search) =====
// Tempel DI BAWAH kode explorer (setelah updateRows/playAnim/GROUPS/expanded),
// di atas bagian "// ===== INIT =====".
// Memakai: createEl, GROUPS, expanded, playAnim, updateRows (script.js)
// dan array `packages` + `destinations` (data.js).

const PACKAGE_GROUP_KEYS = [
  "packageRecommended",
  "packageFavorite",
  "packageOther",
];

const pkgState = { category: "semua", query: "" };
let recommendedPackageIds = new Set();

function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

function packageDest(item) {
  return destinations.find(function (d) {
    return d.id === item.destinationId;
  });
}

// Barcode dibuat dari seed (id paket): bentuknya acak tapi SELALU sama
// untuk paket yang sama, jadi setiap tiket punya barcode sendiri.
function createBarcode(seed) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "ticket-barcode");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("preserveAspectRatio", "none");

  let n = 0;
  for (const ch of seed) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
  function next() {
    n = (n * 1664525 + 1013904223) >>> 0;
    return n >>> 16;
  }

  let x = 0;
  while (x < 110) {
    const w = 1 + (next() % 4); // lebar batang 1-4
    const gap = 1 + (next() % 3); // jarak antar batang 1-3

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

function createPackageCard(item) {
  const dest = packageDest(item);

  const col = createEl("div", "col-12 col-md-6 col-xl-3");
  const ticket = createEl("article", "ticket w-100");
  const body = createEl("div", "ticket-body");

  // --- Foto (diambil dari data destinasi) ---
  const photo = createEl("div", "ticket-photo");
  const img = createEl("img");
  img.src = dest.image;
  img.alt = dest.name;
  img.loading = "lazy";
  photo.append(img);

  // --- Info utama ---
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

  // --- Stub (bagian sobek): barcode + tombol ---
  const stub = createEl("div", "ticket-stub");
  // nomor tiket mengikuti urutan di array, bukan hasil filter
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

// Kategori paket = kategori destinasinya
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

function renderPackages(animate) {
  const results = packages.filter(matchesPackage);
  const recommended = results.filter(function (item) {
    return recommendedPackageIds.has(item.id);
  });
  const favorites = results.filter(function (item) {
    return item.starred;
  });

  renderPackageGroup("packageRecommended", recommended, animate);
  renderPackageGroup("packageFavorite", favorites, animate);
  renderPackageGroup("packageOther", results, animate);

  document.getElementById("packageEmpty").hidden = results.length > 0;
}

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

function initPackages() {
  const resultsEl = document.getElementById("packageResults");
  if (!resultsEl) return;

  const filters = document.querySelectorAll(".pkg-filter");
  const search = document.getElementById("packageSearch");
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
    const toggle = e.target.closest(".dest-toggle");
    if (!toggle) return;

    const key = toggle.dataset.group;
    expanded[key] = !expanded[key];
    updateRows(key, expanded[key]);
  });

  // Jumlah tiket per baris berubah saat layar diubah ukurannya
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

// ===== INIT =====
initNavbar();
initDestinations();
initExplorer();
initNavbarScroll();

// initPackages belum dibuat; dipanggil hanya kalau sudah ada
if (typeof initPackages === "function") initPackages();
