import {
  type SimpleIcon,
  siCss,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siWhatsapp,
} from "simple-icons";

export const personalInfo = {
  name: "Taqiyyah Adha",
  role: "Web Developer",
  // Bio satu kalimat di Hero; teks di antara **…** ditebalkan
  bio: "Saya membangun website yang **rapi, responsif, dan nyaman digunakan**, dengan **frontend** sebagai keahlian utama yang didukung pemahaman backend.",
  // Teks di antara **…** ditebalkan di section About
  aboutBio: "Perjalanan saya di dunia IT berawal dari bangku kuliah **S1 Sistem Informasi**, yang kemudian menumbuhkan minat saya pada web development. Sejak awal 2026, saya mendalaminya secara serius, dimulai dari belajar mandiri, lalu dilanjutkan dengan **pelatihan intensif fullstack developer**. Dari proses inilah lahir berbagai project, mulai dari studio desain gelas dengan preview 3D, sistem tiket event berbasis QR code, hingga aplikasi kasir. **Frontend** menjadi bidang yang paling saya minati, terutama dalam memperhatikan detail tampilan dan kenyamanan pengguna. Selain itu, saya juga terbiasa mengerjakan sisi backend agar aplikasi dapat berjalan secara utuh.",
  email: "taqiyyahadha@gmail.com",
  github: "https://github.com/taqiyyhdh",
  location: "Padang, Indonesia",
};

// Kutipan penutup di bawah bio (section About)
export const aboutQuote = "Code is the foundation, but intuitive user experience is the true destination.";

// Fakta singkat di bawah foto (section About). icon: "focus" | "education" | "principle"
export const aboutFacts = [
  { icon: "focus", label: "Bidang utama", value: "Frontend Development" },
  { icon: "education", label: "Pendidikan", value: "S1 Sistem Informasi" },
  { icon: "principle", label: "Prinsip kerja", value: "Clean code & UI" },
] as const;

export interface TechItem {
  name: string;
  /** Path SVG logo (viewBox 0 0 24 24) dari Simple Icons. */
  iconPath: string;
  /** Warna asli merek untuk logo; kosong bila hitam/putih (logo lalu memakai warna teks tema). */
  brandColor?: string;
  /** Logo resmi berwarna penuh (file di /public/tech), dipakai menggantikan iconPath bila logo Simple Icons hanya berupa garis. */
  iconSrc?: string;
  /** true = logo ditaruh di kotak berisi warna teks (untuk merek yang logonya hanya tulisan tipis, seperti Express). */
  filledBadge?: boolean;
  /** Warna kotak di belakang logo iconSrc berwarna putih (untuk logo bergaris seperti lumba-lumba MySQL). */
  badgeColor?: string;
}

// Merek yang warnanya nyaris hitam atau nyaris putih (Express #0A0A0A, GitHub #181717) tidak terlihat
// di salah satu tema, jadi diperlakukan seperti merek hitam/putih dan memakai warna teks.
const isNearBlackOrWhite = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 40 || brightness > 235;
};

const tech = (name: string, icon: SimpleIcon): TechItem => ({
  name,
  iconPath: icon.path,
  brandColor: isNearBlackOrWhite(icon.hex) ? undefined : `#${icon.hex}`,
});

export interface TechGroup {
  /** Nama kelompok, tampil sebagai label kecil "// nama" di atas ubin logo. */
  name: string;
  items: TechItem[];
}

// Tiap baris berisi satu atau lebih kelompok dan ditampilkan rata tengah di section Tech Stack
export const techStackRows: TechGroup[][] = [
  [
    {
      name: "Frontend",
      items: [
        tech("HTML", siHtml5),
        tech("CSS", siCss),
        tech("JavaScript", siJavascript),
        tech("TypeScript", siTypescript),
        tech("React", siReact),
        tech("Next.js", siNextdotjs),
        tech("Vite", siVite),
        tech("Tailwind CSS", siTailwindcss),
      ],
    },
  ],
  [
    {
      name: "Backend & Database",
      items: [
        { ...tech("Node.js", siNodedotjs), iconSrc: "/tech/nodejs.svg" },
        { ...tech("Express", siExpress), filledBadge: true },
        { ...tech("MySQL", siMysql), iconSrc: "/tech/mysql.svg", badgeColor: "#00758F" },
        { ...tech("PostgreSQL", siPostgresql), iconSrc: "/tech/postgresql.svg" },
      ],
    },
    {
      name: "Cloud",
      items: [
        tech("Supabase", siSupabase),
        { ...tech("Firebase", siFirebase), iconSrc: "/tech/firebase.svg" },
        tech("Vercel", siVercel),
      ],
    },
  ],
  [
    {
      name: "Tools",
      items: [tech("Git", siGit), tech("GitHub", siGithub), tech("Postman", siPostman)],
    },
  ],
];

