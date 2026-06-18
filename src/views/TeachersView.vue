<script setup>
import PageHero from '@/components/ui/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { school } from '@/data/site.js'

// Hierarki struktur organisasi sesuai bagan resmi T.A. 2025/2026 (bidang + keanggotaan).
const direktur = { role: 'Direktur', name: 'Dr. Hj. Heni Lestari, S.Pd., M.Si.', icon: 'fa-solid fa-user-tie' }
const kepsek = { role: 'Kepala Sekolah', name: 'Siti Humairoh, S.Pd., M.Si.', icon: 'fa-solid fa-user-gear' }
const komite = { role: 'Komite Sekolah', note: 'Berhubungan dengan Kepala Sekolah', icon: 'fa-solid fa-people-group' }

// Unit-unit di bawah Kepala Sekolah
const units = [
  { role: 'TU Keuangan', name: 'Achmad Arif, S.Pd.', icon: 'fa-solid fa-wallet' },
  { role: 'TU Administrasi', name: 'Aida Nabila, S.Tr.Ak.', icon: 'fa-solid fa-folder-open' },
  { role: 'Wakabid. Keagamaan', name: 'Harry Doni Nasution, M.Pd.', icon: 'fa-solid fa-mosque' },
  { role: 'Wakabid. Kurikulum', name: 'Qonita, S.Pd.', icon: 'fa-solid fa-book-open' },
  { role: 'Wakabid. Pembinaan Murid', name: 'Ade Irma Megawati, S.Pd.', icon: 'fa-solid fa-children' },
  { role: 'Wakabid. Sarana & Prasarana', name: 'Daryanto, M.Pd.', icon: 'fa-solid fa-screwdriver-wrench' },
]

const pillars = [
  {
    title: 'Pendekatan Ramah Anak',
    img: '/assets/img/guru-ramah-anak.jpg',
    text: 'Setiap guru mengajar dengan dedikasi tinggi, mengedepankan pendekatan ramah anak dan menghargai keunikan tiap murid. Filosofi “setiap anak adalah juara” diterapkan dalam pengajaran, evaluasi, dan interaksi harian agar murid tumbuh percaya diri dan bertanggung jawab.',
  },
  {
    title: 'Kolaborasi Tim Profesional',
    img: '/assets/img/guru-kolaborasi.jpg',
    text: 'Hubungan antar guru dan staf dibangun melalui komunikasi yang terbuka dan kolaboratif. Evaluasi rutin, pelatihan internal, serta pengembangan kompetensi dilakukan agar mutu pengajaran selalu relevan dengan kebutuhan pendidikan masa kini.',
  },
  {
    title: 'Pembentukan Karakter Islami',
    img: '/assets/img/guru-karakter.jpg',
    text: 'Guru menjadi teladan dalam pembiasaan ibadah, kedisiplinan shalat, dan pembentukan karakter Islami. Seluruh staf turut menjaga kenyamanan, keamanan, dan kerapian lingkungan belajar agar murid belajar dengan tenang dan menyenangkan.',
  },
]
</script>

