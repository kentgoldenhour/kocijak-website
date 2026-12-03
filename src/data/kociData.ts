// Centralized, strongly-typed data for Ikatan Koko Cici Jakarta

// ---------------------------------------------------------------------------
// 1. STRUKTUR PENGURUS (ACTIVE BOARD & PAST BOARDS ARCHIVE)
// ---------------------------------------------------------------------------
export interface ActiveBoardMember {
  id: string;
  name: string;
  role: string;
  batch: string;
  division: string;
  gender: "koko" | "cici";
  initials: string;
  photoUrl: string;
  description: string;
  quote: string;
  instagram?: string;
  linkedin?: string;
  branch?: "top" | "staff" | "internal" | "ict" | "external";
}

export const ACTIVE_BOARD: ActiveBoardMember[] = [
  // Top: Ketua Umum
  {
    id: "ab-ketua",
    name: "Koko Kevin Wijaya",
    role: "Ketua Umum",
    batch: "Koko Jakarta 2022",
    division: "Pimpinan Pusat",
    gender: "koko",
    initials: "KW",
    photoUrl: "/images/board/kevin-wijaya.jpg",
    branch: "top",
    quote: "Kepemimpinan adalah tentang melayani dengan ketulusan dan menjaga harmoni.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Memimpin arah kebijakan organisasi, menjaga hubungan kelembagaan dengan Pemprov DKI Jakarta dan paguyuban mitra, serta memastikan seluruh bidang berjalan selaras.",
  },
  // Row 2: Sekretaris -- Bendahara
  {
    id: "ab-sekretaris",
    name: "Cici Felicia Gunawan",
    role: "Sekretaris Umum",
    batch: "Cici Wakil II 2024",
    division: "Kesekretariatan",
    gender: "cici",
    initials: "FG",
    photoUrl: "/images/board/felicia-gunawan.jpg",
    branch: "staff",
    quote: "Detail kecil yang dikerjakan dengan rapi adalah fondasi karya besar.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Mengelola administrasi resmi organisasi, surat-menyurat antar lembaga, notulensi rapat kerja, serta pembaruan pangkalan data keanggotaan.",
  },
  {
    id: "ab-bendahara",
    name: "Koko Daniel Hartono",
    role: "Bendahara Umum",
    batch: "Koko Wakil I 2023",
    division: "Keuangan",
    gender: "koko",
    initials: "DH",
    photoUrl: "/images/board/daniel-hartono.jpg",
    branch: "staff",
    quote: "Transparansi dan amanah adalah kunci kepercayaan bersama.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Menyusun rencana anggaran tahunan, mengelola pembukuan dan pelaporan keuangan secara transparan, serta mengawasi alokasi dana kegiatan sosial.",
  },
  // Row 3: Wakil Internal + 3 Koordinator
  {
    id: "ab-wakil-internal",
    name: "Cici Clarissa Tanoto",
    role: "Wakil Ketua Internal",
    batch: "Cici Jakarta 2023",
    division: "Bidang Internal",
    gender: "cici",
    initials: "CT",
    photoUrl: "/images/board/clarissa-tanoto.jpg",
    branch: "internal",
    quote: "Kekuatan sebuah ikatan tumbuh dari rasa saling peduli di dalamnya.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Mengkoordinasikan pembinaan anggota aktif, pengembangan SDM internal, serta kegiatan sosial dan kekeluargaan antar-angkatan.",
  },
  {
    id: "ab-int-koor1",
    name: "Cici Michelle Kurniawan",
    role: "Koor. Sosial & Pengabdian",
    batch: "Cici Wakil I 2025",
    division: "Internal • Koor 1",
    gender: "cici",
    initials: "MK",
    photoUrl: "/images/board/michelle-kurniawan.jpg",
    branch: "internal",
    quote: "Berbagi kebaikan sekecil apa pun akan selalu menemukan jalannya.",
    instagram: "https://instagram.com",
    description:
      "Merancang dan menjalankan aksi kemanusiaan Koci Peduli, donor darah rutin, kunjungan panti, serta program edukasi anak di Jakarta.",
  },
  {
    id: "ab-int-koor2",
    name: "Koko Jeremy Wijaya",
    role: "Koor. Keanggotaan & PSDM",
    batch: "Koko Wakil I 2026",
    division: "Internal • Koor 2",
    gender: "koko",
    initials: "JW",
    photoUrl: "/images/board/jeremy-wijaya.jpg",
    branch: "internal",
    quote: "Tumbuh bersama, belajar tanpa henti, dan saling menguatkan.",
    instagram: "https://instagram.com",
    description:
      "Mengelola pembekalan internal, pelatihan public speaking, dan keterlibatan aktif anggota di seluruh angkatan.",
  },
  {
    id: "ab-int-koor3",
    name: "Cici Tiffany Gunawan",
    role: "Koor. Kesenian & Bakat",
    batch: "Cici Harapan I 2026",
    division: "Internal • Koor 3",
    gender: "cici",
    initials: "TG",
    photoUrl: "/images/board/tiffany-gunawan.jpg",
    branch: "internal",
    quote: "Seni adalah bahasa universal yang menjaga warisan budaya tetap hidup.",
    instagram: "https://instagram.com",
    description:
      "Membina tim kesenian tari, musik tradisional, dan penampilan resmi duta Koko Cici Jakarta.",
  },
  // Row 3: Wakil ICT + 2 Koordinator
  {
    id: "ab-wakil-ict",
    name: "Koko Vincent Lie",
    role: "Wakil Ketua ICT",
    batch: "Finalis Koko 2025",
    division: "Bidang ICT",
    gender: "koko",
    initials: "VL",
    photoUrl: "/images/board/vincent-lie.jpg",
    branch: "ict",
    quote: "Teknologi hadir untuk mendekatkan tradisi dengan generasi masa depan.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Memimpin transformasi digital organisasi, pengelolaan situs web resmi, sistem e-voting, dan arsip data keanggotaan.",
  },
  {
    id: "ab-ict-koor1",
    name: "Koko Samuel Kusuma",
    role: "Koor. Sistem & Aplikasi",
    batch: "Koko Favorit 2026",
    division: "ICT • Koor 1",
    gender: "koko",
    initials: "SK",
    photoUrl: "/images/board/samuel-kusuma.jpg",
    branch: "ict",
    quote: "Sistem yang baik bekerja tenang di balik layar dan memudahkan semua orang.",
    instagram: "https://instagram.com",
    description:
      "Mengembangkan dan memelihara infrastruktur situs web, formulir pendaftaran daring, serta integrasi portal voting.",
  },
  {
    id: "ab-ict-koor2",
    name: "Cici Bianca Setiawan",
    role: "Koor. Media & Kreatif Digital",
    batch: "Cici Wakil I 2026",
    division: "ICT • Koor 2",
    gender: "cici",
    initials: "BS",
    photoUrl: "/images/board/bianca-setiawan.jpg",
    branch: "ict",
    quote: "Setiap cerita budaya layak dikemas dengan visual yang jujur dan hangat.",
    instagram: "https://instagram.com",
    description:
      "Mengelola desain visual, dokumentasi foto/video, dan publikasi konten di kanal media sosial resmi.",
  },
  // Row 3: Wakil External + 2 Koordinator
  {
    id: "ab-wakil-external",
    name: "Koko Jonathan Salim",
    role: "Wakil Ketua Eksternal",
    batch: "Koko Jakarta 2024",
    division: "Bidang Eksternal",
    gender: "koko",
    initials: "JS",
    photoUrl: "/images/board/jonathan-salim.jpg",
    branch: "external",
    quote: "Kolaborasi lintas komunitas membuka jalan bagi dampak yang lebih luas.",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    description:
      "Mengawal hubungan eksternal bersama Dinas Parekraf DKI Jakarta, paguyuban Tionghoa, media, dan mitra sponsor.",
  },
  {
    id: "ab-ext-koor1",
    name: "Cici Natasha Lim",
    role: "Koor. Pariwisata & Budaya",
    batch: "Cici Harapan I 2024",
    division: "Eksternal • Koor 1",
    gender: "cici",
    initials: "NL",
    photoUrl: "/images/board/natasha-lim.jpg",
    branch: "external",
    quote: "Mengenal sejarah kota adalah cara terbaik untuk mencintainya.",
    instagram: "https://instagram.com",
    description:
      "Mengkoordinasikan penugasan duta pada acara pariwisata daerah, festival budaya, dan tur Jelajah Pusaka.",
  },
  {
    id: "ab-ext-koor2",
    name: "Koko Bryan Santoso",
    role: "Koor. Humas & Kemitraan",
    batch: "Koko Favorit 2025",
    division: "Eksternal • Koor 2",
    gender: "koko",
    initials: "BR",
    photoUrl: "/images/board/bryan-santoso.jpg",
    branch: "external",
    quote: "Komunikasi yang tulus selalu melahirkan kemitraan yang bertahan lama.",
    instagram: "https://instagram.com",
    description:
      "Menjalin kemitraan strategis dengan media, sponsor, dan komunitas kreatif di DKI Jakarta.",
  },
];

