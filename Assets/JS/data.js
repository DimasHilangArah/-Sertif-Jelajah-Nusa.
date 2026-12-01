// ===== DESTINATION DATA =====
// Shared by index.html (script.js) and detail.html (detail.js),
// so this file must be loaded before script.js.
//
// Optional fields (if empty, their section is automatically hidden on the detail page):
//   highlights    : short list of highlights
//   bestTime      : best time to visit (general estimate)
//   packageId     : travel package id for this destination (used by the Packages section)
const destinations = [
  {
    id: "bali",
    name: "Bali",
    location: "Bali",
    image: "Assets/Foto/UIAssets/Bali-Destinasi.jpg",
    shortDesc: "Pulau dengan pantai, budaya, dan panorama alam.",
    desc: "Bali adalah salah satu destinasi paling dicintai di Indonesia. Pulau ini punya pantai di Kuta, Seminyak, dan Nusa Dua, pura megah seperti Tanah Lot dan Uluwatu, serta panorama hijau sawah terasering di Tegallalang. Di Ubud, kamu bisa menikmati seni, kerajinan, dan pertunjukan tari tradisional seperti Kecak. Cocok untuk liburan santai, wisata budaya, maupun petualangan alam.",
    category: ["Pantai", "Budaya", "Alam"],
    highlights: [
      "Sunset di pura tepi tebing Uluwatu",
      "Sawah terasering Tegallalang",
      "Pantai Kuta, Seminyak, dan Nusa Dua",
      "Pertunjukan tari Kecak",
    ],
    bestTime: "April sampai Oktober (musim kemarau)",
    packageId: "bali-escape",
    starred: true,
  },

  {
    id: "raja-ampat",
    name: "Raja Ampat",
    location: "Papua Barat Daya",
    image: "Assets/Foto/UIAssets/Raja-Ampat-Destinasi.jpg",
    shortDesc: "Kepulauan dengan keindahan laut dan terumbu karang.",
    desc: "Raja Ampat adalah gugusan ratusan pulau di ujung barat Papua dengan laut sebening kaca dan salah satu keanekaragaman hayati laut terkaya di dunia. Jelajahi panorama Wayag dan Piaynemo, lalu menyelam atau snorkeling bersama ikan warna-warni dan pari manta.",
    category: ["Bahari", "Alam"],
    highlights: [
      "Panorama gugusan pulau Wayag dan Piaynemo",
      "Snorkeling dan diving di terumbu karang",
      "Bertemu pari manta",
      "Island hopping antar pulau",
    ],
    bestTime: "Oktober sampai April (laut cenderung tenang)",
    packageId: "raja-ampat-discovery",
    starred: true,
  },

  {
    id: "bromo",
    name: "Bromo",
    location: "Jawa Timur",
    image: "Assets/Foto/UIAssets/Bromo-Destinasi.jpg",
    shortDesc: "Pegunungan dengan panorama matahari terbit.",
    desc: "Gunung Bromo menawarkan pemandangan sunrise paling terkenal di Jawa Timur. Berdiri di Penanjakan saat fajar, lalu turun menyusuri lautan pasir menuju bibir kawah yang masih aktif, dikelilingi kaldera luas dan bukit savana yang hijau.",
    category: ["Gunung", "Alam"],
    highlights: [
      "Sunrise dari Penanjakan",
      "Menyusuri lautan pasir",
      "Bibir kawah yang masih aktif",
      "Bukit savana yang hijau",
    ],
    bestTime: "April sampai Oktober (langit lebih cerah)",
    packageId: "bromo-sunrise-trip",
    starred: true,
  },

  {
    id: "labuan-bajo",
    name: "Labuan Bajo",
    location: "Nusa Tenggara Timur",
    image: "Assets/Foto/UIAssets/Labuan-Bajo-Destinasi.jpg",
    shortDesc: "Gerbang menuju Pulau Komodo dan gugusan pulau eksotis.",
    desc: "Labuan Bajo adalah pintu masuk menuju Taman Nasional Komodo. Berlayar antarpulau, temui komodo di habitat aslinya, daki Pulau Padar untuk panorama tiga teluk, dan berenang di Pantai Pink dengan air laut yang jernih.",
    category: ["Bahari", "Alam"],
    highlights: [
      "Bertemu komodo di habitat aslinya",
      "Panorama tiga teluk dari Pulau Padar",
      "Berenang di Pantai Pink",
      "Sailing antarpulau",
    ],
    bestTime: "April sampai Desember (cuaca cenderung cerah)",
    packageId: "labuan-bajo-explorer",
    starred: true,
  },

  {
    id: "borobudur",
    name: "Borobudur",
    location: "Jawa Tengah",
    image: "Assets/Foto/UIAssets/Borobudur-Destinasi.jpg",
    shortDesc:
      "Candi Buddha warisan dunia dengan panorama sunrise yang memukau.",
    desc: "Borobudur adalah candi Buddha terbesar di dunia yang dibangun pada abad ke-9 dan diakui UNESCO sebagai Warisan Dunia. Telusuri ribuan relief di setiap tingkatnya, lalu saksikan matahari terbit di atas kabut dengan latar perbukitan Menoreh.",
    category: ["Budaya"],
    highlights: [
      "Ribuan relief di setiap tingkat candi",
      "Sunrise di atas kabut",
      "Warisan Dunia UNESCO",
      "Latar perbukitan Menoreh",
    ],
    bestTime: "Mei sampai September (musim kemarau)",
    starred: false,
  },

  {
    id: "danau-toba",
    name: "Danau Toba",
    location: "Sumatera Utara",
    image: "Assets/Foto/UIAssets/Danau-Toba-Destinasi.jpg",
    shortDesc: "Danau vulkanik raksasa dengan Pulau Samosir dan budaya Batak.",
    desc: "Danau Toba adalah danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya. Kunjungi desa adat Batak, nikmati pemandangan perbukitan dari tepian danau, dan rasakan suasana tenang yang sulit ditemukan di kota.",
    category: ["Budaya", "Alam"],
    highlights: [
      "Pulau Samosir di tengah danau",
      "Desa adat Batak",
      "Pemandangan perbukitan dari tepian danau",
    ],
    bestTime: "Juni sampai September",
    starred: false,
  },

  {
    id: "lombok",
    name: "Lombok",
    location: "Nusa Tenggara Barat",
    image: "Assets/Foto/UIAssets/Lombok-Destinasi.jpg",
    shortDesc: "Pulau dengan pantai jernih, Gunung Rinjani, dan gugusan Gili.",
    desc: "Lombok memadukan pantai berpasir putih, air terjun, dan megahnya Gunung Rinjani dalam satu pulau. Bersantailah di Kuta Mandalika, berselancar, atau menyeberang ke gugusan Gili untuk snorkeling dan menikmati sunset.",
    category: ["Pantai", "Gunung"],
    highlights: [
      "Pantai berpasir putih Kuta Mandalika",
      "Gunung Rinjani",
      "Air terjun",
      "Snorkeling di gugusan Gili",
    ],
    bestTime: "Mei sampai Oktober",
    starred: false,
  },

  {
    id: "yogya",
    name: "Yogya",
    location: "Daerah Istimewa Yogyakarta",
    image: "Assets/Foto/UIAssets/Yogya-Destinasi.jpg",
    shortDesc:
      "Kota budaya dengan keraton, candi, dan kuliner khas yang melegenda.",
    desc: "Yogyakarta dikenal sebagai kota budaya dan pelajar. Kunjungi Keraton, Taman Sari, dan Candi Prambanan, berjalan santai di Malioboro, lalu cicipi gudeg dan jajanan khas yang jadi bagian dari pengalaman Jogja.",
    category: ["Budaya"],
    highlights: [
      "Keraton dan Taman Sari",
      "Candi Prambanan",
      "Berjalan santai di Malioboro",
      "Gudeg dan jajanan khas",
    ],
    bestTime: "April sampai Oktober",
    starred: false,
  },

  {
    id: "kawah-ijen",
    name: "Kawah Ijen",
    location: "Jawa Timur",
    image: "Assets/Foto/UIAssets/Kawah-Ijen-Destinasi.jpg",
    shortDesc:
      "Kawah belerang dengan danau toska dan fenomena api biru yang langka.",
    desc: "Kawah Ijen terkenal dengan danau kawah berwarna toska dan blue fire, api biru yang hanya terlihat dini hari. Mendaki malam hari akan membawamu menyaksikan fenomena langka ini sekaligus melihat para penambang belerang bekerja secara tradisional.",
    category: ["Gunung", "Alam"],
    highlights: [
      "Blue fire yang terlihat dini hari",
      "Danau kawah berwarna toska",
      "Penambang belerang tradisional",
      "Pendakian malam hari",
    ],
    bestTime: "April sampai Oktober",
    starred: false,
  },

  {
    id: "dieng",
    name: "Dieng",
    location: "Jawa Tengah",
    image: "Assets/Foto/UIAssets/Dieng-Destinasi.jpg", // TODO: replace Dieng photo
    shortDesc: "Dataran tinggi berkabut dengan telaga berwarna dan candi kuno.",
    desc: "Dieng adalah dataran tinggi sejuk yang menyimpan telaga berwarna, kawah aktif, dan kompleks candi Hindu kuno. Datanglah pagi hari untuk melihat sunrise dan lautan kabut dari bukit, dan jika beruntung, bertepatan dengan festival budaya khasnya.",
    category: ["Gunung", "Budaya"],
    highlights: [
      "Telaga berwarna",
      "Kompleks candi Hindu kuno",
      "Sunrise dan lautan kabut dari bukit",
      "Festival budaya khas Dieng",
    ],
    bestTime: "Juni sampai Agustus (udara paling sejuk)",
    starred: false,
  },

  {
    id: "karimunjawa",
    name: "Karimunjawa",
    location: "Jawa Tengah",
    image: "Assets/Foto/UIAssets/Karimunjawa-Destinasi.jpg", // TODO: replace Karimunjawa photo
    shortDesc:
      "Kepulauan di Laut Jawa dengan pantai tenang dan snorkeling yang seru.",
    desc: "Karimunjawa adalah gugusan pulau di Laut Jawa dengan air jernih, pantai berpasir putih, dan terumbu karang yang terjaga. Cocok untuk island hopping, snorkeling, dan bersantai jauh dari keramaian dengan suasana yang masih alami.",
    category: ["Bahari", "Pantai"],
    highlights: [
      "Island hopping antar pulau",
      "Snorkeling di terumbu karang yang terjaga",
      "Pantai berpasir putih",
    ],
    bestTime: "April sampai Oktober (laut lebih tenang)",
    starred: false,
  },

  {
    id: "gili-trawangan",
    name: "Gili Trawangan",
    location: "Nusa Tenggara Barat",
    image: "Assets/Foto/UIAssets/Gili-Trawangan-Destinasi.jpg", // TODO: replace Gili Trawangan photo
    shortDesc:
      "Pulau tanpa kendaraan bermotor dengan pantai indah dan sunset menawan.",
    desc: "Gili Trawangan terkenal sebagai pulau tanpa kendaraan bermotor, jadi suasananya tenang dan santai dengan cidomo dan sepeda sebagai transportasi. Snorkeling bersama penyu, nikmati sunset di tepi pantai, dan rasakan kehidupan malam yang ramai namun akrab.",
    category: ["Pantai", "Bahari"],
    highlights: [
      "Pulau tanpa kendaraan bermotor",
      "Berkeliling naik cidomo atau sepeda",
      "Snorkeling bersama penyu",
      "Sunset di tepi pantai",
    ],
    bestTime: "April sampai Oktober",
    starred: false,
  },

  {
    id: "tana-toraja",
    name: "Tana Toraja",
    location: "Sulawesi Selatan",
    image: "Assets/Foto/UIAssets/Tana-Toraja-Destinasi.jpg", // TODO: replace Tana Toraja photo
    shortDesc:
      "Negeri budaya dengan rumah adat Tongkonan dan tradisi pemakaman unik.",
    desc: "Tana Toraja dikenal dengan rumah adat Tongkonan berbentuk perahu dan upacara adat yang unik, termasuk Rambu Solo. Jelajahi desa tradisional, makam di tebing batu, dan pemandangan perbukitan hijau sambil mengenal budaya yang masih dijaga turun-temurun.",
    category: ["Budaya"],
    highlights: [
      "Rumah adat Tongkonan berbentuk perahu",
      "Makam di tebing batu",
      "Upacara adat Rambu Solo",
      "Desa tradisional dan perbukitan hijau",
    ],
    bestTime: "Juni sampai September",
    starred: false,
  },

  {
    id: "ubud",
    name: "Ubud",
    location: "Bali",
    image: "Assets/Foto/UIAssets/Ubud-Destinasi.jpg", // TODO: replace Ubud photo
    shortDesc:
      "Pusat seni dan budaya Bali dengan sawah terasering dan hutan tropis.",
    desc: "Ubud adalah jantung seni dan budaya Bali. Jalan-jalan di sawah terasering Tegallalang, kunjungi Monkey Forest, saksikan tari Kecak, dan jelajahi galeri, kerajinan, serta kafe yang tersebar di tengah suasana hijau yang menenangkan.",
    category: ["Budaya", "Alam"],
    highlights: [
      "Sawah terasering Tegallalang",
      "Monkey Forest",
      "Pertunjukan tari Kecak",
      "Galeri, kerajinan, dan kafe",
    ],
    bestTime: "April sampai Oktober",
    starred: false,
  },
];

