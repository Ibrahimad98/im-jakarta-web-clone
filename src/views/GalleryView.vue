<script setup>
import { ref } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import { gallery } from '@/data/content.js'

const active = ref(null)
const open = (i) => (active.value = i)
const close = () => (active.value = null)
const prev = () => (active.value = (active.value - 1 + gallery.length) % gallery.length)
const next = () => (active.value = (active.value + 1) % gallery.length)
</script>

<template>
  <PageHero
    title="Galeri"
    crumb="Galeri"
    subtitle="Momen-momen berharga dari kegiatan belajar dan kebersamaan di sekolah kami."
  />

  <section class="section">
    <div class="container">
      <div class="masonry">
        <figure
          v-for="(g, i) in gallery"
          :key="i"
          class="gitem"
          :class="{ tall: i % 5 === 0 }"
          @click="open(i)"
          v-reveal="{ delay: (i % 4) * 60 }"
        >
          <img :src="g.img" :alt="g.cap" loading="lazy" />
          <figcaption><span>{{ g.cap }}</span><i class="fa-solid fa-magnifying-glass-plus"></i></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <Transition name="fade">
    <div v-if="active !== null" class="lightbox" @click.self="close">
      <button class="lb__close" @click="close" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
      <button class="lb__nav lb__prev" @click="prev" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
      <figure class="lb__figure">
        <img :src="gallery[active].img" :alt="gallery[active].cap" />
        <figcaption>{{ gallery[active].cap }}</figcaption>
      </figure>
      <button class="lb__nav lb__next" @click="next" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>
    </div>
  </Transition>
</template>

<style scoped>
.masonry { columns: 3; column-gap: 18px; }
.gitem {
  position: relative;
  margin: 0 0 18px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  break-inside: avoid;
}
.gitem img { width: 100%; transition: transform 0.5s ease; }
.gitem.tall img { aspect-ratio: 3/4; object-fit: cover; }
.gitem:hover img { transform: scale(1.06); }
.gitem figcaption {
  position: absolute; inset: 0;
  display: flex; align-items: flex-end; justify-content: space-between;
  padding: 1rem; color: #fff; font-weight: 600;
  background: linear-gradient(0deg, rgba(19, 26, 74, 0.85), transparent 55%);
  opacity: 0; transition: opacity 0.3s ease;
}
.gitem:hover figcaption { opacity: 1; }
.gitem figcaption i { background: var(--gold-500); color: var(--navy-900); width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; }

.lightbox {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(10, 14, 40, 0.94);
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
}
.lb__figure { max-width: 86vw; max-height: 86vh; margin: 0; text-align: center; }
.lb__figure img { max-width: 100%; max-height: 80vh; border-radius: 12px; }
.lb__figure figcaption { color: #fff; margin-top: 0.8rem; font-weight: 600; }
.lb__close { position: absolute; top: 22px; right: 24px; background: none; border: none; color: #fff; font-size: 1.8rem; }
.lb__nav {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 52px; height: 52px; border-radius: 50%;
  background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.3);
  color: #fff; font-size: 1.1rem;
}
.lb__nav:hover { background: var(--gold-500); color: var(--navy-900); }
.lb__prev { left: 20px; }
.lb__next { right: 20px; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 880px) { .masonry { columns: 2; } }
@media (max-width: 540px) { .masonry { columns: 1; } .lb__nav { width: 42px; height: 42px; } }
</style>
