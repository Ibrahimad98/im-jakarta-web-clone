<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getAlbum, gallery } from '@/data/content.js'

const route = useRoute()
const album = computed(() => getAlbum(route.params.slug))
const more = computed(() => gallery.filter((g) => g.slug !== route.params.slug).slice(0, 3))

const idx = ref(null)
const open = (i) => (idx.value = i)
const close = () => (idx.value = null)
const prev = () => (idx.value = (idx.value - 1 + album.value.photos.length) % album.value.photos.length)
const next = () => (idx.value = (idx.value + 1) % album.value.photos.length)

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <template v-if="album">
    <section class="album-hero" :style="{ backgroundImage: `url(${album.img})` }">
      <div class="album-hero__overlay"></div>
      <div class="container album-hero__content">
        <p class="crumbs">
          <RouterLink to="/">Beranda</RouterLink> <i class="fa-solid fa-angle-right"></i>
          <RouterLink to="/galeri">Galeri</RouterLink>
        </p>
        <span class="tag">{{ album.cat }}</span>
        <h1>{{ album.cap }}</h1>
        <div class="album-hero__meta">
          <span><i class="fa-regular fa-calendar"></i> {{ fmt(album.date) }}</span>
          <span><i class="fa-regular fa-images"></i> {{ album.photos.length }} foto</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="album-desc">{{ album.desc }}</p>

        <div class="pgrid">
          <figure
            v-for="(p, i) in album.photos"
            :key="p"
            class="pitem"
            :class="{ wide: i % 5 === 0 }"
            @click="open(i)"
            v-reveal="{ delay: (i % 4) * 50 }"
          >
            <img :src="p" :alt="`${album.cap} — foto ${i + 1}`" loading="lazy" />
            <span class="pitem__zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
          </figure>
        </div>

        <div class="album-back">
          <RouterLink to="/galeri" class="btn btn--outline"><i class="fa-solid fa-arrow-left"></i> Kembali ke Galeri</RouterLink>
        </div>
      </div>
    </section>

    <!-- Album lain -->
    <section class="section section--soft">
      <div class="container">
        <h2 class="more-title">Album Lainnya</h2>
        <div class="grid grid-3">
          <RouterLink v-for="g in more" :key="g.slug" :to="`/galeri/${g.slug}`" class="mcard card">
            <div class="mcard__media"><img :src="g.img" :alt="g.cap" loading="lazy" /><span class="mcard__cat">{{ g.cat }}</span></div>
            <div class="mcard__body">
              <time>{{ fmt(g.date) }}</time>
              <h3>{{ g.cap }}</h3>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Transition name="fade">
      <div v-if="idx !== null" class="lightbox" @click.self="close">
        <button class="lb__close" @click="close" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
        <button class="lb__nav lb__prev" @click="prev" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
        <figure class="lb__figure">
          <img :src="album.photos[idx]" :alt="album.cap" />
          <figcaption>{{ album.cap }} · Foto {{ idx + 1 }} dari {{ album.photos.length }}</figcaption>
        </figure>
        <button class="lb__nav lb__next" @click="next" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>
      </div>
    </Transition>
  </template>

  <section v-else class="section">
    <div class="container text-center">
      <h2>Album tidak ditemukan</h2>
      <RouterLink to="/galeri" class="btn btn--navy">Kembali ke Galeri</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.album-hero {
  position: relative;
  padding: calc(var(--nav-h) + 80px) 0 60px;
  background-size: cover;
  background-position: center;
}
.album-hero__overlay { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(19, 26, 74, 0.95), rgba(19, 26, 74, 0.55)); }
.album-hero__content { position: relative; color: #fff; max-width: 820px; }
.album-hero__content h1 { color: #fff; font-size: clamp(1.8rem, 4vw, 2.8rem); margin: 0.8rem 0; }
.crumbs { display: flex; gap: 0.5rem; align-items: center; color: rgba(255, 255, 255, 0.75); font-size: 0.9rem; margin-bottom: 0.8rem; }
.crumbs a:hover { color: var(--gold-400); }
.album-hero__meta { display: flex; gap: 1.4rem; color: rgba(255, 255, 255, 0.86); font-size: 0.92rem; }
.album-hero__meta i { color: var(--gold-400); margin-right: 0.35rem; }

.album-desc { max-width: 760px; font-size: 1.08rem; color: var(--slate); margin-bottom: 2.4rem; }

.pgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.pitem {
  position: relative; margin: 0; border-radius: 14px; overflow: hidden;
  cursor: zoom-in; aspect-ratio: 4 / 3; box-shadow: var(--shadow-sm);
}
.pitem.wide { grid-column: span 2; }
.pitem img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.pitem:hover img { transform: scale(1.06); }
.pitem__zoom {
  position: absolute; inset: 0; display: grid; place-items: center;
  background: rgba(19, 26, 74, 0.45); color: #fff; font-size: 1.3rem;
  opacity: 0; transition: opacity 0.3s ease;
}
.pitem:hover .pitem__zoom { opacity: 1; }

.album-back { margin-top: 36px; text-align: center; }

.more-title { font-size: 1.6rem; margin-bottom: 26px; }
.mcard { overflow: hidden; }
.mcard__media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
.mcard__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.mcard:hover .mcard__media img { transform: scale(1.06); }
.mcard__cat { position: absolute; top: 10px; left: 10px; background: var(--gold-500); color: var(--navy-900); font-size: 0.7rem; font-weight: 700; padding: 0.25rem 0.6rem; border-radius: var(--radius-pill); }
.mcard__body { padding: 16px 18px 20px; }
.mcard__body time { font-size: 0.8rem; color: var(--muted); }
.mcard__body h3 { font-size: 1.02rem; margin: 0.35rem 0 0; transition: color 0.2s ease; }
.mcard:hover .mcard__body h3 { color: var(--gold-600); }

/* Lightbox */
.lightbox {
  position: fixed; inset: 0; z-index: 110;
  background: rgba(10, 14, 40, 0.94); backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center; padding: 24px;
}
.lb__figure { max-width: 88vw; max-height: 88vh; margin: 0; text-align: center; }
.lb__figure img { max-width: 100%; max-height: 80vh; border-radius: 12px; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.5); }
.lb__figure figcaption { color: #fff; margin-top: 0.9rem; font-weight: 600; font-size: 0.9rem; }
.lb__close { position: absolute; top: 22px; right: 24px; background: none; border: none; color: #fff; font-size: 1.8rem; }
.lb__nav {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 52px; height: 52px; border-radius: 50%;
  background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff; font-size: 1.1rem; transition: background 0.2s ease, color 0.2s ease;
}
.lb__nav:hover { background: var(--gold-500); color: var(--navy-900); }
.lb__prev { left: 20px; }
.lb__next { right: 20px; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 760px) {
  .pgrid { grid-template-columns: repeat(2, 1fr); }
  .pitem.wide { grid-column: span 2; }
}
@media (max-width: 480px) {
  .pgrid { grid-template-columns: 1fr; }
  .pitem.wide { grid-column: span 1; }
  .lb__nav { width: 42px; height: 42px; }
}
</style>
