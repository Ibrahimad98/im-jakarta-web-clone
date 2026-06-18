<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NewsCard from '@/components/ui/NewsCard.vue'
import { news } from '@/data/content.js'
import { school, social } from '@/data/site.js'

const route = useRoute()
const item = computed(() => news.find((n) => n.slug === route.params.slug))
const related = computed(() => news.filter((n) => n.slug !== route.params.slug).slice(0, 3))

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <template v-if="item">
    <section class="article-hero" :style="{ backgroundImage: `url(${item.img})` }">
      <div class="article-hero__overlay"></div>
      <div class="container article-hero__content">
        <p class="crumbs">
          <RouterLink to="/">Beranda</RouterLink> <i class="fa-solid fa-angle-right"></i>
          <RouterLink to="/artikel">Artikel</RouterLink>
        </p>
        <span class="tag">{{ item.category }}</span>
        <h1>{{ item.title }}</h1>
        <div class="article-hero__meta">
          <span><i class="fa-regular fa-calendar"></i> {{ fmt(item.date) }}</span>
          <span><i class="fa-solid fa-user-pen"></i> Humas Sekolah</span>
        </div>
      </div>
    </section>

    <section class="section article">
      <div class="container article__grid">
        <article class="article__body">
          <p class="article__lead">{{ item.excerpt }}</p>
          <p>
            Kegiatan ini menjadi bagian dari upaya {{ school.name }} dalam menumbuhkan semangat
            belajar, kemandirian, dan kebersamaan di kalangan murid. Antusiasme terlihat dari
            keterlibatan aktif seluruh peserta sejak awal hingga akhir rangkaian acara.
          </p>
          <h2>Menumbuhkan Karakter Lewat Pengalaman</h2>
          <p>
            Sejalan dengan visi sekolah, setiap kegiatan dirancang agar bermakna dan menyenangkan.
            Murid tidak hanya menerima materi, tetapi juga belajar bekerja sama, menghargai proses,
            dan berani tampil percaya diri.
          </p>
          <blockquote>
            “Kami ingin setiap anak merasakan bahwa belajar itu menyenangkan dan setiap usaha mereka
            dihargai,” ujar perwakilan sekolah.
          </blockquote>
          <p>
            Pihak sekolah berharap kegiatan serupa dapat terus dikembangkan sebagai sarana
            pembinaan karakter sekaligus mempererat hubungan antara sekolah, murid, dan orang tua.
          </p>

          <div class="article__share">
            <span>Bagikan:</span>
            <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label"><i :class="s.icon"></i></a>
          </div>
        </article>

        <aside class="article__aside">
          <div class="aside-card card">
            <h3>Artikel Terbaru</h3>
            <RouterLink v-for="r in related" :key="r.slug" :to="`/artikel/${r.slug}`" class="aside-item">
              <img :src="r.img" :alt="r.title" loading="lazy" />
              <div>
                <strong>{{ r.title }}</strong>
                <span>{{ fmt(r.date) }}</span>
              </div>
            </RouterLink>
          </div>
          <div class="aside-cta card">
            <i class="fa-solid fa-graduation-cap"></i>
            <h3>Tertarik Bergabung?</h3>
            <p>Penerimaan Murid Baru telah dibuka. Kuota terbatas.</p>
            <RouterLink to="/spmb" class="btn btn--primary">Daftar SPMB</RouterLink>
          </div>
        </aside>
      </div>

      <div class="container">
        <h2 class="related-title">Artikel Lainnya</h2>
        <div class="grid grid-3">
          <NewsCard v-for="r in related" :key="r.slug" :item="r" />
        </div>
      </div>
    </section>
  </template>

  <section v-else class="section">
    <div class="container text-center">
      <h2>Artikel tidak ditemukan</h2>
      <RouterLink to="/artikel" class="btn btn--navy">Kembali ke Artikel</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.article-hero {
  position: relative;
  padding: calc(var(--nav-h) + 80px) 0 60px;
  background-size: cover;
  background-position: center;
}
.article-hero__overlay { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(19, 26, 74, 0.94), rgba(19, 26, 74, 0.6)); }
.article-hero__content { position: relative; color: #fff; max-width: 800px; }
.article-hero__content h1 { color: #fff; font-size: clamp(1.8rem, 4vw, 2.8rem); margin: 0.8rem 0; }
.crumbs { display: flex; gap: 0.5rem; align-items: center; color: rgba(255, 255, 255, 0.75); font-size: 0.9rem; margin-bottom: 0.8rem; }
.crumbs a:hover { color: var(--gold-400); }
.article-hero__meta { display: flex; gap: 1.4rem; color: rgba(255, 255, 255, 0.85); font-size: 0.9rem; }
.article-hero__meta i { color: var(--gold-400); margin-right: 0.35rem; }

.article__grid { display: grid; grid-template-columns: 1fr 340px; gap: 48px; margin-bottom: 64px; }
.article__lead { font-size: 1.18rem; color: var(--navy-800); font-weight: 500; }
.article__body h2 { font-size: 1.5rem; margin: 1.8rem 0 0.8rem; }
.article__body blockquote {
  margin: 1.6rem 0;
  padding: 1rem 1.4rem;
  border-left: 4px solid var(--gold-500);
  background: var(--soft);
  border-radius: 0 12px 12px 0;
  font-style: italic;
  color: var(--navy-800);
}
.article__share { display: flex; align-items: center; gap: 0.7rem; margin-top: 2rem; padding-top: 1.4rem; border-top: 1px solid var(--line); }
.article__share span { font-weight: 700; color: var(--navy-800); }
.article__share a { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: var(--soft); color: var(--navy-700); transition: all 0.2s ease; }
.article__share a:hover { background: var(--navy-700); color: #fff; }

.aside-card { padding: 24px; margin-bottom: 24px; }
.aside-card h3 { font-size: 1.15rem; margin-bottom: 1rem; }
.aside-item { display: flex; gap: 0.8rem; padding: 0.6rem 0; border-bottom: 1px solid var(--line); }
.aside-item:last-child { border-bottom: 0; }
.aside-item img { width: 70px; height: 56px; border-radius: 10px; object-fit: cover; }
.aside-item strong { display: block; font-size: 0.9rem; color: var(--navy-800); line-height: 1.35; }
.aside-item span { font-size: 0.78rem; color: var(--muted); }
.aside-item:hover strong { color: var(--gold-600); }

.aside-cta { padding: 28px; text-align: center; background: linear-gradient(160deg, var(--navy-700), var(--navy-900)); color: #fff; }
.aside-cta i { font-size: 2rem; color: var(--gold-400); margin-bottom: 0.6rem; }
.aside-cta h3 { color: #fff; }
.aside-cta p { color: rgba(255, 255, 255, 0.8); font-size: 0.92rem; }

.related-title { font-size: 1.6rem; margin-bottom: 28px; }

@media (max-width: 900px) { .article__grid { grid-template-columns: 1fr; } }
</style>
