# SDIT Insan Mandiri Jakarta — Website (Vue 3)

Website profil sekolah statis untuk **SDIT Insan Mandiri Jakarta**, dibangun ulang dengan
tampilan modern namun tetap relevan dengan tema sekolah Islam terpadu. Struktur dan tata letak
mengikuti situs aslinya, dengan sejumlah peningkatan pada desain, animasi, dan pengalaman pengguna.

> Catatan: ini adalah proyek **front-end statis**. Fitur yang bergantung pada backend (login,
> proses pendaftaran sungguhan, dsb.) tidak diikutsertakan. Form SPMB & kontak diarahkan ke
> WhatsApp / hanya demo di sisi klien.

## Tech Stack

- **Vue 3** (Composition API, `<script setup>`)
- **Vue Router 4** — navigasi multi-halaman (history mode)
- **Vite** — dev server & build
- **Swiper** — hero slider
- **@vueuse/core** — utilitas reaktif (scroll, dll.)
- **Font Awesome 6** + Google Fonts (Plus Jakarta Sans & Fraunces)
- CSS murni dengan design token (tanpa framework UI) agar tampilan khas, bukan template generik

## Struktur Halaman

| Route | Halaman |
|-------|---------|
| `/` | Beranda (hero slider, keunggulan, profil singkat, statistik, guru, prestasi, testimoni, artikel, CTA) |
| `/profil` | Profil Sekolah (visi-misi, nilai karakter, timeline) |
| `/tenaga-pendidik` | Tenaga Pendidik |
| `/kegiatan` | Kegiatan sekolah |
| `/artikel` & `/artikel/:slug` | Artikel/berita + detail |
| `/galeri` | Galeri dengan lightbox |
| `/prestasi` | Prestasi siswa (dengan filter) |
| `/spmb` | SPMB Online (alur, gelombang, form → WhatsApp) |
| `/faq` | Pertanyaan umum (accordion) |
| `/kontak` | Kontak & peta |

## Menjalankan

```bash
npm install      # instal dependensi
npm run dev      # mode pengembangan (http://localhost:5173)
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build
```

## Struktur Folder

```
public/assets/img/      Aset gambar (logo, hero, dll.)
src/
  components/layout/     Navbar, Footer, tombol mengambang, scroll-to-top
  components/ui/         HeroSlider, NewsCard, StatCounter, PageHero, SectionHeading
  data/                  site.js (profil & kontak), content.js (konten halaman)
  directives/            v-reveal (animasi saat scroll)
  router/                Definisi rute
  styles/                main.css (design token global)
  views/                 Komponen tiap halaman
```

## Kredit Aset

Gambar (logo, foto kegiatan) bersumber dari situs resmi sekolah dan digunakan untuk keperluan
pengembangan/edukasi. Konten teks ditulis ulang agar relevan dengan profil sekolah.
