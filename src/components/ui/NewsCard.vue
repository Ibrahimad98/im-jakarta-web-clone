<script setup>
defineProps({ item: { type: Object, required: true } })

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <RouterLink :to="`/artikel/${item.slug}`" class="news card">
    <div class="news__media">
      <img :src="item.img" :alt="item.title" loading="lazy" />
      <span class="news__cat">{{ item.category }}</span>
    </div>
    <div class="news__body">
      <time class="news__date"><i class="fa-regular fa-calendar"></i> {{ fmt(item.date) }}</time>
      <h3 class="news__title">{{ item.title }}</h3>
      <p class="news__excerpt">{{ item.excerpt }}</p>
      <span class="news__more">Baca selengkapnya <i class="fa-solid fa-arrow-right"></i></span>
    </div>
  </RouterLink>
</template>

<style scoped>
.news { display: flex; flex-direction: column; overflow: hidden; }
.news__media { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
.news__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.news:hover .news__media img { transform: scale(1.06); }
.news__cat {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--gold-500);
  color: var(--navy-900);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-pill);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.news__body { padding: 22px; display: flex; flex-direction: column; flex: 1; }
.news__date { font-size: 0.82rem; color: var(--muted); margin-bottom: 0.5rem; }
.news__title {
  font-size: 1.18rem;
  margin-bottom: 0.5rem;
  transition: color 0.2s ease;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.news:hover .news__title { color: var(--gold-600); }
.news__excerpt { font-size: 0.94rem; flex: 1; }
.news__more {
  margin-top: 0.7rem;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--navy-700);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.news:hover .news__more { color: var(--gold-600); }
.news__more i { transition: transform 0.2s ease; }
.news:hover .news__more i { transform: translateX(4px); }
</style>
