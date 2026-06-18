<script setup>
import PageHero from '@/components/ui/PageHero.vue'
import { teachers } from '@/data/content.js'
import { social } from '@/data/site.js'
</script>

<template>
  <PageHero
    title="Tenaga Pendidik"
    crumb="Tenaga Pendidik"
    subtitle="Guru profesional dan berdedikasi yang membimbing serta menginspirasi setiap murid dengan ilmu, empati, dan kreativitas."
  />

  <section class="section">
    <div class="container">
      <div class="grid grid-4">
        <article v-for="(t, i) in teachers" :key="t.name" class="teacher card" v-reveal="{ delay: (i % 4) * 70 }">
          <div class="teacher__photo">
            <img :src="t.img" :alt="t.name" loading="lazy" />
            <div class="teacher__social">
              <a v-for="s in social.slice(0, 3)" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label"><i :class="s.icon"></i></a>
            </div>
          </div>
          <div class="teacher__body">
            <span class="tag">{{ t.subject }}</span>
            <h3>{{ t.name }}</h3>
            <p>{{ t.role }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.teacher { overflow: hidden; }
.teacher__photo { position: relative; aspect-ratio: 1/1; overflow: hidden; }
.teacher__photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.teacher:hover .teacher__photo img { transform: scale(1.06); }
.teacher__social {
  position: absolute;
  inset: auto 0 0 0;
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.8rem;
  background: linear-gradient(0deg, rgba(19, 26, 74, 0.85), transparent);
  transform: translateY(100%);
  transition: transform 0.3s ease;
}
.teacher:hover .teacher__social { transform: none; }
.teacher__social a {
  width: 34px; height: 34px; border-radius: 50%;
  display: grid; place-items: center;
  background: rgba(255, 255, 255, 0.16); color: #fff;
  transition: background 0.2s ease, color 0.2s ease;
}
.teacher__social a:hover { background: var(--gold-500); color: var(--navy-900); }
.teacher__body { padding: 18px 20px 22px; }
.teacher__body h3 { font-size: 1.05rem; margin: 0.5rem 0 0.2rem; }
.teacher__body p { margin: 0; font-size: 0.88rem; color: var(--muted); }
</style>