export interface PastBoardArchive {
  period: string;
  ketuaUmum: string;
  highlight: string;
  fullBoard: { role: string; name: string }[];
}

export const PAST_BOARDS: PastBoardArchive[] = [
  {
    period: "2024–2026",
    ketuaUmum: "Koko Raymond Sutanto",
    highlight: "Penguatan kolaborasi pariwisata & UMKM Pecinan Jakarta.",
    fullBoard: [
      { role: "Ketua Umum", name: "Koko Raymond Sutanto" },
      { role: "Wakil Ketua Umum", name: "Cici Vanessa Halim" },
      { role: "Sekretaris Umum", name: "Cici Amanda Prawira" },
      { role: "Bendahara Umum", name: "Koko Adrian Kusuma" },
      { role: "Koordinator Bidang Budaya", name: "Cici Natasha Lim" },
      { role: "Koordinator Bidang Sosial", name: "Cici Michelle Kurniawan" },
    ],
  },
  {
    period: "2022–2024",
    ketuaUmum: "Cici Jessica Tanuwijaya",
    highlight: "Perayaan 20 tahun Ikatan Koko Cici Jakarta & digitalisasi arsip.",
    fullBoard: [
      { role: "Ketua Umum", name: "Cici Jessica Tanuwijaya" },
      { role: "Wakil Ketua Umum", name: "Koko Hendra Wijaya" },
      { role: "Sekretaris Umum", name: "Koko Calvin Setiawan" },
      { role: "Bendahara Umum", name: "Cici Pricilla Ong" },
      { role: "Koordinator Bidang Sosial", name: "Cici Stefani Lie" },
    ],
  },
  {
    period: "2020–2022",
    ketuaUmum: "Koko Albert Surya",
    highlight: "Gerakan solidaritas pangan & alat kesehatan selama masa pandemi.",
    fullBoard: [
      { role: "Ketua Umum", name: "Koko Albert Surya" },
      { role: "Wakil Ketua Umum", name: "Cici Evelyn Kusuma" },
      { role: "Sekretaris Umum", name: "Cici Clarissa Tanoto" },
      { role: "Bendahara Umum", name: "Koko Ronald Setiadi" },
    ],
  },
  {
    period: "2018–2020",
    ketuaUmum: "Koko Christopher Halim",
    highlight: "Ekspansi program Jelajah Pusaka Petak Sembilan bersama Pemprov DKI.",
    fullBoard: [
      { role: "Ketua Umum", name: "Koko Christopher Halim" },
      { role: "Wakil Ketua Umum", name: "Cici Nadia Prawira" },
      { role: "Sekretaris Umum", name: "Koko Kenneth Surya" },
      { role: "Bendahara Umum", name: "Cici Angelina Lie" },
    ],
  },
];

// ---------------------------------------------------------------------------
// 2. KEANGGOTAAN DATA & STRICT HIERARCHICAL TITLE SORTER (2002 – 2026)
// ---------------------------------------------------------------------------
export type TitleRank =
  | "Koko Jakarta"
  | "Cici Jakarta"
  | "Koko Wakil I"
  | "Cici Wakil I"
  | "Koko Wakil II"
  | "Cici Wakil II"
  | "Koko Harapan I"
  | "Cici Harapan I"
  | "Koko Harapan II"
  | "Cici Harapan II"
  | "Koko Favorit"
  | "Cici Favorit"
  | "Finalis Koko"
  | "Finalis Cici";

export const TITLE_RANK_ORDER: Record<TitleRank, number> = {
  "Koko Jakarta": 1,
  "Cici Jakarta": 1,
  "Koko Wakil I": 2,
  "Cici Wakil I": 2,
  "Koko Wakil II": 3,
  "Cici Wakil II": 3,
  "Koko Harapan I": 4,
  "Cici Harapan I": 4,
  "Koko Harapan II": 5,
  "Cici Harapan II": 5,
  "Koko Favorit": 6,
  "Cici Favorit": 6,
  "Finalis Koko": 7,
  "Finalis Cici": 7,
};

export interface KeanggotaanMember {
  id: string;
  name: string;
  year: number;
  title: TitleRank;
  gender: "koko" | "cici";
  profession: string;
  bio: string;
  contributions: string[];
  initials: string;
}