<template>
  <PageHero
    title="Tenaga Pendidik"
    crumb="Tenaga Pendidik"
    subtitle="Pendidik profesional dengan komitmen tinggi dalam membimbing generasi yang berakhlak dan berprestasi."
  />

  <!-- Intro -->
  <section class="section">
    <div class="container intro">
      <SectionHeading
        center
        eyebrow="Tenaga Pendidik Profesional"
        title="Guru dan Staf SDIT Insan Mandiri Jakarta"
      />
      <p class="intro__text">
        Guru dan staf di {{ school.name }} merupakan tenaga pendidik profesional dengan komitmen
        tinggi dalam membimbing murid menjadi generasi yang berakhlak, cerdas, dan berprestasi.
        Mayoritas pengajar memiliki latar belakang pendidikan tinggi — mulai dari S1, S2, hingga
        S3 — serta berpengalaman dalam pembelajaran berbasis karakter dan nilai-nilai Islam.
      </p>

      <div class="qualif">
        <div class="qualif__item"><strong>S1 – S3</strong><span>Jenjang pendidikan pengajar</span></div>
        <div class="qualif__item"><strong>Bersertifikat</strong><span>Kompetensi pendidik</span></div>
        <div class="qualif__item"><strong>Ramah Anak</strong><span>Pendekatan pengajaran</span></div>
        <div class="qualif__item"><strong>Berbasis Karakter</strong><span>Nilai keislaman</span></div>
      </div>
    </div>
  </section>

  <!-- Struktur Organisasi -->
  <section class="section section--soft">
    <div class="container">
      <SectionHeading
        center
        eyebrow="Struktur Organisasi"
        title="Struktur Organisasi Tahun Ajaran 2025/2026"
        lead="Tata kelola sekolah yang jelas memastikan setiap peran berjalan selaras demi pelayanan terbaik bagi murid."
      />

      <figure class="org__chart card" v-reveal v-lightbox>
        <img src="/assets/img/struktur-organisasi.png" alt="Struktur Organisasi SDIT Insan Mandiri Jakarta T.A. 2025/2026" />
        <figcaption><i class="fa-solid fa-magnifying-glass-plus"></i> Klik untuk memperbesar bagan</figcaption>
      </figure>

      <div class="tree" v-reveal="{ delay: 120 }">
        <!-- Level 1: Direktur -->
        <div class="tree__level">
          <div class="node node--top">
            <span class="node__ico"><i :class="direktur.icon"></i></span>
            <div><span class="node__role">{{ direktur.role }}</span><strong class="node__name">{{ direktur.name }}</strong></div>
          </div>
        </div>
        <span class="tree__bar"></span>

        <!-- Level 2: Kepala Sekolah + Komite -->
        <div class="tree__level tree__level--duo">
          <div class="node node--top">
            <span class="node__ico"><i :class="kepsek.icon"></i></span>
            <div><span class="node__role">{{ kepsek.role }}</span><strong class="node__name">{{ kepsek.name }}</strong></div>
          </div>
          <div class="node node--side">
            <span class="node__ico node__ico--ghost"><i :class="komite.icon"></i></span>
            <div><span class="node__role">{{ komite.role }}</span><small class="node__note">{{ komite.note }}</small></div>
          </div>
        </div>
        <span class="tree__bar"></span>

        <!-- Level 3: Unit-unit di bawah Kepala Sekolah -->
        <p class="tree__caption">Unit-unit di bawah Kepala Sekolah</p>
        <div class="tree__units">
          <div v-for="u in units" :key="u.role" class="node node--unit">
            <span class="node__ico"><i :class="u.icon"></i></span>
            <div><span class="node__role">{{ u.role }}</span><strong class="node__name">{{ u.name }}</strong></div>
          </div>
        </div>
        <span class="tree__bar"></span>

        <!-- Level 4 & 5 -->
        <div class="tree__level">
          <div class="node node--wide">
            <span class="node__ico"><i class="fa-solid fa-chalkboard-user"></i></span>
            <div><span class="node__role">Dewan Guru & Karyawan Sekolah</span><small class="node__note">Bertanggung jawab kepada unit-unit di atasnya, sesuai bidang masing-masing.</small></div>
          </div>
        </div>
        <span class="tree__bar"></span>
        <div class="tree__level">
          <div class="node node--wide node--served">
            <span class="node__ico node__ico--gold"><i class="fa-solid fa-graduation-cap"></i></span>
            <div><span class="node__role">Murid-Murid</span><small class="node__note">Level terendah dalam struktur organisasi sebagai pihak yang dilayani.</small></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Tiga Pilar -->
  <section class="section">
    <div class="container">
      <SectionHeading
        center
        eyebrow="Profesionalitas Guru & Staf"
        title="Sinergi yang Menjaga Mutu Pendidikan"
      />
      <div class="pillars">
        <article
          v-for="(p, i) in pillars"
          :key="p.title"
          class="pillar card"
          :class="{ 'pillar--rev': i % 2 === 1 }"
          v-reveal="{ delay: (i % 2) * 100 }"
        >
          <div class="pillar__media" v-lightbox><img :src="p.img" :alt="p.title" loading="lazy" /></div>
          <div class="pillar__body">
            <span class="tag">0{{ i + 1 }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </div>
        </article>
      </div>

      <p class="closing">
        Dengan sinergi antara profesionalitas, nilai-nilai keislaman, dan pendekatan humanis,
        {{ school.name }} memastikan proses pendidikan berlangsung dengan mutu terbaik.
      </p>
    </div>
  </section>
</template>

<style scoped>
.intro { max-width: 1000px; }
.intro__text { text-align: center; max-width: 760px; margin: 0 auto 2.4rem; font-size: 1.05rem; }
.qualif { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.qualif__item {
  text-align: center;
  padding: 22px 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--soft);
}
.qualif__item strong { display: block; font-family: var(--font-display); font-size: 1.25rem; color: var(--navy-700); }
.qualif__item span { font-size: 0.84rem; color: var(--muted); }

/* Struktur — bagan gambar */
.org__chart { position: relative; padding: 8px; overflow: hidden; max-width: 760px; margin: 0 auto 36px; }
.org__chart img { width: 100%; border-radius: 14px; display: block; }
.org__chart figcaption {
  position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 0.5rem;
  background: rgba(19, 26, 74, 0.86); color: #fff;
  font-size: 0.82rem; font-weight: 600;
  padding: 0.4rem 0.9rem; border-radius: var(--radius-pill);
  opacity: 0; transition: opacity 0.25s ease;
  pointer-events: none;
}
.org__chart:hover figcaption { opacity: 1; }

/* Struktur — hierarki teks (bidang + keanggotaan) */
.tree { max-width: 880px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
.tree__level { display: flex; justify-content: center; gap: 16px; width: 100%; }
.tree__level--duo { align-items: stretch; }
.tree__bar { width: 2px; height: 26px; background: linear-gradient(var(--gold-500), var(--line)); }
.tree__caption {
  margin: 0 0 14px; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--gold-600);
}
.tree__units { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; width: 100%; }

.node {
  display: flex; gap: 0.8rem; align-items: center;
  background: #fff; border: 1px solid var(--line); border-radius: 14px;
  padding: 0.85rem 1.1rem;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.node:hover { transform: translateY(-3px); border-color: rgba(244, 169, 31, 0.6); box-shadow: var(--shadow-sm); }
.node--top { background: linear-gradient(160deg, var(--navy-700), var(--navy-800)); border-color: transparent; min-width: 320px; }
.node--top .node__role { color: var(--gold-400); }
.node--top .node__name { color: #fff; }
.node--side { background: var(--soft); }
.node--unit { align-items: flex-start; }
.node--wide { width: 100%; max-width: 560px; }
.node--served { background: var(--gold-100); border-color: var(--gold-500); }

.node__ico {
  flex-shrink: 0; width: 42px; height: 42px; border-radius: 11px;
  display: grid; place-items: center; font-size: 1rem;
  background: var(--navy-700); color: var(--gold-400);
}
.node--top .node__ico { background: rgba(255, 255, 255, 0.14); color: var(--gold-400); }
.node__ico--ghost { background: var(--line); color: var(--navy-700); }
.node__ico--gold { background: var(--gold-500); color: var(--navy-900); }
.node__role { display: block; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; color: var(--gold-600); }
.node__name { display: block; font-family: var(--font-body); font-weight: 700; font-size: 0.95rem; color: var(--navy-800); line-height: 1.3; }
.node__note { display: block; color: var(--slate); font-size: 0.84rem; margin-top: 0.1rem; }

/* Pilar */
.pillars { display: grid; gap: 26px; }
.pillar { display: grid; grid-template-columns: 1fr 1.2fr; overflow: hidden; }
.pillar--rev .pillar__media { order: 2; }
.pillar__media { min-height: 260px; }
.pillar__media img { width: 100%; height: 100%; object-fit: cover; }
.pillar__body { padding: 36px; display: flex; flex-direction: column; justify-content: center; }
.pillar__body h3 { font-size: 1.5rem; margin: 0.6rem 0 0.6rem; }
.pillar__body p { margin: 0; }

.closing {
  max-width: 720px;
  margin: 40px auto 0;
  text-align: center;
  font-size: 1.08rem;
  font-style: italic;
  color: var(--navy-800);
}

@media (max-width: 900px) {
  .qualif { grid-template-columns: repeat(2, 1fr); }
  .tree__units { grid-template-columns: 1fr 1fr; }
  .pillar, .pillar--rev .pillar__media { grid-template-columns: 1fr; order: 0; }
  .pillar__media { min-height: 220px; }
}
@media (max-width: 560px) {
  .tree__level--duo { flex-direction: column; align-items: center; }
  .tree__units { grid-template-columns: 1fr; }
  .node--top { min-width: 0; width: 100%; }
}
</style>
