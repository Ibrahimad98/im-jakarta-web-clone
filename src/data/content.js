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

// Album galeri — judul, tanggal, dan momen mengikuti dokumentasi kegiatan sekolah.
// Daftar foto tiap album dihasilkan otomatis (lihat album-manifest.js).
import albumPhotos from './album-manifest.js'

const albums = [
  { id: 'a01', slug: 'lomba-menggambar-rumahku-indonesia', cap: 'Lomba Menggambar “Rumahku Indonesia”', date: '2026-06-15', cat: 'Kegiatan', desc: 'Murid menuangkan imajinasi tentang Indonesia melalui kanvas dalam lomba menggambar yang penuh warna dan semangat.' },
  { id: 'a02', slug: 'wisuda-angkatan-19-2026', cap: 'Angkatan 19 Resmi Lulus pada Wisuda 2026', date: '2026-06-05', cat: 'Akademik', desc: 'Prosesi wisuda yang haru dan membanggakan menandai babak baru perjalanan para lulusan.' },
  { id: 'a03', slug: 'angkatan-xix-lulus-100-persen', cap: 'Angkatan XIX Lulus 100 Persen', date: '2026-05-28', cat: 'Akademik', desc: 'Seluruh murid kelas VI dinyatakan lulus dengan capaian akademik dan karakter yang membanggakan.' },
  { id: 'a04', slug: 'idul-adha-pendidikan-karakter', cap: 'Idul Adha: Momentum Pendidikan Karakter', date: '2026-06-07', cat: 'Keagamaan', desc: 'Perayaan Idul Adha menjadi sarana menanamkan nilai keikhlasan, berbagi, dan kepedulian.' },
  { id: 'a05', slug: 'haflah-takrim-2026', cap: 'Haflah Takrim 2026 yang Penuh Haru', date: '2026-06-02', cat: 'Keagamaan', desc: 'Apresiasi atas pencapaian murid dalam tahfizh dan pembinaan keislaman sepanjang tahun.' },
  { id: 'a06', slug: 'edukasi-menjaga-diri', cap: 'Bekali Siswa Edukasi Menjaga Diri', date: '2026-05-13', cat: 'Kegiatan', desc: 'Edukasi penting yang membekali murid untuk mengenali dan menjaga diri dengan bijak.' },
  { id: 'a07', slug: 'assembly-2026-kalibata-city', cap: 'Assembly 2026 di Kalibata City', date: '2026-05-20', cat: 'Kegiatan', desc: 'Murid tampil memukau dalam gelaran assembly tahunan yang meriah.' },
  { id: 'a08', slug: 'halalbihalal-imj-2026', cap: 'Halalbihalal Keluarga Besar IMJ 2026', date: '2026-04-04', cat: 'Keagamaan', desc: 'Momen mempererat silaturahmi antara guru, murid, dan orang tua di bulan Syawal.' },
  { id: 'a09', slug: 'sholat-idul-fitri-2026', cap: 'Sholat Idul Fitri 2026', date: '2026-03-21', cat: 'Keagamaan', desc: 'Pelaksanaan sholat Idul Fitri bersama keluarga besar sekolah dengan khidmat.' },
  { id: 'a10', slug: 'itikaf-ramadhan-1447h', cap: 'I’tikaf Ramadhan 1447 H', date: '2026-03-13', cat: 'Keagamaan', desc: 'Membina kedekatan dengan Al-Qur’an dan ibadah di malam-malam Ramadhan.' },
  { id: 'a11', slug: 'tka-2026-literasi-numerasi', cap: 'TKA 2026: Uji Literasi & Numerasi', date: '2026-03-10', cat: 'Akademik', desc: 'Tes Kemampuan Akademik mengukur capaian literasi dan numerasi murid.' },
  { id: 'a12', slug: 'penutupan-pesantren-ramadhan', cap: 'Penutupan Pesantren Ramadhan', date: '2026-03-10', cat: 'Keagamaan', desc: 'Rangkaian pesantren Ramadhan ditutup dengan kegiatan buka puasa bersama.' },
  { id: 'a13', slug: 'pesantren-ramadhan', cap: 'Pesantren Ramadhan', date: '2026-03-08', cat: 'Keagamaan', desc: 'Pembinaan keislaman intensif yang menumbuhkan kecintaan murid pada ibadah.' },
  { id: 'a14', slug: 'sosiodrama', cap: 'Sosiodrama', date: '2026-03-05', cat: 'Kegiatan', desc: 'Pembelajaran lewat sosiodrama yang melatih empati, kerja sama, dan kepercayaan diri.' },
  { id: 'a15', slug: 'tarhib-ramadhan-1447h', cap: 'Tarhib Ramadhan 1447 H', date: '2026-02-28', cat: 'Keagamaan', desc: 'Menyambut datangnya bulan suci Ramadhan dengan penuh semangat dan kegembiraan.' },
  { id: 'a16', slug: 'bazar-murah-kepedulian', cap: 'Bazar Murah: Perkuat Nilai Kepedulian', date: '2026-02-06', cat: 'Kegiatan', desc: 'Kegiatan bazar murah yang menanamkan nilai kepedulian dan berbagi kepada sesama.' },
  { id: 'a17', slug: 'pramuka-feeling-warna', cap: 'Pramuka: Mengenal Emosi Lewat Feeling Warna', date: '2026-02-04', cat: 'Ekstrakurikuler', desc: 'Kegiatan pramuka yang mengenalkan murid pada pengelolaan emosi melalui permainan warna.' },
  { id: 'a18', slug: 'seminar-generasi-alpha', cap: 'Seminar Pendidikan Generasi Alpha', date: '2026-02-01', cat: 'Kegiatan', desc: 'Wawasan mendidik generasi Alpha di tengah perkembangan teknologi dan zaman.' },
  { id: 'a19', slug: 'kegiatan-pramuka-imj', cap: 'Kegiatan Pramuka SDIT Insan Mandiri', date: '2026-01-29', cat: 'Ekstrakurikuler', desc: 'Latihan pramuka yang menumbuhkan kemandirian, disiplin, dan kerja sama murid.' },
  { id: 'a20', slug: 'pembiasaan-potong-kuku', cap: 'Pembiasaan Potong Kuku di Sekolah', date: '2026-01-28', cat: 'Kegiatan', desc: 'Pembiasaan kebersihan diri sebagai bagian dari pembentukan karakter bersih.' },
  { id: 'a21', slug: 'extracurricular-fair-2026', cap: 'Extracurricular Fair 2026', date: '2026-01-24', cat: 'Ekstrakurikuler', desc: 'Pameran ekstrakurikuler memperkenalkan beragam pilihan kegiatan untuk mengembangkan bakat murid.' },
  { id: 'a22', slug: 'kick-off-semester-2', cap: 'Kick-Off Semester 2', date: '2026-01-06', cat: 'Kegiatan', desc: 'Membuka semester baru dengan semangat dan motivasi belajar yang segar.' },
  { id: 'a23', slug: 'rapat-kerja-guru-2025', cap: 'Rapat Kerja Guru 2025', date: '2025-12-20', cat: 'Kegiatan', desc: 'Konsolidasi dan perencanaan program oleh dewan guru demi mutu pendidikan terbaik.' },
  { id: 'a24', slug: 'observasi-calon-murid-baru', cap: 'Observasi Calon Murid Baru', date: '2025-12-16', cat: 'Akademik', desc: 'Tahapan observasi yang ramah anak dalam proses penerimaan murid baru.' },
  { id: 'a25', slug: 'seminar-terapi-stem-cell', cap: 'Seminar Terapi Stem Cell', date: '2025-12-15', cat: 'Kegiatan', desc: 'Seminar edukatif bersama narasumber yang memperluas wawasan warga sekolah.' },
  { id: 'a26', slug: 'futsal-u-10-fivefeo-2025', cap: 'Futsal U-10 di FIVEFEO Challenge 2025', date: '2025-12-15', cat: 'Prestasi', desc: 'Tim futsal U-10 menunjukkan semangat sportivitas di ajang FIVEFEO Challenge 2025.' },
  { id: 'a27', slug: 'class-meeting-2025', cap: 'Class Meeting 2025', date: '2025-12-18', cat: 'Kegiatan', desc: 'Ajang kompetisi antar kelas yang seru untuk mempererat kebersamaan murid.' },
  { id: 'a28', slug: 'imj-fest-2025', cap: 'IMJ Fest 2025', date: '2025-12-12', cat: 'Kegiatan', desc: 'Festival sekolah yang menampilkan kreativitas, seni, dan kebersamaan seluruh warga sekolah.' },
  { id: 'a29', slug: 'hari-guru-nasional-2025', cap: 'Peringatan Hari Guru Nasional 2025', date: '2025-11-25', cat: 'Kegiatan', desc: 'Penghormatan dan apresiasi murid kepada para guru di Hari Guru Nasional.' },
  { id: 'a30', slug: 'super-camp-2025', cap: 'Super Camp 2025, Cisarua Bogor', date: '2025-11-12', cat: 'Kegiatan', desc: 'Perkemahan karakter yang menumbuhkan keteladanan, persahabatan, dan kecintaan pada alam.' },
  { id: 'a31', slug: 'belajar-keuangan-kemenkeu', cap: 'Belajar Keuangan Negara Bersama Kemenkeu RI', date: '2025-11-05', cat: 'Akademik', desc: 'Pengalaman belajar langsung tentang keuangan negara bersama Kementerian Keuangan RI.' },
  { id: 'a32', slug: 'field-trip-pelita-desa-2025', cap: 'Field Trip Pelita Desa, Bogor', date: '2025-10-28', cat: 'Kegiatan', desc: 'Belajar bertani, beternak, dan bekerja sama langsung di tengah alam terbuka.' },
  { id: 'a33', slug: 'orientasi-orang-tua-2025', cap: 'Orientasi Orang Tua 2025', date: '2025-07-12', cat: 'Kegiatan', desc: 'Membangun sinergi sekolah dan orang tua sejak awal tahun ajaran baru.' },
]

// Lengkapi setiap album dengan cover + seluruh foto dari manifes.
export const gallery = albums.map((a) => {
  const files = albumPhotos[a.id] || []
  const photos = files.map((f) => `/assets/img/galeri/${a.id}/${f}`)
  return { ...a, photos, img: photos[0] || '', count: photos.length }
})

export function getAlbum(slug) {
  return gallery.find((g) => g.slug === slug)
}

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