export const MEMBERS_DATA: KeanggotaanMember[] = [
  // --- 2026 ---
  {
    id: "m-2026-1",
    name: "Koko Nicholas Tandiono",
    year: 2026,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Arsitek & Perancang Kota",
    bio: "Terpilih sebagai Koko Jakarta 2026 dengan gagasan penataan jalur pejalan kaki di kawasan cagar budaya Glodok.",
    contributions: [
      "Inisiator peta wisata jalan kaki Glodok–Kota Tua",
      "Duta promosi acara pariwisata DKI Jakarta 2026",
    ],
    initials: "NT",
  },
  {
    id: "m-2026-2",
    name: "Cici Aurelia Chandra",
    year: 2026,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Produser Dokumenter",
    bio: "Cici Jakarta 2026 yang aktif mendokumentasikan sejarah kuliner peranakan dan akulturasi budaya Betawi-Tionghoa.",
    contributions: [
      "Sutradara seri video dokumenter Jejak Rasa Batavia",
      "Pembicara kelas budaya untuk pelajar SMA di Jakarta",
    ],
    initials: "AC",
  },
  {
    id: "m-2026-3",
    name: "Koko Jeremy Wijaya",
    year: 2026,
    title: "Koko Wakil I",
    gender: "koko",
    profession: "Analis Keuangan",
    bio: "Wakil I Koko Jakarta 2026 yang turut mengawal program literasi finansial bagi pelaku UMKM kuliner tradisional.",
    contributions: ["Pendampingan UMKM kawasan Pasar Baru"],
    initials: "JW",
  },
  {
    id: "m-2026-4",
    name: "Cici Bianca Setiawan",
    year: 2026,
    title: "Cici Wakil I",
    gender: "cici",
    profession: "Desainer Komunikasi Visual",
    bio: "Wakil I Cici Jakarta 2026 yang merancang materi kampanye visual pelestarian aksara dan motif peranakan.",
    contributions: ["Kurator pameran ilustrasi akulturasi Jakarta"],
    initials: "BS",
  },
  {
    id: "m-2026-5",
    name: "Koko Brandon Lim",
    year: 2026,
    title: "Koko Wakil II",
    gender: "koko",
    profession: "Dokter Umum",
    bio: "Wakil II Koko Jakarta 2026 yang aktif mengoordinasikan layanan pemeriksaan kesehatan gratis dalam kegiatan Koci Peduli.",
    contributions: ["Koordinator medis bakti sosial Jakarta Utara"],
    initials: "BL",
  },
  {
    id: "m-2026-6",
    name: "Cici Tiffany Gunawan",
    year: 2026,
    title: "Cici Harapan I",
    gender: "cici",
    profession: "Pengajar Musik Tradisional",
    bio: "Harapan I Cici Jakarta 2026 yang memperkenalkan instrumen Guzheng dalam pertunjukan kolaborasi musik Betawi.",
    contributions: ["Penampil utama Festival Harmoni Jakarta 2026"],
    initials: "TG",
  },
  {
    id: "m-2026-7",
    name: "Koko Samuel Kusuma",
    year: 2026,
    title: "Koko Favorit",
    gender: "koko",
    profession: "Kreator Konten Wisata",
    bio: "Peraih suara publik terbanyak untuk kategori Koko Favorit 2026 berkat seri video eksplorasi Kepulauan Seribu.",
    contributions: ["Kampanye digital ekowisata Pulau Pramuka"],
    initials: "SK",
  },
  {
    id: "m-2026-8",
    name: "Cici Jocelyn Prawira",
    year: 2026,
    title: "Finalis Cici",
    gender: "cici",
    profession: "Mahasiswi Ilmu Komunikasi",
    bio: "Finalis Cici Jakarta 2026 yang aktif menjadi relawan taman baca anak di Jakarta Pusat.",
    contributions: ["Relawan tetap Taman Baca Pasar Baru"],
    initials: "JP",
  },

  // --- 2025 ---
  {
    id: "m-2025-1",
    name: "Koko Adrian Tanuwijaya",
    year: 2025,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Konsultan Manajemen",
    bio: "Koko Jakarta 2025 yang memimpin delegasi duta muda dalam forum pariwisata kota-kota besar Asia Tenggara.",
    contributions: ["Delegasi Forum Pemuda Pariwisata ASEAN 2025"],
    initials: "AT",
  },
  {
    id: "m-2025-2",
    name: "Cici Patricia Halim",
    year: 2025,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Kurator Seni Rupa",
    bio: "Cici Jakarta 2025 yang menggagas pameran seni kontemporer bertema identitas budaya Tionghoa-Indonesia.",
    contributions: ["Kurator pameran seni muda di Taman Ismail Marzuki"],
    initials: "PH",
  },
  {
    id: "m-2025-3",
    name: "Cici Michelle Kurniawan",
    year: 2025,
    title: "Cici Wakil I",
    gender: "cici",
    profession: "Analis Kebijakan Publik",
    bio: "Wakil I Cici Jakarta 2025 yang menginisiasi program kunjungan rutin bagi lansia di kawasan Jakarta Barat.",
    contributions: ["Koordinator Bidang Sosial & Pengabdian 2026–2028"],
    initials: "MK",
  },
  {
    id: "m-2025-4",
    name: "Koko Bryan Santoso",
    year: 2025,
    title: "Koko Favorit",
    gender: "koko",
    profession: "Fotografer Dokumenter",
    bio: "Koko Favorit 2025 yang mendokumentasikan kehidupan pasar tradisional dan kelenteng tua di Jakarta.",
    contributions: ["Koordinator Humas & Kemitraan 2026–2028"],
    initials: "BS",
  },
  {
    id: "m-2025-5",
    name: "Koko Vincent Lie",
    year: 2025,
    title: "Finalis Koko",
    gender: "koko",
    profession: "Insinyur Perangkat Lunak",
    bio: "Finalis Koko Jakarta 2025 yang membantu pengembangan sistem informasi kegiatan internal ikatan.",
    contributions: ["Tim relawan teknologi ikatan"],
    initials: "VL",
  },

  // --- 2024 ---
  {
    id: "m-2024-1",
    name: "Koko Jonathan Salim",
    year: 2024,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Konsultan Pariwisata",
    bio: "Koko Jakarta 2024 yang fokus pada pengembangan wisata bahari berkelanjutan di Kepulauan Seribu.",
    contributions: ["Koordinator Bidang Pariwisata 2026–2028"],
    initials: "JS",
  },
  {
    id: "m-2024-2",
    name: "Cici Stephanie Ong",
    year: 2024,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Pembawa Acara & Jurnalis",
    bio: "Cici Jakarta 2024 yang memandu berbagai acara resmi Pemerintah Provinsi DKI Jakarta.",
    contributions: ["Pembawa acara resmi Festival Imlek Jakarta 2024"],
    initials: "SO",
  },
  {
    id: "m-2024-3",
    name: "Cici Felicia Gunawan",
    year: 2024,
    title: "Cici Wakil II",
    gender: "cici",
    profession: "Spesialis Komunikasi Korporat",
    bio: "Wakil II Cici Jakarta 2024 yang aktif menjalin kerja sama antar-komunitas lintas budaya di Jakarta.",
    contributions: ["Sekretaris Umum Ikatan Koko Cici Jakarta 2026–2028"],
    initials: "FG",
  },
  {
    id: "m-2024-4",
    name: "Cici Natasha Lim",
    year: 2024,
    title: "Cici Harapan I",
    gender: "cici",
    profession: "Koreografer Tari",
    bio: "Harapan I Cici Jakarta 2024 yang aktif membina tim kesenian tari kipas dan tari tradisional ikatan.",
    contributions: ["Koordinator Bidang Budaya & Kesenian 2026–2028"],
    initials: "NL",
  },

  // --- 2023 ---
  {
    id: "m-2023-1",
    name: "Koko Matthew Wijaya",
    year: 2023,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Pengusaha Kopi Lokal",
    bio: "Koko Jakarta 2023 yang mengangkat sejarah kedai kopi peranakan di kawasan Glodok dan Pasar Baru.",
    contributions: ["Penggerak Festival Kopi & Kuliner Pecinan"],
    initials: "MW",
  },
  {
    id: "m-2023-2",
    name: "Cici Clarissa Tanoto",
    year: 2023,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Pengusaha Kuliner",
    bio: "Cici Jakarta 2023 yang memadukan resep warisan keluarga dengan konsep penyajian modern.",
    contributions: ["Wakil Ketua Umum Ikatan Koko Cici Jakarta 2026–2028"],
    initials: "CT",
  },
  {
    id: "m-2023-3",
    name: "Koko Daniel Hartono",
    year: 2023,
    title: "Koko Wakil I",
    gender: "koko",
    profession: "Akuntan Publik",
    bio: "Wakil I Koko Jakarta 2023 yang menjaga tata kelola keuangan organisasi.",
    contributions: ["Bendahara Umum Ikatan Koko Cici Jakarta 2026–2028"],
    initials: "DH",
  },

  // --- 2022 ---
  {
    id: "m-2022-1",
    name: "Koko Kevin Wijaya",
    year: 2022,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Manajer Strategi & Investasi",
    bio: "Koko Jakarta 2022 yang dipercaya memimpin Ikatan Koko Cici Jakarta periode 2026–2028.",
    contributions: ["Ketua Umum Ikatan Koko Cici Jakarta 2026–2028"],
    initials: "KW",
  },
  {
    id: "m-2022-2",
    name: "Cici Amanda Prawira",
    year: 2022,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Konsultan Hubungan Masyarakat",
    bio: "Cici Jakarta 2022 yang aktif mendampingi kegiatan diplomasi budaya DKI Jakarta.",
    contributions: ["Sekretaris Umum Periode 2024–2026"],
    initials: "AP",
  },

  // --- 2021 – 2002 Representative Entries ---
  {
    id: "m-2021-1",
    name: "Cici Vanessa Halim",
    year: 2021,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Psikolog Klinis",
    bio: "Cici Jakarta 2021 yang menginisiasi layanan konseling sebaya bagi generasi muda.",
    contributions: ["Wakil Ketua Umum Periode 2024–2026"],
    initials: "VH",
  },
  {
    id: "m-2021-2",
    name: "Koko Adrian Kusuma",
    year: 2021,
    title: "Koko Wakil I",
    gender: "koko",
    profession: "Bankir Korporasi",
    bio: "Wakil I Koko Jakarta 2021 yang mendukung program penggalangan dana sosial pasca-pandemi.",
    contributions: ["Bendahara Umum Periode 2024–2026"],
    initials: "AK",
  },
  {
    id: "m-2020-1",
    name: "Koko Raymond Sutanto",
    year: 2020,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Dokter & Relawan Kemanusiaan",
    bio: "Koko Jakarta 2020 yang memimpin satuan tugas bantuan alat kesehatan selama masa pandemi.",
    contributions: ["Ketua Umum Periode 2024–2026"],
    initials: "RS",
  },
  {
    id: "m-2019-1",
    name: "Koko Hendra Wijaya",
    year: 2019,
    title: "Koko Wakil I",
    gender: "koko",
    profession: "Pengusaha Retail",
    bio: "Wakil I Koko Jakarta 2019 yang aktif membina UMKM di kawasan Pecinan Glodok.",
    contributions: ["Wakil Ketua Umum Periode 2022–2024"],
    initials: "HW",
  },
  {
    id: "m-2018-1",
    name: "Cici Jessica Tanuwijaya",
    year: 2018,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Advokat",
    bio: "Cici Jakarta 2018 yang memimpin peringatan dua dekade Ikatan Koko Cici Jakarta.",
    contributions: ["Ketua Umum Periode 2022–2024"],
    initials: "JT",
  },
  {
    id: "m-2017-1",
    name: "Koko Kenneth Surya",
    year: 2017,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Produser Acara",
    bio: "Koko Jakarta 2017 yang aktif menyutradarai panggung malam final pemilihan tahunan.",
    contributions: ["Pengarah kreatif Malam Final 2019–2023"],
    initials: "KS",
  },
  {
    id: "m-2016-1",
    name: "Cici Angelina Lie",
    year: 2016,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Dosen Sastra & Budaya",
    bio: "Cici Jakarta 2016 yang meneliti sastra Melayu-Tionghoa dan sejarah pers peranakan.",
    contributions: ["Penasihat materi pembekalan budaya"],
    initials: "AL",
  },
  {
    id: "m-2015-1",
    name: "Koko Hendry Widjaja",
    year: 2015,
    title: "Koko Harapan II",
    gender: "koko",
    profession: "Sejarawan & Penulis",
    bio: "Angkatan 2015 yang mendedikasikan risetnya pada sejarah pemukiman Tionghoa di Batavia.",
    contributions: ["Penulis buku panduan tur sejarah Glodok"],
    initials: "HW",
  },
  {
    id: "m-2014-1",
    name: "Cici Pricilla Hartono",
    year: 2014,
    title: "Cici Wakil I",
    gender: "cici",
    profession: "Arsitek Interior",
    bio: "Wakil I Cici Jakarta 2014 yang aktif melestarikan bangunan bersejarah di Pasar Baru.",
    contributions: ["Tim perumus Jelajah Pusaka Jakarta"],
    initials: "PH",
  },
  {
    id: "m-2013-1",
    name: "Koko Steven Gunawan",
    year: 2013,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Sutradara Film Pendek",
    bio: "Koko Jakarta 2013 yang menghasilkan karya dokumenter tentang harmoni warga Jakarta.",
    contributions: ["Dokumentasi arsip 15 tahun Koko Cici Jakarta"],
    initials: "SG",
  },
  {
    id: "m-2012-1",
    name: "Cici Valerie Kusuma",
    year: 2012,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Praktisi Media",
    bio: "Cici Jakarta 2012 yang memperkuat publikasi kegiatan sosial ikatan di media massa nasional.",
    contributions: ["Penggagas jaringan alumni lintas angkatan"],
    initials: "VK",
  },
  {
    id: "m-2011-1",
    name: "Koko Ronald Setiadi",
    year: 2011,
    title: "Koko Wakil II",
    gender: "koko",
    profession: "Pengusaha Logistik",
    bio: "Wakil II Koko Jakarta 2011 yang mendukung distribusi bantuan kemanusiaan banjir Jakarta.",
    contributions: ["Koordinator logistik tanggap bencana"],
    initials: "RS",
  },
  {
    id: "m-2010-1",
    name: "Cici Melissa Kartika",
    year: 2010,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Diplomat",
    bio: "Cici Jakarta 2010 yang memperkenalkan budaya akulturasi Indonesia di forum internasional.",
    contributions: ["Dewan Pembina Ikatan Koko Cici Jakarta"],
    initials: "MK",
  },
  {
    id: "m-2009-1",
    name: "Koko Alvin Pranata",
    year: 2009,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Konsultan Pendidikan",
    bio: "Koko Jakarta 2009 yang merintis program beasiswa pendidikan bagi anak-anak prasejahtera.",
    contributions: ["Pendiri program Koci Peduli Pendidikan"],
    initials: "AP",
  },
  {
    id: "m-2008-1",
    name: "Cici Karina Wijaya",
    year: 2008,
    title: "Cici Favorit",
    gender: "cici",
    profession: "Desainer Busana",
    bio: "Cici Favorit 2008 yang mengangkat sulaman kerancang Kebaya Encim ke panggung mode ibu kota.",
    contributions: ["Perancang busana resmi finalis 2012–2016"],
    initials: "KW",
  },
  {
    id: "m-2007-1",
    name: "Koko Dennis Salim",
    year: 2007,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Pengusaha Kuliner",
    bio: "Koko Jakarta 2007 yang aktif mendukung acara festival kuliner daerah di DKI Jakarta.",
    contributions: ["Mitra tetap kegiatan sosial ikatan"],
    initials: "DS",
  },
  {
    id: "m-2006-1",
    name: "Koko Edwin Setiadi",
    year: 2006,
    title: "Finalis Koko",
    gender: "koko",
    profession: "Pengusaha Teknologi",
    bio: "Finalis Angkatan 2006 yang aktif mendukung pengembangan infrastruktur digital ikatan.",
    contributions: ["Pendukung dana abadi pendidikan"],
    initials: "ES",
  },
  {
    id: "m-2005-1",
    name: "Cici Veronica Tan",
    year: 2005,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Aktivis Budaya",
    bio: "Cici Jakarta 2005 yang turut merumuskan standar pembekalan budaya Tionghoa bagi para finalis.",
    contributions: ["Penyusun modul etika & budaya ikatan"],
    initials: "VT",
  },
  {
    id: "m-2004-1",
    name: "Koko Ferry Kurniawan",
    year: 2004,
    title: "Koko Wakil I",
    gender: "koko",
    profession: "Praktisi Pariwisata",
    bio: "Wakil I Koko Jakarta 2004 yang mendampingi misi promosi wisata Jakarta di tingkat regional.",
    contributions: ["Mentor angkatan muda pariwisata"],
    initials: "FK",
  },
  {
    id: "m-2003-1",
    name: "Cici Lydia Santoso",
    year: 2003,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Pengusaha & Filantropis",
    bio: "Cici Jakarta 2003 yang aktif menggerakkan aksi donor darah pertama Ikatan Koko Cici Jakarta.",
    contributions: ["Pelopor program donor darah tahunan"],
    initials: "LS",
  },
  {
    id: "m-2002-1",
    name: "Koko Ricky Pratama",
    year: 2002,
    title: "Koko Jakarta",
    gender: "koko",
    profession: "Perintis Organisasi",
    bio: "Koko Jakarta angkatan pertama tahun 2002 yang meletakkan dasar pengabdian duta wisata dan budaya.",
    contributions: ["Perintis Ikatan Koko Cici Jakarta"],
    initials: "RP",
  },
  {
    id: "m-2002-2",
    name: "Cici Meilani Sutanto",
    year: 2002,
    title: "Cici Jakarta",
    gender: "cici",
    profession: "Perintis Organisasi",
    bio: "Cici Jakarta angkatan pertama tahun 2002 yang merintis tradisi pengabdian sosial lintas budaya.",
    contributions: ["Perintis Ikatan Koko Cici Jakarta"],
    initials: "MS",
  },
];

