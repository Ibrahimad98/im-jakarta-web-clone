// Konten halaman (ditulis ulang, relevan dengan profil sekolah).
import { school } from './site.js'

export const features = [
  {
    icon: 'fa-solid fa-hand-holding-heart',
    title: 'Sekolah Sayang Teman',
    text: 'Menumbuhkan empati, adab, dan kasih sayang antar sesama dalam setiap interaksi di kelas maupun di luar kelas.',
  },
  {
    icon: 'fa-solid fa-medal',
    title: 'Sekolah Para Juara',
    text: 'Setiap anak diyakini cerdas dengan keunikan dan potensinya masing-masing, lalu dibimbing untuk berani berprestasi.',
  },
  {
    icon: 'fa-solid fa-mosque',
    title: 'Sekolah Berbasis Sholat',
    text: 'Seluruh aktivitas pendidikan berakar dari nilai-nilai ibadah, Al-Qur’an, dan kedisiplinan sholat berjamaah.',
  },
  {
    icon: 'fa-solid fa-shield-heart',
    title: 'Sekolah Berkarakter',
    text: 'Menanamkan lima karakter utama: Jujur, Peduli, Bersih, Disiplin, dan Mandiri sebagai fondasi kepribadian.',
  },
]

export const stats = [
  { value: 20, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 60, suffix: '+', label: 'Guru Bersertifikat' },
  { value: 800, suffix: '+', label: 'Siswa Aktif' },
  { value: 100, suffix: '%', label: 'Kelulusan' },
]

export const whyUs = [
  {
    icon: 'fa-solid fa-book-quran',
    title: 'Kurikulum Terpadu',
    text: 'Memadukan Kurikulum Nasional dengan nilai-nilai keislaman dan tahsin-tahfizh Al-Qur’an secara seimbang.',
  },
  {
    icon: 'fa-solid fa-chalkboard-user',
    title: 'Guru Berpengalaman',
    text: 'Tim pendidik profesional yang mengajar dengan hati, menggabungkan ilmu, empati, dan kreativitas.',
  },
  {
    icon: 'fa-solid fa-people-roof',
    title: 'Lingkungan Aman',
    text: 'Suasana belajar yang hangat, ramah anak, dan bebas perundungan dengan pendampingan menyeluruh.',
  },
  {
    icon: 'fa-solid fa-flask',
    title: 'Pembelajaran Aktif',
    text: 'Metode menyenangkan dan bermakna agar siswa mencintai belajar serta berpikir kritis sejak dini.',
  },
  {
    icon: 'fa-solid fa-futbol',
    title: 'Ekstrakurikuler Beragam',
    text: 'Panahan, tari, robotik, sains, hingga seni — ruang bagi setiap bakat untuk tumbuh dan berprestasi.',
  },
  {
    icon: 'fa-solid fa-award',
    title: 'Terakreditasi A',
    text: 'Mutu pendidikan yang diakui dan terus dijaga di bawah naungan JSIT Indonesia.',
  },
]

export const teachers = [
  { name: 'Ust. Ahmad Fauzan, S.Pd.', role: 'Kepala Sekolah', subject: 'Manajemen Pendidikan', img: '/assets/img/news-1.jpg' },
  { name: 'Usth. Siti Nurhaliza, S.Pd.', role: 'Wakil Kurikulum', subject: 'Bahasa Indonesia', img: '/assets/img/news-2.jpg' },
  { name: 'Ust. Muhammad Rizki, Lc.', role: 'Koordinator Tahfizh', subject: 'Al-Qur’an & Tahfizh', img: '/assets/img/news-3.png' },
  { name: 'Usth. Aisyah Rahmawati, S.Pd.', role: 'Guru Kelas', subject: 'Matematika', img: '/assets/img/news-4.png' },
  { name: 'Ust. Bayu Pratama, S.Pd.', role: 'Guru Kelas', subject: 'Sains & Lingkungan', img: '/assets/img/news-5.jpg' },
  { name: 'Usth. Dewi Lestari, S.Pd.', role: 'Wali Kelas', subject: 'Bahasa Inggris', img: '/assets/img/welcome.jpg' },
  { name: 'Ust. Hidayat Nur, S.Kom.', role: 'Guru TIK', subject: 'Teknologi & Robotik', img: '/assets/img/news-1.jpg' },
  { name: 'Usth. Maryam Salsabila, S.Pd.', role: 'Guru BK', subject: 'Bimbingan Konseling', img: '/assets/img/news-2.jpg' },
]

