<script setup>
import { ref, computed } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import StatCounter from '@/components/ui/StatCounter.vue'
import { achievements } from '@/data/content.js'

const tags = ['Semua', ...new Set(achievements.map((a) => a.tag))]
const active = ref('Semua')
const filtered = computed(() =>
  active.value === 'Semua' ? achievements : achievements.filter((a) => a.tag === active.value)
)

const recap = [
  { value: 50, suffix: '+', label: 'Piala & Medali' },
  { value: 18, suffix: '', label: 'Cabang Lomba' },
  { value: 12, suffix: '+', label: 'Juara Nasional' },
]
</script>

<template>
  <PageHero
    title="Prestasi Siswa"
    crumb="Prestasi"
    subtitle="Berbagai pencapaian membanggakan yang diraih siswa-siswi kami di bidang akademik dan non-akademik."
  />

  <section class="section section--navy">
    <div class="container">
      <div class="grid grid-3 recap">
        <StatCounter v-for="r in recap" :key="r.label" :value="r.value" :suffix="r.suffix">
          <p class="recap__label">{{ r.label }}</p>
        </StatCounter>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="filters">
        <button v-for="t in tags" :key="t" class="filter" :class="{ active: active === t }" @click="active = t">{{ t }}</button>
      </div>

      <div class="grid grid-3">
        <article v-for="(a, i) in filtered" :key="a.title" class="ach card" v-reveal="{ delay: (i % 3) * 70 }">
          <div class="ach__media" v-lightbox>
            <img :src="a.img" :alt="a.title" loading="lazy" />
            <span class="ach__ribbon"><i class="fa-solid fa-trophy"></i></span>
          </div>
          <div class="ach__body">
            <span class="tag">{{ a.tag }}</span>
            <h3>{{ a.title }}</h3>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.recap { text-align: center; }
.recap__label { color: rgba(255, 255, 255, 0.82); font-weight: 600; margin: 0.5rem 0 0; }

.filters { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 36px; }
.filter {
  border: 1px solid var(--line); background: #fff; color: var(--slate);
  font-weight: 600; font-size: 0.9rem; padding: 0.55rem 1.15rem; border-radius: var(--radius-pill);
  transition: all 0.2s ease;
}
.filter:hover { border-color: var(--navy-500); color: var(--navy-700); }
.filter.active { background: var(--navy-700); border-color: var(--navy-700); color: #fff; }

.ach { overflow: hidden; }
.ach__media { position: relative; }
.ach__media img { aspect-ratio: 16/10; object-fit: cover; width: 100%; transition: transform 0.5s ease; }
.ach:hover .ach__media img { transform: scale(1.05); }
.ach__ribbon {
  position: absolute; top: 12px; right: 12px;
  width: 42px; height: 42px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--gold-500); color: var(--navy-900);
  box-shadow: var(--shadow-sm);
}
.ach__body { padding: 18px 20px 22px; }
.ach__body h3 { font-size: 1.08rem; margin: 0.6rem 0 0; }
</style>
