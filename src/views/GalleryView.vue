<script setup>
import { ref, computed } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import { gallery } from '@/data/content.js'

const cats = ['Semua', ...new Set(gallery.map((g) => g.cat))]
const active = ref('Semua')
const items = computed(() =>
  active.value === 'Semua' ? gallery : gallery.filter((g) => g.cat === active.value)
)

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <PageHero
    title="Galeri"
    crumb="Galeri"
    subtitle="Dokumentasi momen belajar, ibadah, dan kebersamaan di SDIT Insan Mandiri Jakarta. Klik album untuk melihat seluruh fotonya."
  />

  <section class="section">
    <div class="container">
      <div class="filters">
        <button v-for="c in cats" :key="c" class="filter" :class="{ active: active === c }" @click="active = c">{{ c }}</button>
      </div>

      <div class="grid grid-3">
        <RouterLink
          v-for="(g, i) in items"
          :key="g.slug"
          :to="`/galeri/${g.slug}`"
          class="album card"
          v-reveal="{ delay: (i % 3) * 70 }"
        >
          <div class="album__media">
            <img :src="g.img" :alt="g.cap" loading="lazy" />
            <span class="album__cat">{{ g.cat }}</span>
            <span class="album__count"><i class="fa-regular fa-images"></i> {{ g.photos.length }} foto</span>
          </div>
          <div class="album__body">
            <time class="album__date"><i class="fa-regular fa-calendar"></i> {{ fmt(g.date) }}</time>
            <h3 class="album__title">{{ g.cap }}</h3>
            <span class="album__btn">Lihat Album <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 32px; }
.filter {
  border: 1px solid var(--line); background: #fff; color: var(--slate);
  font-weight: 600; font-size: 0.9rem; padding: 0.55rem 1.15rem; border-radius: var(--radius-pill);
  transition: all 0.2s ease;
}
.filter:hover { border-color: var(--navy-500); color: var(--navy-700); }
.filter.active { background: var(--navy-700); border-color: var(--navy-700); color: #fff; }

.album { display: flex; flex-direction: column; overflow: hidden; }
.album__media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; }
.album__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.album:hover .album__media img { transform: scale(1.07); }
.album__cat {
  position: absolute; top: 12px; left: 12px;
  background: var(--gold-500); color: var(--navy-900);
  font-size: 0.72rem; font-weight: 700; padding: 0.28rem 0.7rem; border-radius: var(--radius-pill);
}
.album__count {
  position: absolute; bottom: 12px; right: 12px;
  display: inline-flex; align-items: center; gap: 0.35rem;
  background: rgba(19, 26, 74, 0.82); color: #fff;
  font-size: 0.76rem; font-weight: 600; padding: 0.3rem 0.7rem; border-radius: var(--radius-pill);
}
.album__body { padding: 20px 22px 22px; display: flex; flex-direction: column; flex: 1; }
.album__date { font-size: 0.82rem; color: var(--muted); margin-bottom: 0.45rem; }
.album__title {
  font-size: 1.12rem; margin-bottom: 0.9rem; flex: 1;
  transition: color 0.2s ease;
  display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.album:hover .album__title { color: var(--gold-600); }
.album__btn { font-weight: 700; font-size: 0.9rem; color: var(--navy-700); display: inline-flex; align-items: center; gap: 0.45rem; }
.album:hover .album__btn { color: var(--gold-600); }
.album__btn i { transition: transform 0.2s ease; }
.album:hover .album__btn i { transform: translateX(4px); }
</style>
