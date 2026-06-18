<script setup>
defineProps({
  eyebrow: String,
  title: String,
  lead: String,
  center: { type: Boolean, default: false },
})
</script>

<template>
  <div class="heading" :class="{ 'text-center': center }">
    <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="lead" class="section-lead">{{ lead }}</p>
  </div>
</template>

<style scoped>
.heading { margin-bottom: 44px; }
</style>