// ===== TRAVEL PACKAGE DATA =====
// destinationId refers to an id in the `destinations` array, so the photo and
// destination name are reused instead of duplicated. starred marks favorites.
const packages = [
  {
    id: "bali-escape",

    name: "Bali Escape",
    destinationId: "bali",
    starred: true,
    duration: "3 Hari 2 Malam",
    price: 3950000,
    highlight: "Pantai, budaya, dan sunset",
  },
  {
    id: "bromo-sunrise-trip",
    name: "Bromo Sunrise Trip",
    destinationId: "bromo",
    starred: true,
    duration: "3 Hari 2 Malam",
    price: 5750000,
    highlight: "Sunrise dan lautan pasir",
  },
  {
    id: "raja-ampat-discovery",
    name: "Raja Ampat Discovery",
    destinationId: "raja-ampat",
    starred: true,
    duration: "2 Hari 1 Malam",
    price: 3950000,
    highlight: "Island hopping dan snorkeling",
  },
  {
    id: "labuan-bajo-explorer",
    name: "Labuan Bajo Explorer",
    destinationId: "labuan-bajo",
    starred: true,
    duration: "3 Hari 2 Malam",
    price: 1350000,
    highlight: "Pulau Komodo dan sailing",
  },
  {
    id: "borobudur-explorer",
    name: "Borobudur Explorer",
    destinationId: "borobudur",
    duration: "2 Hari 1 Malam",
    price: 1850000,
    highlight: "Candi Borobudur dan budaya Jawa",
  },
  {
    id: "danau-toba-explorer",
    name: "Danau Toba Explorer",
    destinationId: "danau-toba",
    duration: "4 Hari 3 Malam",
    price: 4250000,
    highlight: "Danau Toba, Pulau Samosir, dan budaya Batak",
  },
  {
    id: "lombok-explorer",
    name: "Lombok Explorer",
    destinationId: "lombok",
    duration: "4 Hari 3 Malam",
    price: 4850000,
    highlight: "Pantai Kuta Mandalika dan keindahan Gili",
  },
  {
    id: "yogyakarta-explorer",
    name: "Yogyakarta Explorer",
    destinationId: "yogya",
    duration: "3 Hari 2 Malam",
    price: 2750000,
    highlight: "Keraton Yogyakarta, Malioboro, dan Candi Prambanan",
  },
  {
    id: "kawah-ijen-explorer",
    name: "Kawah Ijen Explorer",
    destinationId: "kawah-ijen",
    duration: "3 Hari 2 Malam",
    price: 3250000,
    highlight: "Fenomena Blue Fire dan panorama Kawah Ijen",
  },
  {
    id: "dieng-explorer",
    name: "Dieng Explorer",
    destinationId: "dieng",
    duration: "2 Hari 1 Malam",
    price: 1450000,
    highlight: "Golden Sunrise Sikunir dan Telaga Warna",
  },
  {
    id: "karimunjawa-explorer",
    name: "Karimunjawa Explorer",
    destinationId: "karimunjawa",
    duration: "4 Hari 3 Malam",
    price: 3950000,
    highlight: "Island hopping, snorkeling, dan pantai tropis",
  },
  {
    id: "gili-trawangan-explorer",
    name: "Gili Trawangan Explorer",
    destinationId: "gili-trawangan",
    duration: "3 Hari 2 Malam",
    price: 3650000,
    highlight: "Snorkeling, wisata pantai, dan sunset di Gili",
  },
  {
    id: "tana-toraja-explorer",
    name: "Tana Toraja Explorer",
    destinationId: "tana-toraja",
    duration: "5 Hari 4 Malam",
    price: 5750000,
    highlight: "Desa adat, rumah Tongkonan, dan budaya Toraja",
  },
  {
    id: "ubud-explorer",
    name: "Ubud Explorer",
    destinationId: "ubud",
    duration: "3 Hari 2 Malam",
    price: 2950000,
    highlight:
      "Tegallalang Rice Terrace, Monkey Forest, dan wisata budaya Bali",
  },
];
