<script setup>
import PageHero from '@/components/ui/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StatCounter from '@/components/ui/StatCounter.vue'
import { stats } from '@/data/content.js'
import { school } from '@/data/site.js'

const values = [
  { icon: 'fa-solid fa-handshake-angle', title: 'Jujur', text: 'Menjunjung kejujuran sebagai dasar kepercayaan dan integritas.' },
  { icon: 'fa-solid fa-hand-holding-heart', title: 'Peduli', text: 'Menumbuhkan empati dan kepekaan sosial terhadap sesama.' },
  { icon: 'fa-solid fa-broom', title: 'Bersih', text: 'Menjaga kebersihan diri, lingkungan, dan hati.' },
  { icon: 'fa-solid fa-clock', title: 'Disiplin', text: 'Membiasakan ketertiban, tepat waktu, dan tanggung jawab.' },
  { icon: 'fa-solid fa-person-walking', title: 'Mandiri', text: 'Melatih kemandirian dalam belajar dan kehidupan sehari-hari.' },
]

const milestones = [
  { year: '2004', text: 'Sekolah berdiri dengan angkatan pertama dan visi pendidikan Islam terpadu.' },
  { year: '2010', text: 'Pengembangan program tahfizh dan ekstrakurikuler yang lebih beragam.' },
  { year: '2016', text: 'Meraih akreditasi A serta memperluas fasilitas pembelajaran.' },
  { year: '2026', text: 'Melepas angkatan ke-19 dengan capaian kelulusan 100%.' },
]
</script>

