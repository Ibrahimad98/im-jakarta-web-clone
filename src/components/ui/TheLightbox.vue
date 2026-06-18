<script setup>
import { onMounted, onUnmounted } from 'vue'
import { lightboxState, closeLightbox } from '@/composables/lightbox.js'

function onKey(e) {
  if (e.key === 'Escape' && lightboxState.open) closeLightbox()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Transition name="lb">
    <div v-if="lightboxState.open" class="lb" @click.self="closeLightbox">
      <button class="lb__close" @click="closeLightbox" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
      <figure class="lb__figure">
        <img :src="lightboxState.src" :alt="lightboxState.alt" />
        <figcaption v-if="lightboxState.alt">{{ lightboxState.alt }}</figcaption>
      </figure>
    </div>
  </Transition>
</template>

<style scoped>
.lb {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(10, 14, 40, 0.92);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
}
.lb__figure { margin: 0; max-width: 92vw; max-height: 90vh; text-align: center; }
.lb__figure img {
  max-width: 100%;
  max-height: 84vh;
  border-radius: 14px;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
}
.lb__figure figcaption { color: #fff; margin-top: 0.9rem; font-weight: 600; font-size: 0.95rem; }
.lb__close {
  position: absolute;
  top: 22px;
  right: 26px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1.3rem;
  transition: background 0.2s ease, transform 0.2s ease;
}
.lb__close:hover { background: var(--gold-500); color: var(--navy-900); transform: rotate(90deg); }

.lb-enter-active, .lb-leave-active { transition: opacity 0.25s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.lb-enter-active .lb__figure, .lb-leave-active .lb__figure { transition: transform 0.3s ease; }
.lb-enter-from .lb__figure { transform: scale(0.92); }
</style>