export const news = [
  {
    slug: 'lomba-menggambar-rumahku-indonesia',
    title: 'Lomba Menggambar “Rumahku Indonesia” Asah Kreativitas Murid',
    date: '2026-06-10',
    category: 'Kegiatan',
    img: '/assets/img/news-1.jpg',
    excerpt:
      'Ratusan murid menuangkan imajinasi tentang Indonesia melalui kanvas dalam lomba menggambar yang penuh warna dan semangat.',
  },
  {
    slug: 'wisuda-angkatan-19-2026',
    title: 'Angkatan 19 SDIT Insan Mandiri Resmi Lulus pada Wisuda 2026',
    date: '2026-06-05',
    category: 'Prestasi',
    img: '/assets/img/news-2.jpg',
    excerpt:
      'Suasana haru dan bangga menyelimuti prosesi wisuda angkatan ke-19 yang menandai babak baru perjalanan para lulusan.',
  },
  {
    slug: 'kelulusan-kelas-vi-100-persen',
    title: 'Kelulusan Kelas VI Capai 100 Persen',
    date: '2026-05-28',
    category: 'Prestasi',
    img: '/assets/img/news-3.png',
    excerpt:
      'Seluruh murid kelas VI dinyatakan lulus dengan capaian akademik dan karakter yang membanggakan sekolah.',
  },
  {
    slug: 'lampaui-rata-rata-tka-2026',
    title: 'Nilai Murid Lampaui Rata-rata TKA 2026',
    date: '2026-05-20',
    category: 'Akademik',
    img: '/assets/img/news-4.png',
    excerpt:
      'Hasil Tes Kemampuan Akademik menempatkan murid Insan Mandiri di atas rata-rata, buah dari pembelajaran yang konsisten.',
  },
  {
    slug: 'arabic-day-english-day',
    title: 'Arabic Day & English Day Berlangsung Meriah',
    date: '2026-05-12',
    category: 'Kegiatan',
    img: '/assets/img/news-5.jpg',
    excerpt:
      'Murid tampil percaya diri berbahasa Arab dan Inggris lewat drama, pidato, dan permainan edukatif yang seru.',
  },
  {
    slug: 'field-trip-pelita-desa-2025',
    title: 'Field Trip 2025: Belajar dan Bertualang di Alam Terbuka',
    date: '2025-11-18',
    category: 'Kegiatan',
    img: '/assets/img/hero-4.png',
    excerpt:
      'Pelita Desa, Bogor menjadi ruang belajar luar kelas tentang kemandirian, kerja sama, dan kecintaan pada alam.',
  },
]

export const achievements = [
  { title: 'Juara 3 Tari — Nusantara Award 2026', tag: 'Seni', img: '/assets/img/news-5.jpg' },
  { title: 'Juara Senam Artistik — O2SN', tag: 'Olahraga', img: '/assets/img/news-1.jpg' },
  { title: 'Prestasi Panahan — Archery Battle 2026', tag: 'Olahraga', img: '/assets/img/news-2.jpg' },
  { title: 'Peserta Terbaik OSN-K 2026', tag: 'Akademik', img: '/assets/img/news-4.png' },
  { title: 'Lulus 100% Kelas VI 2026', tag: 'Akademik', img: '/assets/img/news-3.png' },
  { title: 'Juara Tahfizh Antar Sekolah', tag: 'Al-Qur’an', img: '/assets/img/hero-3.png' },
]

export const events = [
  {
    title: 'Penerimaan Murid Baru (SPMB) 2026/2027',
    date: '2026-07-01',
    place: 'Kampus Insan Mandiri & Online',
    img: '/assets/img/hero-5.png',
    desc: 'Gelombang pendaftaran murid baru dibuka. Kuota terbatas dengan beragam jalur seleksi.',
  },
  {
    title: 'Super Camp — Citra Alam Riverside',
    date: '2025-10-14',
    place: 'Cisarua, Bogor',
    img: '/assets/img/hero-2.png',
    desc: 'Perkemahan karakter yang menumbuhkan keteladanan, persahabatan, dan kecintaan pada alam.',
  },
  {
    title: 'Assembly Spektakuler di Kalibata City Square',
    date: '2025-09-20',
    place: 'Kalibata City Square',
    img: '/assets/img/hero-1.png',
    desc: 'Generasi Alpha penjaga tradisi tampil memukau dalam gelaran assembly tahunan sekolah.',
  },
  {
    title: 'Field Trip Pelita Desa',
    date: '2025-11-18',
    place: 'Pelita Desa, Bogor',
    img: '/assets/img/hero-4.png',
    desc: 'Belajar bertani, beternak, dan bekerja sama langsung di tengah alam terbuka.',
  },
]

