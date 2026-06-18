<script setup>
import HeroSlider from '@/components/ui/HeroSlider.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StatCounter from '@/components/ui/StatCounter.vue'
import NewsCard from '@/components/ui/NewsCard.vue'
import { features, whyUs, stats, achievements, news, testimonials } from '@/data/content.js'
import { school } from '@/data/site.js'

const teacherPillars = [
  { title: 'Pendekatan Ramah Anak', img: '/assets/img/guru-ramah-anak.jpg', text: 'Mengajar dengan dedikasi tinggi dan menghargai keunikan setiap murid.' },
  { title: 'Kolaborasi Tim Profesional', img: '/assets/img/guru-kolaborasi.jpg', text: 'Komunikasi terbuka serta pelatihan rutin untuk mutu pengajaran terbaik.' },
  { title: 'Pembentukan Karakter Islami', img: '/assets/img/guru-karakter.jpg', text: 'Menjadi teladan ibadah, kedisiplinan, dan karakter Islami bagi murid.' },
]
const topNews = news.slice(0, 3)
</script>

<template>
  <HeroSlider />

  <!-- FEATURES -->
  <section class="section features">
    <div class="container">
      <div class="grid grid-4">
        <article
          v-for="(f, i) in features"
          :key="f.title"
          class="feature card"
          v-reveal="{ delay: i * 90 }"
        >
          <span class="feature__no">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="feature__icon"><i :class="f.icon"></i></div>
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
          <span class="feature__bar"></span>
        </article>
      </div>
    </div>
  </section>

  <!-- ABOUT / WELCOME -->
  <section class="section about">
    <div class="container about__grid">
      <div class="about__media" v-reveal v-lightbox>
        <img src="/assets/img/welcome.jpg" :alt="school.name" />
        <div class="about__exp">
          <strong>20+</strong>
          <span>Tahun mendidik generasi</span>
        </div>
      </div>
      <div class="about__text" v-reveal="{ delay: 120 }">
        <SectionHeading
          eyebrow="Selamat Datang"
          :title="school.name"
          :lead="school.tagline"
        />
        <p>
          {{ school.fullName }} hadir sebagai rumah belajar yang memadukan kekuatan akademik
          dengan pembinaan akhlak dan Al-Qur’an. Kami percaya setiap anak istimewa, sehingga
          pendidikan diarahkan untuk menumbuhkan potensi, karakter, dan kemandiriannya.
        </p>
        <ul class="about__list">
          <li><i class="fa-solid fa-circle-check"></i> Kurikulum Nasional terpadu dengan nilai keislaman</li>
          <li><i class="fa-solid fa-circle-check"></i> Program tahsin & tahfizh Al-Qur’an terbimbing</li>
          <li><i class="fa-solid fa-circle-check"></i> Lingkungan ramah anak & anti-perundungan</li>
          <li><i class="fa-solid fa-circle-check"></i> Pembelajaran aktif, kreatif, dan menyenangkan</li>
        </ul>
        <div class="about__cta">
          <RouterLink to="/profil" class="btn btn--navy">Profil Lengkap <i class="fa-solid fa-arrow-right"></i></RouterLink>
          <RouterLink to="/spmb" class="btn btn--outline">Info SPMB</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY US -->
  <section class="section section--soft">
    <div class="container">
      <SectionHeading
        center
        eyebrow="Mengapa Memilih Kami"
        title="Pendidikan Utuh untuk Tumbuh Kembang Anak"
        lead="Enam alasan mengapa para orang tua mempercayakan pendidikan dasar buah hatinya kepada kami."
      />
      <div class="grid grid-3">
        <article v-for="(w, i) in whyUs" :key="w.title" class="why card" v-reveal="{ delay: (i % 3) * 90 }">
          <div class="why__icon"><i :class="w.icon"></i></div>
          <div>
            <h3>{{ w.title }}</h3>
            <p>{{ w.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="section section--navy stats">
    <div class="container">
      <div class="stats__head" v-reveal>
        <span class="eyebrow">20 Tahun Lebih Berpengalaman</span>
        <h2>Dipercaya Membersamai Ribuan Keluarga</h2>
      </div>
      <div class="grid grid-4 stats__grid">
        <StatCounter v-for="s in stats" :key="s.label" :value="s.value" :suffix="s.suffix">
          <p class="stats__label">{{ s.label }}</p>
        </StatCounter>
      </div>
    </div>
  </section>

  <!-- TEACHERS -->
  <section class="section teachers">
    <div class="container">
      <div class="sec-head">
        <SectionHeading
          eyebrow="Tim Guru Berpengalaman"
          title="Pendidik yang Mengajar dengan Hati"
          lead="Guru profesional dan berdedikasi yang menggabungkan ilmu, empati, dan kreativitas."
        />
        <RouterLink to="/tenaga-pendidik" class="btn btn--outline sec-head__cta">Selengkapnya</RouterLink>
      </div>
      <div class="grid grid-3">
        <article v-for="(t, i) in teacherPillars" :key="t.title" class="teacher card" v-reveal="{ delay: i * 80 }">
          <div class="teacher__photo" v-lightbox><img :src="t.img" :alt="t.title" loading="lazy" /></div>
          <div class="teacher__body">
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- ACHIEVEMENTS -->
  <section class="section section--cream">
    <div class="container">
      <div class="sec-head">
        <SectionHeading
          eyebrow="Prestasi Siswa"
          title="Berbagai Pencapaian yang Membanggakan"
          lead="Capaian membanggakan yang diraih siswa-siswi kami di bidang akademik dan non-akademik."
        />
        <RouterLink to="/prestasi" class="btn btn--outline sec-head__cta">Semua Prestasi</RouterLink>
      </div>
      <div class="grid grid-3">
        <article v-for="(a, i) in achievements.slice(0, 6)" :key="a.title" class="ach card" v-reveal="{ delay: (i % 3) * 80 }">
          <img :src="a.img" :alt="a.title" loading="lazy" v-lightbox />
          <div class="ach__body">
            <span class="tag">{{ a.tag }}</span>
            <h3>{{ a.title }}</h3>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="section testi">
    <div class="container">
      <SectionHeading
        center
        eyebrow="Testimonial"
        title="Apa Kata Orang Tua"
        lead="Kepercayaan keluarga adalah amanah yang kami jaga setiap hari."
      />
      <div class="grid grid-3">
        <figure v-for="(t, i) in testimonials" :key="t.name" class="testi__card card" v-reveal="{ delay: i * 90 }">
          <i class="fa-solid fa-quote-left testi__quote"></i>
          <blockquote>{{ t.text }}</blockquote>
          <figcaption>
            <img :src="t.img" :alt="t.name" />
            <div>
              <strong>{{ t.name }}</strong>
              <span>{{ t.role }}</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- NEWS -->
  <section class="section section--soft">
    <div class="container">
      <div class="sec-head">
        <SectionHeading
          eyebrow="Artikel Terbaru"
          title="Kabar & Kegiatan Sekolah"
          lead="Ikuti cerita, kegiatan, dan informasi terkini dari sekolah kami."
        />
        <RouterLink to="/artikel" class="btn btn--outline sec-head__cta">Semua Artikel</RouterLink>
      </div>
      <div class="grid grid-3">
        <NewsCard v-for="(n, i) in topNews" :key="n.slug" :item="n" v-reveal="{ delay: i * 90 }" />
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta">
    <div class="container cta__inner" v-reveal>
      <div>
        <span class="eyebrow">SPMB 2026/2027</span>
        <h2>Bergabunglah Bersama Keluarga Besar Insan Mandiri</h2>
        <p>Penerimaan Murid Baru telah dibuka. Kuota terbatas — daftarkan buah hati Anda sekarang.</p>
      </div>
      <div class="cta__actions">
        <RouterLink to="/spmb" class="btn btn--primary">Daftar SPMB <i class="fa-solid fa-arrow-right"></i></RouterLink>
        <RouterLink to="/kontak" class="btn btn--ghost">Hubungi Kami</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Features (overlap hero) */
.features { padding-top: 64px; }
.feature {
  position: relative;
  padding: 38px 28px 34px;
  overflow: hidden;
  isolation: isolate;
}
/* ornamen geometris sudut (motif islami sederhana) */
.feature::before {
  content: '';
  position: absolute;
  top: -42px;
  right: -42px;
  width: 110px;
  height: 110px;
  border-radius: 22px;
  transform: rotate(45deg);
  background: linear-gradient(160deg, var(--gold-100), transparent);
  transition: background 0.3s ease;
  z-index: -1;
}
.feature:hover::before { background: linear-gradient(160deg, rgba(244, 169, 31, 0.28), transparent); }
.feature__no {
  position: absolute;
  top: 22px;
  right: 24px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--gold-500);
  opacity: 0.85;
}
.feature__icon {
  width: 66px;
  height: 66px;
  margin-bottom: 20px;
  display: grid;
  place-items: center;
  border-radius: 20px 20px 20px 6px;
  font-size: 1.65rem;
  color: var(--navy-700);
  background: linear-gradient(160deg, #fff, var(--gold-100));
  border: 1px solid var(--line);
  box-shadow: inset 0 0 0 4px rgba(255, 255, 255, 0.6);
  transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;
}
.feature:hover .feature__icon {
  background: var(--navy-700);
  color: var(--gold-400);
  transform: rotate(-6deg) scale(1.05);
}
.feature h3 { font-size: 1.18rem; }
.feature p { font-size: 0.92rem; margin: 0; }
.feature__bar {
  display: block;
  width: 38px;
  height: 4px;
  border-radius: 4px;
  margin-top: 20px;
  background: var(--gold-500);
  transition: width 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.feature:hover .feature__bar { width: 72px; }

/* About */
.about__grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 56px; align-items: center; }
.about__media { position: relative; }
.about__media img { border-radius: var(--radius-lg); box-shadow: var(--shadow-md); aspect-ratio: 4/3.4; object-fit: cover; width: 100%; }
.about__exp {
  position: absolute;
  right: -10px;
  bottom: -18px;
  background: var(--navy-700);
  color: #fff;
  border-radius: 18px;
  padding: 18px 22px;
  box-shadow: var(--shadow-lg);
  text-align: center;
}
.about__exp strong { display: block; font-family: var(--font-display); font-size: 2.1rem; color: var(--gold-400); line-height: 1; }
.about__exp span { font-size: 0.8rem; opacity: 0.85; }
.about__list { margin: 0 0 1.8rem; display: grid; gap: 0.7rem; }
.about__list li { display: flex; gap: 0.6rem; align-items: flex-start; color: var(--slate); font-weight: 500; }
.about__list i { color: #20a36b; margin-top: 0.25rem; }
.about__cta { display: flex; gap: 0.8rem; flex-wrap: wrap; }

/* Why us */
.why {
  position: relative;
  display: flex;
  gap: 1.1rem;
  padding: 28px 28px 28px 30px;
  align-items: flex-start;
  overflow: hidden;
}
/* garis aksen kiri yang tumbuh saat hover */
.why::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 0;
  border-radius: 0 4px 4px 0;
  background: linear-gradient(var(--gold-500), var(--gold-400));
  transition: height 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.why:hover::before { height: 64%; }
.why__icon {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 16px 16px 16px 5px;
  font-size: 1.3rem;
  color: var(--navy-700);
  background:
    radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.9), transparent 60%),
    linear-gradient(160deg, var(--gold-100), #fdeac1);
  transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease;
}
.why:hover .why__icon { background: var(--navy-700); color: var(--gold-400); transform: translateY(-3px); }
.why h3 { font-size: 1.12rem; margin-bottom: 0.35rem; }
.why p { font-size: 0.92rem; margin: 0; }

/* Stats */
.stats__head { text-align: center; margin-bottom: 48px; }
.stats__head .eyebrow { justify-content: center; }
.stats__head h2 { font-size: clamp(1.7rem, 3.4vw, 2.5rem); }
.stats__grid { text-align: center; }
.stats__label { color: rgba(255, 255, 255, 0.82); font-weight: 600; margin: 0.5rem 0 0; }

/* Section head with CTA */
.sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 1rem; flex-wrap: wrap; }
.sec-head :deep(.heading) { margin-bottom: 44px; }
.sec-head__cta { margin-bottom: 44px; }

/* Teachers */
.teacher { overflow: hidden; }
.teacher__photo { aspect-ratio: 1/1; overflow: hidden; }
.teacher__photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.teacher:hover .teacher__photo img { transform: scale(1.06); }
.teacher__body { padding: 18px 20px 22px; }
.teacher__body h3 { font-size: 1.05rem; margin: 0.5rem 0 0.2rem; }
.teacher__body p { margin: 0; font-size: 0.88rem; color: var(--muted); }

/* Achievements */
.ach { overflow: hidden; }
.ach img { aspect-ratio: 16/10; object-fit: cover; width: 100%; transition: transform 0.5s ease; }
.ach:hover img { transform: scale(1.05); }
.ach__body { padding: 18px 20px 22px; }
.ach__body h3 { font-size: 1.08rem; margin: 0.6rem 0 0; }

/* Testimonials */
.testi__card { padding: 32px 28px; position: relative; }
.testi__quote { font-size: 1.8rem; color: var(--gold-400); opacity: 0.5; margin-bottom: 0.6rem; }
.testi__card blockquote { margin: 0 0 1.4rem; font-size: 1rem; color: var(--slate); line-height: 1.7; }
.testi__card figcaption { display: flex; align-items: center; gap: 0.8rem; }
.testi__card figcaption img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.testi__card figcaption strong { display: block; color: var(--navy-800); }
.testi__card figcaption span { font-size: 0.84rem; color: var(--muted); }

/* CTA */
.cta {
  background:
    linear-gradient(120deg, rgba(19, 26, 74, 0.92), rgba(19, 26, 74, 0.78)),
    url('/assets/img/parallax.jpg') center / cover fixed;
  color: #fff;
}
.cta__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 72px 22px;
  flex-wrap: wrap;
}
.cta h2 { color: #fff; font-size: clamp(1.6rem, 3.2vw, 2.4rem); max-width: 18ch; }
.cta p { color: rgba(255, 255, 255, 0.85); margin: 0; }
.cta .eyebrow { color: var(--gold-400); }
.cta__actions { display: flex; gap: 0.8rem; flex-wrap: wrap; }

@media (max-width: 880px) {
  .about__grid { grid-template-columns: 1fr; gap: 60px; }
  .sec-head { flex-direction: column; align-items: flex-start; }
  .sec-head :deep(.heading), .sec-head__cta { margin-bottom: 20px; }
  .sec-head__cta { margin-bottom: 40px; }
}
@media (max-width: 700px) {
  .cta { background-attachment: scroll; }
}
</style>
