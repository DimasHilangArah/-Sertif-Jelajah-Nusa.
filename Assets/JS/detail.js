// ===== DETAIL DESTINASI =====
// Membaca parameter ?id=... dari URL, lalu mengisi halaman dari data.js.

// Memuat detail destinasi dari parameter URL dan mengisi konten halaman.
function initDetail() {
  const id = new URLSearchParams(window.location.search).get("id");
  const item = destinations.find(function (destination) {
    return destination.id === id;
  });

  const content = document.getElementById("detailContent");
  const notFound = document.getElementById("detailNotFound");

  // Tampilkan pesan jika ID tidak ada atau tidak cocok dengan data.
  if (!item) {
    content.hidden = true;
    notFound.hidden = false;
    document.title = "Destinasi tidak ditemukan | JelajahNusa";
    return;
  }

  document.title = item.name + " | JelajahNusa";

  // --- Hero ---
  const bg = document.getElementById("detailBg");
  bg.src = item.image;

  document.getElementById("detailCrumb").textContent = item.name;
  document.getElementById("detailTitle").textContent = item.name;
  document.getElementById("detailLocation").textContent = item.location;

  const badges = document.getElementById("detailBadges");
  if (item.starred) {
    const star = createEl("span", "detail-badge is-star");
    star.append(createEl("i", "fa-solid fa-star"), " Populer");
    badges.append(star);
  }
  item.category.forEach(function (c) {
    badges.append(createEl("span", "detail-badge", c));
  });

  // --- Deskripsi ---
  document.getElementById("detailDesc").textContent = item.desc;

  // --- Highlight ---
  const hlWrap = document.getElementById("detailHighlightsWrap");
  const hlList = document.getElementById("detailHighlights");

  if (item.highlights && item.highlights.length > 0) {
    item.highlights.forEach(function (text) {
      const li = createEl("li");
      li.append(
        createEl("i", "fa-solid fa-circle-check"),
        createEl("span", "", text),
      );
      hlList.append(li);
    });
  } else {
    hlWrap.hidden = true;
  }

  // --- Informasi singkat ---
  document.getElementById("detailInfoLocation").textContent = item.location;
  document.getElementById("detailInfoCategory").textContent =
    item.category.join(", ");

  if (item.bestTime) {
    document.getElementById("detailInfoBest").textContent = item.bestTime;
  } else {
    document.getElementById("detailInfoBestRow").hidden = true;
  }

  // Tampilkan tombol paket hanya jika destinasi memiliki paket.
  document.getElementById("detailPackageBtn").hidden = !item.packageId;

  // --- Destinasi serupa ---
  const related = destinations
    .filter(function (destination) {
      return (
        destination.id !== item.id &&
        destination.category.some(function (category) {
          return item.category.includes(category);
        })
      );
    })
    .sort(function (a, b) {
      return Number(b.starred) - Number(a.starred); // Dahulukan destinasi populer.
    })
    .slice(0, 4);

  const relatedWrap = document.getElementById("detailRelatedWrap");
  if (related.length > 0) {
    document
      .getElementById("detailRelated")
      .replaceChildren(...related.map(createGridCard));
  } else {
    relatedWrap.hidden = true;
  }
}

initDetail();