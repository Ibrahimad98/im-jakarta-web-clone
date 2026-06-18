<script setup>
defineProps({
  title: String,
  subtitle: String,
  crumb: String,
})
</script>

<template>
  <section class="page-hero">
    <div class="container">
      <p class="crumbs">
        <RouterLink to="/">Beranda</RouterLink>
        <i class="fa-solid fa-angle-right"></i>
        <span>{{ crumb || title }}</span>
      </p>
      <h1>{{ title }}</h1>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>
  </section>
</template>

<style scoped>
.crumbs { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.8rem; }
.crumbs i { font-size: 0.7rem; opacity: 0.6; }
</style>
