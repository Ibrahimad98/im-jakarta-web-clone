<script setup>
import { school } from '@/data/site.js'
</script>

<template>
  <section class="nf">
    <div class="container nf__inner">
      <div class="nf__code">404</div>
      <h1>Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
      <div class="nf__actions">
        <RouterLink to="/" class="btn btn--primary"><i class="fa-solid fa-house"></i> Kembali ke Beranda</RouterLink>
        <RouterLink to="/spmb" class="btn btn--outline">Info SPMB</RouterLink>
      </div>
      <p class="nf__brand">{{ school.name }}</p>
    </div>
  </section>
</template>

<style scoped>
.nf {
  min-height: 70vh;
  display: grid;
  place-items: center;
  text-align: center;
  background:
    radial-gradient(700px 300px at 50% 0%, rgba(244, 169, 31, 0.1), transparent 60%),
    var(--soft);
  padding: 80px 0;
}
.nf__code { font-family: var(--font-display); font-weight: 700; font-size: clamp(5rem, 18vw, 10rem); line-height: 1; color: var(--navy-700); }
.nf h1 { font-size: clamp(1.6rem, 3.4vw, 2.4rem); }
.nf p { color: var(--slate); }
.nf__actions { display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin: 1.6rem 0; }
.nf__brand { color: var(--muted); font-size: 0.88rem; }
</style>
