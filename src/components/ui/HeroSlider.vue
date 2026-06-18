<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Swiper from 'swiper'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { heroSlides } from '@/data/content.js'

const root = ref(null)
let swiper

onMounted(() => {
  swiper = new Swiper(root.value, {
    modules: [Autoplay, EffectFade, Pagination, Navigation],
    effect: 'fade',
    fadeEffect: { crossFade: true },
    loop: true,
    speed: 900,
    autoplay: { delay: 6000, disableOnInteraction: false },
    pagination: { el: '.hero-pagination', clickable: true },
    navigation: { nextEl: '.hero-next', prevEl: '.hero-prev' },
  })
})
onBeforeUnmount(() => swiper && swiper.destroy(true, true))
</script>

<template>
  <section class="hero">
    <div ref="root" class="swiper hero__swiper">
      <div class="swiper-wrapper">
        <div v-for="(s, i) in heroSlides" :key="i" class="swiper-slide hero__slide">
          <div class="hero__bg" :style="{ backgroundImage: `url(${s.img})` }"></div>
          <div class="hero__overlay"></div>
          <div class="container hero__content">
            <span class="hero__eyebrow">{{ s.eyebrow }}</span>
            <h1 class="hero__title">{{ s.title }}</h1>
            <p class="hero__text">{{ s.text }}</p>
            <div class="hero__cta">
              <RouterLink :to="s.cta.to" class="btn btn--primary">{{ s.cta.label }} <i class="fa-solid fa-arrow-right"></i></RouterLink>
              <RouterLink v-if="s.cta2" :to="s.cta2.to" class="btn btn--ghost">{{ s.cta2.label }}</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button class="hero-prev hero__nav" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
    <button class="hero-next hero__nav" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>
    <div class="hero-pagination"></div>

    <!-- floating quick info -->
    <div class="hero__badge">
      <div class="hero__badge-item"><i class="fa-solid fa-award"></i><div><strong>Akreditasi A</strong><span>JSIT Indonesia</span></div></div>
      <div class="hero__badge-item"><i class="fa-solid fa-book-quran"></i><div><strong>Program Tahfizh</strong><span>Terbimbing</span></div></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  background: var(--navy-900);
}
.hero__swiper { height: clamp(540px, 88vh, 760px); }
.hero__slide { position: relative; overflow: hidden; }
.hero__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.08);
  animation: kenburns 9s ease-out forwards;
}
.swiper-slide-active .hero__bg { animation: kenburns 9s ease-out forwards; }
@keyframes kenburns {
  from { transform: scale(1.16); }
  to { transform: scale(1.02); }
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(19, 26, 74, 0.92) 0%, rgba(19, 26, 74, 0.66) 42%, rgba(19, 26, 74, 0.18) 100%),
    linear-gradient(0deg, rgba(19, 26, 74, 0.6), transparent 50%);
}
.hero__content {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 760px;
  color: #fff;
  padding-bottom: 40px;
}
.hero__eyebrow {
  display: inline-block;
  align-self: flex-start;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.78rem;
  color: var(--gold-400);
  background: rgba(244, 169, 31, 0.12);
  border: 1px solid rgba(244, 169, 31, 0.4);
  padding: 0.4rem 0.9rem;
  border-radius: var(--radius-pill);
  margin-bottom: 1.1rem;
}
.hero__title {
  color: #fff;
  font-size: clamp(2.1rem, 5.2vw, 3.8rem);
  line-height: 1.08;
  margin-bottom: 1rem;
  max-width: 16ch;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.3);
}
.hero__text {
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  max-width: 48ch;
  margin-bottom: 1.8rem;
}
.hero__cta { display: flex; gap: 0.9rem; flex-wrap: wrap; }

/* Slide-in animation per active slide */
.swiper-slide-active .hero__eyebrow { animation: up 0.7s 0.2s both; }
.swiper-slide-active .hero__title { animation: up 0.7s 0.35s both; }
.swiper-slide-active .hero__text { animation: up 0.7s 0.5s both; }
.swiper-slide-active .hero__cta { animation: up 0.7s 0.65s both; }
@keyframes up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

/* Nav */
.hero__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(6px);
  color: #fff;
  transition: background 0.2s ease;
}
.hero__nav:hover { background: var(--gold-500); color: var(--navy-900); border-color: transparent; }
.hero-prev { left: 24px; }
.hero-next { right: 24px; }

.hero-pagination {
  position: absolute;
  bottom: 26px;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  gap: 9px;
}
.hero-pagination :deep(.swiper-pagination-bullet) {
  width: 26px;
  height: 5px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.4);
  opacity: 1;
  transition: background 0.25s ease;
}
.hero-pagination :deep(.swiper-pagination-bullet-active) { background: var(--gold-500); }

/* Floating badge */
.hero__badge {
  position: absolute;
  right: 38px;
  bottom: 64px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.hero__badge-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 14px;
  padding: 0.7rem 1.1rem;
  box-shadow: var(--shadow-md);
  min-width: 200px;
}
.hero__badge-item i {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: var(--gold-100);
  color: var(--gold-600);
  font-size: 1.1rem;
}
.hero__badge-item strong { display: block; font-size: 0.92rem; color: var(--navy-800); }
.hero__badge-item span { font-size: 0.78rem; color: var(--muted); }

@media (max-width: 1100px) { .hero__badge { display: none; } }
@media (max-width: 700px) {
  .hero__nav { display: none; }
  .hero__overlay { background: linear-gradient(0deg, rgba(19, 26, 74, 0.9), rgba(19, 26, 74, 0.45)); }
}
</style>