<template>
  <PageHero
    title="Profil Sekolah"
    crumb="Profil"
    :subtitle="`${school.fullName} — ${school.tagline}.`"
  />

  <!-- Intro -->
  <section class="section">
    <div class="container about__grid">
      <div class="about__media" v-reveal>
        <img src="/assets/img/welcome.jpg" :alt="school.name" />
      </div>
      <div v-reveal="{ delay: 120 }">
        <SectionHeading eyebrow="Tentang Kami" :title="school.name" />
        <p>
          {{ school.fullName }} adalah Sekolah Islam Terpadu terakreditasi A di kawasan Pejaten
          Timur, Jakarta Selatan, yang bernaung di bawah Jaringan Sekolah Islam Terpadu (JSIT)
          Indonesia. Sejak {{ school.established }}, kami konsisten membersamai keluarga dalam
          mendidik anak menjadi pribadi yang mandiri, cerdas, dan berakhlak Qur’ani.
        </p>
        <p>
          Pendidikan di sekolah kami memadukan Kurikulum Nasional dengan pembinaan keislaman,
          tahsin-tahfizh Al-Qur’an, serta pembentukan karakter. Kami menyiapkan ruang belajar
          yang hangat dan ramah anak agar setiap murid tumbuh percaya diri dan mencintai ilmu.
        </p>
        <div class="badges">
          <span class="badge"><i class="fa-solid fa-award"></i> Akreditasi A</span>
          <span class="badge"><i class="fa-solid fa-calendar"></i> Sejak {{ school.established }}</span>
          <span class="badge"><i class="fa-solid fa-mosque"></i> JSIT Indonesia</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Visi Misi -->
  <section class="section section--soft">
    <div class="container vm__grid">
      <div class="vm card" v-reveal>
        <div class="vm__icon"><i class="fa-solid fa-eye"></i></div>
        <h3>Visi</h3>
        <p>
          Menjadi sekolah dasar Islam terpadu unggulan yang melahirkan generasi mandiri,
          berprestasi, berkarakter, dan berakhlak Qur’ani.
        </p>
      </div>
      <div class="vm card" v-reveal="{ delay: 120 }">
        <div class="vm__icon"><i class="fa-solid fa-bullseye"></i></div>
        <h3>Misi</h3>
        <ul>
          <li><i class="fa-solid fa-check"></i> Menyelenggarakan pembelajaran aktif, kreatif, dan menyenangkan.</li>
          <li><i class="fa-solid fa-check"></i> Membina hafalan Al-Qur’an dan kedisiplinan ibadah.</li>
          <li><i class="fa-solid fa-check"></i> Menanamkan lima karakter utama sekolah.</li>
          <li><i class="fa-solid fa-check"></i> Mengembangkan bakat dan potensi setiap murid.</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Nilai Karakter -->
  <section class="section">
    <div class="container">
      <SectionHeading
        center
        eyebrow="Lima Karakter Utama"
        title="Nilai yang Kami Tumbuhkan"
        lead="Fondasi kepribadian yang ditanamkan dalam keseharian murid di sekolah."
      />
      <div class="grid grid-5 values">
        <article v-for="(v, i) in values" :key="v.title" class="value card" v-reveal="{ delay: i * 70 }">
          <div class="value__icon"><i :class="v.icon"></i></div>
          <h3>{{ v.title }}</h3>
          <p>{{ v.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Stats -->
  <section class="section section--navy">
    <div class="container">
      <div class="grid grid-4 stats__grid">
        <StatCounter v-for="s in stats" :key="s.label" :value="s.value" :suffix="s.suffix">
          <p class="stats__label">{{ s.label }}</p>
        </StatCounter>
      </div>
    </div>
  </section>

  <!-- Timeline -->
  <section class="section section--cream">
    <div class="container">
      <SectionHeading center eyebrow="Perjalanan Kami" title="Jejak Langkah Sekolah" />
      <div class="timeline">
        <div v-for="(m, i) in milestones" :key="m.year" class="tl__item" v-reveal="{ delay: i * 80 }">
          <div class="tl__year">{{ m.year }}</div>
          <div class="tl__dot"></div>
          <p class="tl__text">{{ m.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 56px; align-items: center; }
.about__media img { border-radius: var(--radius-lg); box-shadow: var(--shadow-md); width: 100%; aspect-ratio: 4/3.4; object-fit: cover; }
.badges { display: flex; gap: 0.7rem; flex-wrap: wrap; margin-top: 1.4rem; }
.badge {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  background: var(--soft);
  border: 1px solid var(--line);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-pill);
  font-weight: 600;
  font-size: 0.88rem;
  color: var(--navy-800);
}
.badge i { color: var(--gold-600); }

.vm__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
.vm { padding: 38px 34px; }
.vm__icon {
  width: 58px; height: 58px; border-radius: 16px;
  display: grid; place-items: center; font-size: 1.4rem;
  background: var(--navy-700); color: var(--gold-400); margin-bottom: 18px;
}
.vm h3 { font-size: 1.5rem; }
.vm ul { display: grid; gap: 0.6rem; }
.vm li { display: flex; gap: 0.6rem; color: var(--slate); }
.vm li i { color: #20a36b; margin-top: 0.3rem; }

.grid-5 { grid-template-columns: repeat(5, 1fr); }
.value { padding: 28px 22px; text-align: center; }
.value__icon {
  width: 56px; height: 56px; margin: 0 auto 14px; border-radius: 50%;
  display: grid; place-items: center; font-size: 1.3rem;
  background: var(--gold-100); color: var(--gold-600);
}
.value h3 { font-size: 1.1rem; }
.value p { font-size: 0.86rem; margin: 0; }

.stats__grid { text-align: center; }
.stats__label { color: rgba(255, 255, 255, 0.82); font-weight: 600; margin: 0.5rem 0 0; }

.timeline { max-width: 760px; margin: 8px auto 0; position: relative; }
.timeline::before {
  content: ''; position: absolute; left: 90px; top: 6px; bottom: 6px; width: 2px; background: var(--line);
}
.tl__item { display: grid; grid-template-columns: 70px 24px 1fr; align-items: start; gap: 18px; padding: 14px 0; position: relative; }
.tl__year { font-family: var(--font-display); font-weight: 700; color: var(--navy-700); text-align: right; }
.tl__dot { width: 16px; height: 16px; border-radius: 50%; background: var(--gold-500); border: 3px solid #fff; box-shadow: 0 0 0 2px var(--gold-500); margin: 6px auto 0; }
.tl__text { margin: 0; color: var(--slate); }

@media (max-width: 880px) {
  .about__grid, .vm__grid { grid-template-columns: 1fr; gap: 34px; }
  .grid-5 { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 520px) {
  .grid-5 { grid-template-columns: 1fr; }
}
</style>
