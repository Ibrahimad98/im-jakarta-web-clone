<script setup>
import { ref, computed } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import NewsCard from '@/components/ui/NewsCard.vue'
import { news } from '@/data/content.js'

const categories = ['Semua', ...new Set(news.map((n) => n.category))]
const active = ref('Semua')
const filtered = computed(() =>
  active.value === 'Semua' ? news : news.filter((n) => n.category === active.value)
)
</script>

<template>
  <PageHero
    title="Artikel & Berita"
    crumb="Artikel"
    subtitle="Cerita, kegiatan, dan informasi terkini dari lingkungan SDIT Insan Mandiri Jakarta."
  />

  <section class="section">
    <div class="container">
      <div class="filters">
        <button
          v-for="c in categories"
          :key="c"
          class="filter"
          :class="{ active: active === c }"
          @click="active = c"
        >
          {{ c }}
        </button>
      </div>

      <div class="grid grid-3">
        <NewsCard v-for="(n, i) in filtered" :key="n.slug" :item="n" v-reveal="{ delay: (i % 3) * 80 }" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 36px; }
.filter {
  border: 1px solid var(--line);
  background: #fff;
  color: var(--slate);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.55rem 1.15rem;
  border-radius: var(--radius-pill);
  transition: all 0.2s ease;
}
.filter:hover { border-color: var(--navy-500); color: var(--navy-700); }
.filter.active { background: var(--navy-700); border-color: var(--navy-700); color: #fff; }
</style>
