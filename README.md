<div align="center">
  <h1>Taqiyyah Adha</h1>
  <p><strong>Web Developer</strong></p>
  <p>Portofolio pribadi yang menampilkan profil, teknologi, dan project web yang saya kerjakan.</p>
</div>

<p align="center">
  <img src="public/portfolio-preview.png" alt="Preview website portofolio Taqiyyah Adha" width="100%">
</p>

<p align="center">
  <a href="mailto:taqiyyahadha@gmail.com">Email</a> ·
  <a href="https://github.com/taqiyyhdh">GitHub</a> ·
  <a href="https://www.linkedin.com/in/taqiyyahadha">LinkedIn</a>
</p>

## Tentang

Website portofolio satu halaman yang memperkenalkan saya sebagai Web Developer dengan fokus utama pada frontend dan pemahaman backend. Dibuat menggunakan Next.js dan TypeScript, dengan tampilan responsif, pilihan tema terang dan gelap, serta animasi yang otomatis dikurangi jika pengunjung mengaktifkan pengaturan Kurangi Gerakan di perangkatnya.

## Fitur

- **Profil:** perkenalan, pendidikan, dan fokus pengembangan.
- **Tech stack:** teknologi dikelompokkan berdasarkan frontend, backend dan database, cloud, serta tools.
- **Project:** carousel dengan galeri screenshot, navigasi, dan tautan demo atau source code.
- **Tema:** pilihan terang dan gelap, termasuk dukungan tema sistem.
- **Kontak:** tautan email dan WhatsApp, serta form untuk menyiapkan pesan melalui salah satunya.
- **Resume:** akses ke dokumen resume PDF.
- **Aksesibilitas:** navigasi section, focus indicator, dan dukungan reduced motion.

## Project Pilihan

- **[Sanaci Studio](https://sanaci-project.vercel.app/)**: website pemesanan gelas custom dengan studio desain, preview 3D, dan pemesanan melalui WhatsApp. Dibangun dengan Next.js, TypeScript, Three.js, Fabric.js, dan Supabase.
- **[PinkPass](https://github.com/taqiyyhdh/ticketing-app)**: sistem tiket event dengan kategori tiket, kode promo, e-ticket QR, dan check-in.
- **[MiniPOS](https://mini-pos-self-eta.vercel.app/)**: aplikasi kasir toko dengan mode demo, pengelolaan transaksi, dan dashboard omzet.
- **[Lapor.in](https://lapor-in-seven.vercel.app/)**: aplikasi pelaporan warga berbasis suara dan AI. Project tim, dengan kontribusi pada seluruh sisi admin.
- **[Ami Cake](https://amicake.vercel.app/)**: website toko kue dengan katalog dan pemesanan WhatsApp. Project berdua, dengan kontribusi pada website publik.
- **POSify**: aplikasi kasir dengan role admin dan kasir, REST API, serta laporan keuangan. Project tim, dengan kontribusi pada frontend dan keamanan backend. [Frontend](https://github.com/taqiyyhdh/POS-Frontend) · [Backend](https://github.com/taqiyyhdh/POS-Backend)

## Teknologi

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **UI dan animasi:** Framer Motion, Lucide React, DotLottie React Player
- **Ikon teknologi:** Simple Icons
- **Tooling:** npm, ESLint

## Menjalankan Secara Lokal

**Persyaratan:** Node.js 20.9 atau lebih baru dan npm.

```bash
git clone https://github.com/taqiyyhdh/portofolio.git
cd portofolio
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Skrip

| Perintah | Keterangan |
| --- | --- |
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production build |
| `npm run lint` | Menjalankan ESLint |

## Struktur Project

```text
src/
├── app/                  # Layout, halaman utama, dan CSS global
├── components/           # Section halaman dan komponen UI
├── data/
│   └── portofolioData.ts # Konten profil, tech stack, kontak, dan project
└── lib/                  # Helper animasi dan style tombol

public/
├── portfolio-preview.png # Gambar preview README
├── profile.jpeg          # Foto profil
├── resume.pdf            # Dokumen resume
├── hero-animation.lottie # Animasi Hero
├── projects/             # Screenshot project
└── tech/                 # Logo teknologi
```

Konten profil dan project dapat diperbarui di [src/data/portofolioData.ts](src/data/portofolioData.ts).

## Kontak

- Email: [taqiyyahadha@gmail.com](mailto:taqiyyahadha@gmail.com)
- GitHub: [taqiyyhdh](https://github.com/taqiyyhdh)
- LinkedIn: [taqiyyahadha](https://www.linkedin.com/in/taqiyyahadha)
- Instagram: [taqiyyhdh](https://www.instagram.com/taqiyyhdh/)
