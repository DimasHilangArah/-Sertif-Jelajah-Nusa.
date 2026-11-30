// ===== DESTINATION DETAIL =====
// Reads ?id=... from the URL (example: detail.html?id=bali),
// then fills the page from the `destinations` array (data.js).
// Uses createEl() and createGridCard() from script.js.

function initDetail() {
  const id = new URLSearchParams(window.location.search).get("id");
  const item = destinations.find(function (destination) {
    return destination.id === id;
  });

  const content = document.getElementById("detailContent");
  const notFound = document.getElementById("detailNotFound");

  // Missing or invalid id: show an error message instead of an empty page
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

  // --- Highlight (opsional) ---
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

  // --- Info singkat ---
  document.getElementById("detailInfoLocation").textContent = item.location;
  document.getElementById("detailInfoCategory").textContent =
    item.category.join(", ");

  if (item.bestTime) {
    document.getElementById("detailInfoBest").textContent = item.bestTime;
  } else {
    document.getElementById("detailInfoBestRow").hidden = true;
  }

  // Show the package button only for destinations that have a package
  document.getElementById("detailPackageBtn").hidden = !item.packageId;

  // --- Similar destinations: same category, excluding itself, maximum 4 ---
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
      return Number(b.starred) - Number(a.starred); // populer duluan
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