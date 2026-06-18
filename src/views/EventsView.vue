<script setup>
import PageHero from '@/components/ui/PageHero.vue'
import { events } from '@/data/content.js'

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
function day(d) { return new Date(d).getDate() }
function month(d) { return new Date(d).toLocaleDateString('id-ID', { month: 'short' }) }
</script>

<template>
  <PageHero
    title="Kegiatan"
    crumb="Kegiatan"
    subtitle="Beragam kegiatan yang menumbuhkan karakter, kemandirian, dan kebersamaan murid sepanjang tahun ajaran."
  />

  <section class="section">
    <div class="container">
      <div class="events">
        <article v-for="(e, i) in events" :key="e.title" class="event card" v-reveal="{ delay: (i % 2) * 100 }">
          <div class="event__media" v-lightbox>
            <img :src="e.img" :alt="e.title" loading="lazy" />
            <div class="event__date">
              <strong>{{ day(e.date) }}</strong>
              <span>{{ month(e.date) }}</span>
            </div>
          </div>
          <div class="event__body">
            <h3>{{ e.title }}</h3>
            <div class="event__meta">
              <span><i class="fa-regular fa-calendar"></i> {{ fmt(e.date) }}</span>
              <span><i class="fa-solid fa-location-dot"></i> {{ e.place }}</span>
            </div>
            <p>{{ e.desc }}</p>
            <RouterLink to="/artikel" class="event__link">Selengkapnya <i class="fa-solid fa-arrow-right"></i></RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
.event { display: grid; grid-template-columns: 230px 1fr; overflow: hidden; }
.event__media { position: relative; }
.event__media img { width: 100%; height: 100%; object-fit: cover; min-height: 220px; }
.event__date {
  position: absolute; top: 14px; left: 14px;
  background: #fff; border-radius: 12px; padding: 0.45rem 0.8rem; text-align: center;
  box-shadow: var(--shadow-sm);
}
.event__date strong { display: block; font-family: var(--font-display); font-size: 1.4rem; color: var(--navy-700); line-height: 1; }
.event__date span { font-size: 0.72rem; text-transform: uppercase; color: var(--muted); font-weight: 700; }
.event__body { padding: 24px; }
.event__body h3 { font-size: 1.2rem; }
.event__meta { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.84rem; color: var(--muted); margin-bottom: 0.7rem; }
.event__meta i { color: var(--gold-600); margin-right: 0.3rem; }
.event__link { font-weight: 700; font-size: 0.9rem; color: var(--navy-700); display: inline-flex; gap: 0.4rem; align-items: center; }
.event__link:hover { color: var(--gold-600); }

@media (max-width: 900px) { .events { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .event { grid-template-columns: 1fr; } .event__media img { min-height: 180px; } }
</style>