export const gallery = [
  { img: '/assets/img/hero-1.png', cap: 'Assembly Tahunan' },
  { img: '/assets/img/hero-2.png', cap: 'Super Camp' },
  { img: '/assets/img/hero-3.png', cap: 'Kegiatan Belajar' },
  { img: '/assets/img/hero-4.png', cap: 'Field Trip' },
  { img: '/assets/img/news-1.jpg', cap: 'Lomba Kreativitas' },
  { img: '/assets/img/news-2.jpg', cap: 'Wisuda Angkatan 19' },
  { img: '/assets/img/news-5.jpg', cap: 'Arabic & English Day' },
  { img: '/assets/img/parallax.jpg', cap: 'Suasana Sekolah' },
]

export const testimonials = [
  {
    name: 'Ibu Rahmawati',
    role: 'Orang Tua Murid Kelas 2 & 6',
    text: 'Anak saya jadi lebih disiplin sholat dan percaya diri. Gurunya komunikatif dan benar-benar memperhatikan perkembangan tiap anak.',
    img: '/assets/img/news-2.jpg',
  },
  {
    name: 'Bapak Hendra',
    role: 'Calon Orang Tua Murid',
    text: 'Saya terkesan dengan lingkungan yang ramah anak dan program tahfizh-nya. Proses SPMB-nya juga jelas dan mudah diikuti.',
    img: '/assets/img/news-1.jpg',
  },
  {
    name: 'Ibu Sari',
    role: 'Orang Tua Murid Kelas 4',
    text: 'Banyak kegiatan yang menumbuhkan karakter. Anak senang berangkat sekolah dan punya banyak teman baik.',
    img: '/assets/img/news-5.jpg',
  },
]

export const faqs = [
  {
    q: 'Apa keunggulan kurikulum di SDIT Insan Mandiri?',
    a: 'Kami memadukan Kurikulum Nasional dengan pembinaan keislaman, tahsin-tahfizh Al-Qur’an, serta pembentukan lima karakter utama: jujur, peduli, bersih, disiplin, dan mandiri.',
  },
  {
    q: 'Kapan pendaftaran murid baru (SPMB) dibuka?',
    a: 'Pendaftaran murid baru tahun ajaran 2026/2027 dibuka mulai gelombang pertama. Kuota terbatas, sehingga disarankan mendaftar lebih awal melalui kanal resmi sekolah.',
  },
  {
    q: 'Apakah tersedia program tahfizh Al-Qur’an?',
    a: 'Ya. Program tahfizh menjadi bagian inti dari pembinaan harian dengan target hafalan yang terukur dan pendampingan oleh guru bersertifikat.',
  },
  {
    q: 'Ekstrakurikuler apa saja yang tersedia?',
    a: 'Beragam pilihan mulai dari panahan, tari, robotik, sains, seni, hingga olahraga, sehingga setiap bakat anak memiliki ruang untuk berkembang.',
  },
  {
    q: 'Bagaimana sekolah menjaga keamanan dan kenyamanan anak?',
    a: 'Sekolah menerapkan lingkungan ramah anak dan anti-perundungan dengan pendampingan menyeluruh oleh wali kelas dan guru bimbingan konseling.',
  },
  {
    q: 'Apa status akreditasi sekolah?',
    a: `${school.name} terakreditasi A dan bernaung di bawah Jaringan Sekolah Islam Terpadu (JSIT) Indonesia.`,
  },
]

export const heroSlides = [
  {
    img: '/assets/img/hero-1.png',
    eyebrow: 'Selamat Datang',
    title: 'Membentuk Generasi Mandiri & Berakhlak Qur’ani',
    text: 'Sekolah Dasar Islam Terpadu terakreditasi A di jantung Jakarta Selatan.',
    cta: { label: 'Daftar SPMB', to: '/spmb' },
    cta2: { label: 'Profil Sekolah', to: '/profil' },
  },
  {
    img: '/assets/img/hero-2.png',
    eyebrow: 'Super Camp 2025',
    title: 'Belajar Keteladanan & Cinta Alam',
    text: 'Citra Alam Riverside, Cisarua — menumbuhkan karakter lewat pengalaman nyata.',
    cta: { label: 'Lihat Kegiatan', to: '/kegiatan' },
  },
  {
    img: '/assets/img/hero-4.png',
    eyebrow: 'Field Trip 2025',
    title: 'Petualangan Belajar di Alam Terbuka',
    text: 'Pelita Desa, Bogor — kelas tanpa dinding untuk kemandirian dan kerja sama.',
    cta: { label: 'Baca Artikel', to: '/artikel' },
  },
  {
    img: '/assets/img/hero-5.png',
    eyebrow: 'SPMB 2026/2027',
    title: 'Penerimaan Murid Baru Telah Dibuka',
    text: 'Bergabunglah bersama keluarga besar Insan Mandiri Jakarta.',
    cta: { label: 'Daftar Sekarang', to: '/spmb' },
  },
]