export interface Project {
  id: string;
  /** Nama proyek, tampil sebagai judul besar di kartu. */
  title: string;
  /** Keterangan singkat di bawah judul (opsional). */
  subtitle?: string;
  /** Deskripsi ±150–200 huruf (3–4 baris di laptop); untuk project kelompok sebutkan juga bagian yang kamu kerjakan. */
  description: string;
  /** Tangkapan layar utama, rasio ±2:1 (layar laptop penuh, tanpa tab dan address bar browser). Kosong = placeholder. */
  image?: string;
  /** Tangkapan layar tambahan untuk galeri kecil di bawah gambar utama (opsional). */
  gallery?: string[];
  /** 3 fitur singkat (maks. ±45 huruf agar muat satu baris di laptop). Project kelompok boleh berisi fitur seluruh aplikasi. */
  features: string[];
  tags: string[];
  /** true = project kelompok; label fitur menjadi "// fitur aplikasi". Bagian yang kamu kerjakan disebut di deskripsi. */
  team?: boolean;
  demoLink?: string;
  githubLink?: string;
  /** Dipakai bila kode project terbagi di beberapa repo (misalnya frontend dan backend); menggantikan githubLink. */
  sourceLinks?: { label: string; url: string }[];
}

// Urutan tampil di carousel: project sendiri dulu, lalu project kelompok
export const projects: Project[] = [
  {
    id: "sanaci-studio",
    title: "Sanaci Studio",
    subtitle: "Website Pemesanan Gelas Custom dengan Preview 3D",
    description:
      "Website untuk UMKM sablon gelas. Pelanggan dapat mendesain tumbler atau mug sendiri, melihat hasilnya dalam preview 3D, lalu memesan langsung lewat WhatsApp.",
    image: "/projects/sanaci-studio-beranda.png",
    gallery: ["/projects/sanaci-studio-katalog.png", "/projects/sanaci-studio-studio.png", "/projects/sanaci-studio-form-pesan.png"],
    features: [
      "Studio desain foto & teks dengan 12 font",
      "Preview 3D yang bisa diputar dan di-zoom",
      "Pesanan otomatis terkirim ke WhatsApp",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Fabric.js", "Supabase"],
    demoLink: "https://sanaci-project.vercel.app/",
    githubLink: "https://github.com/taqiyyhdh/sanaci-project",
  },
  {
    id: "pinkpass",
    title: "PinkPass",
    subtitle: "Sistem Penjualan Tiket Event & Check-in",
    description:
      "Aplikasi untuk panitia event: menjual tiket berbagai kategori, mengatur kuota dan kode promo, menerbitkan e-ticket ber-QR, hingga memeriksa peserta di pintu masuk.",
    image: "/projects/pinkpass-dashboard.png",
    gallery: ["/projects/pinkpass-login.png", "/projects/pinkpass-e-ticket.png", "/projects/pinkpass-check-in.png"],
    features: [
      "Login dengan role Admin dan Petugas Gerbang",
      "Kuota tiket dijaga transaksi database",
      "E-ticket ber-QR, check-in, dan laporan PDF",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "MySQL", "Zod", "Recharts", "qrcode.react"],
    // Belum di-deploy (butuh database MySQL online), jadi tanpa demoLink
    githubLink: "https://github.com/taqiyyhdh/ticketing-app",
  },
  {
    id: "mini-pos",
    title: "MiniPOS",
    subtitle: "Aplikasi Kasir Toko Berbasis Web",
    description:
      "Aplikasi kasir untuk toko kecil: mencatat produk, melayani penjualan, dan memantau omzet, dengan Firebase sebagai backend. Tersedia mode demo agar siapa pun bisa mencoba tanpa mendaftar.",
    image: "/projects/mini-pos-dashboard.png",
    gallery: ["/projects/mini-pos-kasir.png", "/projects/mini-pos-login.png"],
    features: [
      "Mode demo tanpa perlu mendaftar",
      "Kasir dengan keranjang dan hitung kembalian",
      "Dashboard omzet dan produk terlaris",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Recharts"],
    demoLink: "https://mini-pos-self-eta.vercel.app/",
    githubLink: "https://github.com/taqiyyhdh/mini-pos",
  },
  {
    id: "lapor-in",
    title: "Lapor.in",
    subtitle: "Aplikasi Pelaporan Warga dengan Suara & AI",
    description:
      "Dibuat untuk hackathon bertema \"AI for Access and Digital Life\": warga cukup melapor lewat suara, lalu AI menyusun laporannya. Dikerjakan tim 5 orang; saya membangun seluruh sisi admin.",
    image: "/projects/lapor-in-beranda.png",
    gallery: ["/projects/lapor-in-dashboard-admin.png", "/projects/lapor-in-peta.png"],
    features: [
      "Lapor dengan suara, disusun otomatis oleh AI",
      "Peta publik laporan yang sudah diverifikasi",
      "Dashboard admin untuk verifikasi laporan",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Firebase", "Gemini AI", "Leaflet"],
    team: true,
    demoLink: "https://lapor-in-seven.vercel.app/",
    githubLink: "https://github.com/afikrij-18/lapor-in",
  },
  {
    id: "ami-cake",
    title: "Ami Cake",
    subtitle: "Website Toko Kue Bertema Bakery",
    description:
      "Website toko kue rumahan bergaya scrapbook; pembeli melihat katalog lalu memesan lewat WhatsApp. Dikerjakan berdua; saya membangun seluruh website publik yang dilihat pembeli.",
    image: "/projects/ami-cake-beranda.png",
    gallery: ["/projects/ami-cake-produk-terlaris.png", "/projects/ami-cake-katalog.png"],
    features: [
      "Katalog produk dengan filter kategori",
      "Panel admin untuk mengelola isi website",
      "Pesan langsung via WhatsApp",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Motion", "Leaflet"],
    team: true,
    demoLink: "https://amicake.vercel.app/",
    githubLink: "https://github.com/afikrij-18/amicake",
  },
  {
    id: "posify",
    title: "POSify",
    subtitle: "Sistem Kasir dengan Manajemen Toko & Laporan Keuangan",
    description:
      "Aplikasi kasir dengan role admin dan kasir, REST API Express dan MySQL, serta laporan keuangan harian. Dikerjakan tim 3 orang; saya membangun sebagian besar frontend dan keamanan backend.",
    image: "/projects/posify-beranda.png",
    gallery: ["/projects/posify-login.png", "/projects/posify-kasir.png"],
    features: [
      "Role admin dan kasir dengan login JWT",
      "Kasir, invoice, dan riwayat transaksi",
      "Laporan keuangan dan pencatatan pengeluaran",
    ],
    tags: ["React", "Tailwind CSS", "Express", "MySQL", "Sequelize", "JWT"],
    team: true,
    // Belum di-deploy, jadi tanpa demoLink
    sourceLinks: [
      { label: "Kode Frontend", url: "https://github.com/taqiyyhdh/POS-Frontend" },
      { label: "Kode Backend", url: "https://github.com/taqiyyhdh/POS-Backend" },
    ],
  },
];

// Path SVG ikon sosial (viewBox 0 0 24 24), dipakai di Hero dan Contact
export const socialIcons = {
  email: "M1.5 4.5a3 3 0 0 1 3-3h15a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3v-15Zm3-1.5a1.5 1.5 0 0 0-1.5 1.5v.425l9 5.4 9-5.4V4.5a1.5 1.5 0 0 0-1.5-1.5h-15Zm16.5 4.075-8.486 5.091a1 1 0 0 1-1.028 0L3 7.075V19.5a1.5 1.5 0 0 0 1.5 1.5h15a1.5 1.5 0 0 0 1.5-1.5V7.075Z",
  github: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
  linkedin: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  whatsapp: siWhatsapp.path,
};

export const contactInfo = {
  phone: "6282311259005",
  socials: [
    {
      name: "Email",
      url: `mailto:${personalInfo.email}`,
      svgPath: socialIcons.email,
    },
    {
      name: "GitHub",
      url: personalInfo.github,
      svgPath: socialIcons.github,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/taqiyyahadha",
      svgPath: socialIcons.linkedin,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/taqiyyhdh/",
      svgPath: socialIcons.instagram,
    },
  ],
};