export function getMembersByYear(year: number): KeanggotaanMember[] {
  return MEMBERS_DATA.filter((m) => m.year === year).sort((a, b) => {
    const rankDiff = TITLE_RANK_ORDER[a.title] - TITLE_RANK_ORDER[b.title];
    if (rankDiff !== 0) return rankDiff;
    if (a.gender !== b.gender) return a.gender === "koko" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

// ---------------------------------------------------------------------------
// 3. INDIVIDUAL FINALISTS FOR /voting
// ---------------------------------------------------------------------------
export interface VotingFinalist {
  id: string;
  number: string;
  category: "Koko" | "Cici";
  name: string;
  age: number;
  domicile: string;
  photoUrl: string;
  tagline: string;
  voteCount: number;
}

export const VOTING_FINALISTS: VotingFinalist[] = [
  {
    id: "vf-k01",
    number: "01",
    category: "Koko",
    name: "Koko Kenneth Halim",
    age: 22,
    domicile: "Jakarta Barat",
    photoUrl: "/images/finalists/koko-01.jpg",
    tagline: "Revitalisasi wisata sejarah Pecinan Glodok untuk generasi muda.",
    voteCount: 842,
  },
  {
    id: "vf-c01",
    number: "01",
    category: "Cici",
    name: "Cici Stephanie Wijaya",
    age: 21,
    domicile: "Jakarta Barat",
    photoUrl: "/images/finalists/cici-01.jpg",
    tagline: "Edukasi literasi anak pesisir dan pelestarian Kebaya Encim.",
    voteCount: 915,
  },
  {
    id: "vf-k02",
    number: "02",
    category: "Koko",
    name: "Koko Darren Tanuwijaya",
    age: 23,
    domicile: "Jakarta Utara",
    photoUrl: "/images/finalists/koko-02.jpg",
    tagline: "Kampanye ekowisata bahari Kepulauan Seribu & aksi donor darah.",
    voteCount: 1024,
  },
  {
    id: "vf-c02",
    number: "02",
    category: "Cici",
    name: "Cici Valerie Kusuma",
    age: 22,
    domicile: "Jakarta Utara",
    photoUrl: "/images/finalists/cici-02.jpg",
    tagline: "Pemberdayaan UMKM kuliner tradisional di kawasan Jakarta Utara.",
    voteCount: 968,
  },
  {
    id: "vf-k03",
    number: "03",
    category: "Koko",
    name: "Koko Matthew Gunawan",
    age: 21,
    domicile: "Jakarta Pusat",
    photoUrl: "/images/finalists/koko-03.jpg",
    tagline: "Digitalisasi arsip sejarah kawasan Pasar Baru & Lapangan Banteng.",
    voteCount: 730,
  },
  {
    id: "vf-c03",
    number: "03",
    category: "Cici",
    name: "Cici Evelyn Hartono",
    age: 20,
    domicile: "Jakarta Pusat",
    photoUrl: "/images/finalists/cici-03.jpg",
    tagline: "Promosi seni pertunjukan tradisional Tionghoa di ruang publik.",
    voteCount: 810,
  },
  {
    id: "vf-k04",
    number: "04",
    category: "Koko",
    name: "Koko Jason Pranata",
    age: 24,
    domicile: "Jakarta Selatan",
    photoUrl: "/images/finalists/koko-04.jpg",
    tagline: "Kolaborasi seni kontemporer & ruang kreatif pemuda Jakarta.",
    voteCount: 890,
  },
  {
    id: "vf-c04",
    number: "04",
    category: "Cici",
    name: "Cici Gabrielle Salim",
    age: 22,
    domicile: "Jakarta Selatan",
    photoUrl: "/images/finalists/cici-04.jpg",
    tagline: "Advokasi kesehatan mental dan inklusivitas sosial di perkotaan.",
    voteCount: 945,
  },
  {
    id: "vf-k05",
    number: "05",
    category: "Koko",
    name: "Koko Andrew Setiawan",
    age: 22,
    domicile: "Jakarta Timur",
    photoUrl: "/images/finalists/koko-05.jpg",
    tagline: "Gerakan taman baca akhir pekan & pelestarian cerita rakyat.",
    voteCount: 685,
  },
  {
    id: "vf-c05",
    number: "05",
    category: "Cici",
    name: "Cici Nadia Kurniawan",
    age: 21,
    domicile: "Jakarta Timur",
    photoUrl: "/images/finalists/cici-05.jpg",
    tagline: "Pelatihan keterampilan digital bagi ibu-ibu pelaku usaha kecil.",
    voteCount: 774,
  },
  {
    id: "vf-k06",
    number: "06",
    category: "Koko",
    name: "Koko Christopher Lim",
    age: 23,
    domicile: "Jakarta Barat",
    photoUrl: "/images/finalists/koko-06.jpg",
    tagline: "Pariwisata ramah difabel di destinasi museum DKI Jakarta.",
    voteCount: 805,
  },
  {
    id: "vf-c06",
    number: "06",
    category: "Cici",
    name: "Cici Jocelyn Sutanto",
    age: 22,
    domicile: "Jakarta Barat",
    photoUrl: "/images/finalists/cici-06.jpg",
    tagline: "Festival budaya lintas komunitas untuk menjaga kerukunan kota.",
    voteCount: 860,
  },
];

export const VOTE_PACKAGES = [
  { id: "pkg-1", votes: 1, label: "1 Vote", priceLabel: "Rp 10.000", badge: "Dukungan Awal" },
  { id: "pkg-5", votes: 5, label: "5 Votes", priceLabel: "Rp 45.000", badge: "Populer" },
  { id: "pkg-20", votes: 20, label: "20 Votes", priceLabel: "Rp 160.000", badge: "Favorit" },
  { id: "pkg-50", votes: 50, label: "50 Votes", priceLabel: "Rp 375.000", badge: "Suporter Utama" },
];

// ---------------------------------------------------------------------------
// 4. SEJARAH TIMELINE (2002 – SEKARANG)
// ---------------------------------------------------------------------------
export interface TimelineMilestone {
  year: string;
  era: string;
  title: string;
  narrative: string;
  highlights: string[];
  hanziAccent: string;
  location: string;
}

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    year: "2002",
    era: "Awal Pembentukan",
    title: "Pemilihan Koko Cici Jakarta Pertama",
    narrative:
      "Digagas oleh Paguyuban Sosial Marga Tionghoa Indonesia (PSMTI) bersama Pemerintah Provinsi DKI Jakarta, pemilihan Koko Cici Jakarta perdana resmi digelar untuk menjembatani akulturasi budaya Tionghoa dengan masyarakat Ibu Kota.",
    highlights: [
      "Pemilihan perdana digelar dengan dukungan resmi Pemprov DKI Jakarta",
      "Penetapan peran duta di bidang pariwisata, sosial, dan budaya Tionghoa",
      "Terbentuknya Angkatan Pertama Ikatan Koko Cici Jakarta",
    ],
    hanziAccent: "始",
    location: "Balai Kota DKI Jakarta",
  },
  {
    year: "2006",
    era: "Penguatan Aksi Sosial",
    title: "Peluncuran Program Bakti Sosial Rutin",
    narrative:
      "Ikatan Koko Cici Jakarta mulai menata program sosial secara berkala melalui kegiatan donor darah, santunan panti asuhan, serta aksi peduli lingkungan di kawasan Jakarta Barat dan Jakarta Utara.",
    highlights: [
      "Peluncuran program Koci Peduli sebagai agenda sosial tahunan",
      "Kerja sama lintas komunitas pemuda di DKI Jakarta",
      "Keterlibatan aktif dalam perayaan Festival Pecinan Glodok",
    ],
    hanziAccent: "仁",
    location: "Kawasan Glodok & Kota Tua",
  },
  {
    year: "2010",
    era: "Perluasan Peran",
    title: "Inspirasi Pemilihan di Tingkat Nasional",
    narrative:
      "Keberhasilan Ikatan Koko Cici Jakarta mendorong lahirnya pemilihan serupa di berbagai provinsi di Indonesia. Para duta juga rutin mendampingi delegasi pariwisata DKI Jakarta dalam pameran regional.",
    highlights: [
      "Menjadi acuan pembentukan Koko Cici di berbagai provinsi",
      "Promosi wisata Jakarta di pameran pariwisata Asia Tenggara",
      "Pelestarian busana Kebaya Encim dan Cheongsam di acara kenegaraan",
    ],
    hanziAccent: "礼",
    location: "Jakarta Convention Center",
  },
  {
    year: "2015",
    era: "Wisata Sejarah",
    title: "Program Jelajah Pusaka Pecinan Jakarta",
    narrative:
      "Bersama Dinas Pariwisata dan Ekonomi Kreatif DKI Jakarta, para anggota meluncurkan tur jalan kaki tematik untuk memperkenalkan sejarah akulturasi Tionghoa-Betawi kepada masyarakat luas.",
    highlights: [
      "Inisiasi rute Jelajah Pusaka Petak Sembilan dan Pasar Baru",
      "Penyusunan panduan wisata kuliner dan cagar budaya Jakarta",
      "Partisipasi rutin dalam perayaan Imlek dan Cap Go Meh tingkat provinsi",
    ],
    hanziAccent: "文",
    location: "Petak Sembilan, Jakarta Barat",
  },
  {
    year: "2020",
    era: "Adaptasi & Solidaritas",
    title: "Bantuan Kemanusiaan & Program Daring",
    narrative:
      "Di tengah situasi pandemi, Ikatan Koko Cici Jakarta menggalang paket alat kesehatan bagi tenaga medis serta menyelenggarakan kelas wawasan budaya dan pariwisata secara daring.",
    highlights: [
      "Penyaluran bantuan alat kesehatan dan sembako di lima wilayah Jakarta",
      "Penyelenggaraan seri webinar budaya Tionghoa-Indonesia",
      "Pelaksanaan pembekalan dan audisi finalis secara hybrid",
    ],
    hanziAccent: "韧",
    location: "Seluruh Wilayah DKI Jakarta",
  },
  {
    year: "2024",
    era: "Kolaborasi Kreatif",
    title: "Mendukung Visi Jakarta Kota Global",
    narrative:
      "Menyambut arah Jakarta menuju Kota Global, para Koko Cici berkolaborasi dengan desainer muda, pelaku UMKM kuliner, dan pegiat ekowisata Kepulauan Seribu.",
    highlights: [
      "Kolaborasi peragaan busana akulturasi bersama desainer lokal",
      "Program pendampingan antar-angkatan bagi anggota baru",
      "Kampanye penanaman mangrove dan wisata ramah lingkungan",
    ],
    hanziAccent: "新",
    location: "Taman Ismail Marzuki & Kepulauan Seribu",
  },
  {
    year: "2026",
    era: "Masa Kini",
    title: "24 Tahun Mengabdi untuk Jakarta",
    narrative:
      "Memasuki tahun ke-24, Ikatan Koko Cici Jakarta memperbarui portal digital organisasi, menyusun arsip keanggotaan sejak 2002, serta membuka ruang partisipasi publik yang lebih luas.",
    highlights: [
      "Pembaruan arsip keanggotaan resmi 2002–2026",
      "Penguatan program kerja Pariwisata, Sosial, dan Budaya",
      "Persiapan rangkaian acara Malam Final Koko Cici Jakarta",
    ],
    hanziAccent: "盛",
    location: "DKI Jakarta",
  },
];

// ---------------------------------------------------------------------------
// 5. KEGIATAN & ARTIKEL
// ---------------------------------------------------------------------------
export type ArticleCategory =
  | "Semua"
  | "Kegiatan Sosial"
  | "Promosi Pariwisata"
  | "Budaya Tionghoa"
  | "Artikel & Wawasan";

export interface KegiatanArticle {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ArticleCategory, "Semua">;
  date: string;
  readingTime: string;
  author: string;
  tags: string[];
  excerpt: string;
  content: string[];
  featured?: boolean;
  hanziWatermark: string;
  location: string;
}

export const KEGIATAN_ARTICLES: KegiatanArticle[] = [
  {
    id: "art-1",
    slug: "jelajah-pusaka-petak-sembilan-2026",
    title: "Menyusuri Lorong Sejarah Petak Sembilan: Jejak Akulturasi Warga Jakarta",
    category: "Budaya Tionghoa",
    date: "14 November 2026",
    readingTime: "5 menit baca",
    author: "Tim Redaksi Koko Cici Jakarta",
    tags: ["Glodok", "Akulturasi", "Sejarah"],
    excerpt:
      "Ikatan Koko Cici Jakarta mengajak generasi muda berjalan kaki menyusuri kawasan Petak Sembilan untuk mengenal lebih dekat sejarah pertemuan budaya Tionghoa dan Betawi.",
    content: [
      "Kawasan Glodok dan Petak Sembilan bukan sekadar pusat perdagangan tua di Jakarta Barat, melainkan ruang hidup yang menyimpan cerita panjang perjumpaan berbagai budaya. Dalam kegiatan Jelajah Pusaka tahun ini, para anggota Koko Cici Jakarta memandu peserta mengunjungi Vihara Dharma Bhakti, Gereja Santa Maria de Fatima, hingga kedai kopi legendaris di Gang Gloria.",
      "Melalui penjelasan yang santai dan dialog terbuka, peserta diajak melihat bagaimana arsitektur, tradisi kuliner, dan kebiasaan sehari-hari warga terbentuk dari saling menghormati antar-komunitas.",
      "Ke depan, rute wisata jalan kaki ini akan terus dibuka secara berkala bagi pelajar dan wisatawan yang ingin mengenal sisi sejarah Jakarta secara langsung.",
    ],
    featured: true,
    hanziWatermark: "文",
    location: "Petak Sembilan, Jakarta Barat",
  },
  {
    id: "art-2",
    slug: "koci-peduli-donor-darah-2026",
    title: "Koci Peduli: 500 Kantong Darah & Pemeriksaan Kesehatan Gratis di Jakarta Utara",
    category: "Kegiatan Sosial",
    date: "28 Oktober 2026",
    readingTime: "4 menit baca",
    author: "Bidang Sosial & Pengabdian",
    tags: ["Koci Peduli", "Donor Darah", "Sosial"],
    excerpt:
      "Bekerja sama dengan PMI DKI Jakarta, kegiatan sosial Koci Peduli berhasil menghimpun ratusan pendonor dan menyalurkan paket pemeriksaan kesehatan bagi warga sekitar.",
    content: [
      "Kepedulian terhadap sesama warga Jakarta kembali diwujudkan melalui agenda rutin Koci Peduli di Jakarta Utara. Kegiatan ini menggabungkan donor darah bersama Palang Merah Indonesia dengan layanan cek kesehatan dasar gratis.",
      "Sebanyak lebih dari 500 peserta hadir sejak pagi hari. Selain layanan kesehatan, anggota ikatan juga membagikan paket perlengkapan sekolah bagi anak-anak di lingkungan sekitar.",
      "Program sosial ini menjadi pengingat bahwa tugas duta budaya bukan hanya tampil di panggung acara, melainkan hadir langsung membantu kebutuhan masyarakat.",
    ],
    hanziWatermark: "社",
    location: "Jakarta Utara",
  },
  {
    id: "art-3",
    slug: "promosi-ekowisata-kepulauan-seribu",
    title: "Menjaga Pesisir Kepulauan Seribu: Penanaman Mangrove & Wisata Berkelanjutan",
    category: "Promosi Pariwisata",
    date: "12 Oktober 2026",
    readingTime: "6 menit baca",
    author: "Bidang Pariwisata",
    tags: ["Kepulauan Seribu", "Ekowisata", "Pariwisata"],
    excerpt:
      "Para anggota Koko Cici Jakarta mengunjungi Pulau Pramuka untuk menanam bibit mangrove sekaligus mendokumentasikan potensi wisata bahari DKI Jakarta.",
    content: [
      "Selain gedung bertingkat dan pusat perbelanjaan, Jakarta memiliki gugusan Kepulauan Seribu yang menyimpan kekayaan alam laut dan sejarah maritim.",
      "Bersama Dinas Pariwisata dan Ekonomi Kreatif DKI Jakarta, para duta menanam 1.000 bibit mangrove dan berdialog dengan pengelola penginapan lokal mengenai pelayanan wisata yang ramah lingkungan.",
      "Dokumentasi perjalanan ini diharapkan dapat mengajak lebih banyak warga untuk berlibur ke Kepulauan Seribu sekaligus menjaga kebersihan lautnya.",
    ],
    hanziWatermark: "旅",
    location: "Pulau Pramuka, Kepulauan Seribu",
  },
  {
    id: "art-4",
    slug: "mengenal-kebaya-encim-dan-cheongsam",
    title: "Kebaya Encim dan Kerah Shanghai: Cerita di Balik Busana Resmi Cici Jakarta",
    category: "Artikel & Wawasan",
    date: "29 September 2026",
    readingTime: "5 menit baca",
    author: "Cici Aurelia Chandra",
    tags: ["Busana Adat", "Kebaya Encim", "Budaya"],
    excerpt:
      "Mengulas bagaimana sulaman kerancang Betawi dan potongan kerah Tionghoa menyatu menjadi identitas busana resmi para Cici Jakarta.",
    content: [
      "Setiap kali Cici Jakarta bertugas dalam acara resmi daerah, busana Kebaya Encim selalu menjadi bagian penting dari penampilan mereka. Bordir bunga yang halus dan warna-warna cerah mencerminkan perpaduan selera estetika Nusantara dan Tionghoa.",
      "Busana ini lahir dari adaptasi terhadap iklim tropis Jakarta yang tetap mempertahankan detail kerah serta motif simbolis tradisional.",
      "Melalui tulisan ini, kami berharap generasi muda semakin bangga mengenakan dan memahami sejarah di balik busana adat daerahnya.",
    ],
    hanziWatermark: "雅",
    location: "Museum Tekstil Jakarta",
  },
  {
    id: "art-5",
    slug: "taman-baca-akhir-pekan-pasar-baru",
    title: "Taman Baca Akhir Pekan: Mengajak Anak-Anak Pasar Baru Gemar Membaca",
    category: "Kegiatan Sosial",
    date: "15 September 2026",
    readingTime: "4 menit baca",
    author: "Cici Michelle Kurniawan",
    tags: ["Pendidikan", "Literasi", "Pasar Baru"],
    excerpt:
      "Setiap Sabtu pagi, pengurus dan anggota muda Koko Cici Jakarta menggelar lapak baca serta sesi bercerita bagi anak-anak di kawasan Pasar Baru.",
    content: [
      "Melalui Taman Baca Akhir Pekan, anggota Ikatan Koko Cici Jakarta membawa ratusan buku cerita bergambar dan alat mewarnai untuk anak-anak di Jakarta Pusat.",
      "Kegiatan mendongeng cerita rakyat Nusantara dan kisah teladan klasik membuat anak-anak antusias mengikuti setiap pertemuan.",
    ],
    hanziWatermark: "学",
    location: "Pasar Baru, Jakarta Pusat",
  },
  {
    id: "art-6",
    slug: "kuliner-peranakan-di-jakarta",
    title: "Merawat Cita Rasa Lama: Dari Laksa Betawi hingga Kue Keranjang",
    category: "Promosi Pariwisata",
    date: "02 September 2026",
    readingTime: "5 menit baca",
    author: "Koko Jonathan Salim",
    tags: ["Kuliner", "UMKM", "Jakarta"],
    excerpt:
      "Kuliner menjadi pintu masuk yang paling dekat untuk mengenalkan sejarah akulturasi Jakarta kepada wisatawan.",
    content: [
      "Semangkuk laksa, asinan, hingga kue keranjang memiliki jejak sejarah pertukaran bahan dan teknik memasak antar-warga Jakarta sejak berabad-abad lalu.",
      "Ikatan Koko Cici Jakarta terus mendukung pelaku usaha kuliner legendaris agar tetap dikenal oleh generasi muda melalui liputan dan tur kuliner berkala.",
    ],
    hanziWatermark: "味",
    location: "Jakarta Pusat & Barat",
  },
];

// ---------------------------------------------------------------------------
// 6. TIMELINE PEMILIHAN KOKO CICI JAKARTA
// ---------------------------------------------------------------------------
export interface PemilihanStage {
  id: string;
  step: string;
  title: string;
  phase: string;
  location: string;
  hanzi: string;
  description: string;
  documentationCaption: string;
  highlights: string[];
}

export const PEMILIHAN_STAGES: PemilihanStage[] = [
  {
    id: "stage-audisi",
    step: "01",
    title: "Audisi",
    phase: "Tahap Awal • Juni",
    location: "Jakarta Pusat",
    hanzi: "选",
    description:
      "Seleksi awal bagi seluruh pendaftar untuk menguji pengetahuan dasar pariwisata DKI Jakarta, wawasan budaya Tionghoa, kemampuan komunikasi, serta kepribadian.",
    documentationCaption:
      "Suasana registrasi ulang dan sesi wawancara tatap muka peserta Audisi Pemilihan Koko Cici Jakarta.",
    highlights: [
      "Tes tertulis wawasan pariwisata & budaya",
      "Wawancara kepribadian dan motivasi",
      "Penilaian kemampuan bahasa asing",
    ],
  },
  {
    id: "stage-semifinal",
    step: "02",
    title: "Semifinal",
    phase: "Penyaringan Finalis • Juni",
    location: "Balai Agung / Gedung Kesenian",
    hanzi: "竞",
    description:
      "Para semifinalis terpilih mengikuti uji pendalaman materi, studi kasus promosi pariwisata Jakarta, dan penilaian pembawaan diri untuk menentukan jajaran Finalis.",
    documentationCaption:
      "Para semifinalis memaparkan gagasan program kerja di hadapan dewan juri lintas bidang.",
    highlights: [
      "Presentasi gagasan pariwisata & sosial",
      "Diskusi kelompok & uji kepemimpinan",
      "Pengumuman resmi Finalis Koko & Cici",
    ],
  },
  {
    id: "stage-presscon",
    step: "03",
    title: "Press Conference",
    phase: "Pengenalan Publik • Juli",
    location: "DKI Jakarta",
    hanzi: "宣",
    description:
      "Konferensi pers resmi untuk memperkenalkan seluruh Finalis Koko Cici Jakarta kepada rekan media, mitra sponsor, serta masyarakat luas sekaligus pembukaan periode e-voting.",
    documentationCaption:
      "Sesi foto resmi dan tanya jawab finalis bersama awak media pada acara Press Conference.",
    highlights: [
      "Perkenalan perdana Finalis dengan selempang resmi",
      "Penyampaian tema pemilihan tahun berjalan",
      "Pembukaan dukungan publik & e-voting",
    ],
  },
  {
    id: "stage-h2h",
    step: "04",
    title: "H2H (Head to Head)",
    phase: "Karantina & Uji Kapasitas • Juli",
    location: "Masa Karantina",
    hanzi: "辩",
    description:
      "Sesi tanya jawab langsung antar-finalis yang menguji ketangkasan berpikir kritis, penguasaan isu sosial-budaya, serta kejelasan sikap sebagai calon duta daerah.",
    documentationCaption:
      "Momen adu gagasan dan dialog kritis dalam sesi Head to Head selama masa karantina.",
    highlights: [
      "Debat konstruktif isu pariwisata & sosial",
      "Penilaian ketenangan & retorika panggung",
      "Evaluasi langsung oleh juri kehormatan",
    ],
  },
  {
    id: "stage-talent",
    step: "05",
    title: "Talent Night",
    phase: "Malam Bakat • Juli",
    location: "Panggung Seni Jakarta",
    hanzi: "艺",
    description:
      "Panggung apresiasi seni di mana setiap finalis menampilkan bakat terbaiknya—mulai dari tari tradisional, alat musik Guzheng, vokal, hingga seni bela diri Wushu.",
    documentationCaption:
      "Penampilan kolaborasi seni musik dan tari tradisional Tionghoa-Betawi pada Malam Bakat.",
    highlights: [
      "Unjuk bakat individu dan kolaborasi seni",
      "Penilaian kreativitas & penghayatan budaya",
      "Penghargaan khusus Koko & Cici Berbakat",
    ],
  },
  {
    id: "stage-grandfinal",
    step: "06",
    title: "Grand Final",
    phase: "Malam Puncak • Akhir Juli",
    location: "Jakarta",
    hanzi: "冠",
    description:
      "Malam puncak penobatan Koko Jakarta dan Cici Jakarta terpilih yang akan mengemban amanah sebagai duta pariwisata, sosial, dan budaya Tionghoa DKI Jakarta.",
    documentationCaption:
      "Detik-detik penobatan dan penyematan mahkota serta selempang Koko & Cici Jakarta.",
    highlights: [
      "Parade busana resmi Kebaya Encim & Cheongsam",
      "Sesi Q&A final bersama dewan juri utama",
      "Penobatan Koko & Cici Jakarta serta Wakil-Wakilnya",
    ],
  },
];
