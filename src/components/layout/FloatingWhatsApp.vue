<script setup>
import { school } from '@/data/site.js'
const href = `https://wa.me/${school.whatsapp}?text=${encodeURIComponent(
  'Assalamualaikum, saya ingin bertanya tentang pendaftaran SDIT Insan Mandiri Jakarta.'
)}`
</script>

<template>
  <a class="wa" :href="href" target="_blank" rel="noopener" aria-label="Chat WhatsApp">
    <i class="fa-brands fa-whatsapp"></i>
    <span class="wa__label">Tanya Admin</span>
  </a>
</template>

<style scoped>
.wa {
  position: fixed;
  right: 20px;
  bottom: 22px;
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  background: #25d366;
  color: #fff;
  padding: 0.7rem 1.1rem 0.7rem 0.8rem;
  border-radius: var(--radius-pill);
  font-weight: 700;
  box-shadow: 0 12px 28px rgba(37, 211, 102, 0.45);
  transition: transform 0.2s ease;
}
.wa:hover { transform: translateY(-3px); }
.wa i { font-size: 1.5rem; }
@media (max-width: 560px) {
  .wa__label { display: none; }
  .wa { padding: 0.85rem; }
}
</style>
