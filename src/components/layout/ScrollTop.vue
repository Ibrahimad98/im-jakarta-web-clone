<script setup>
import { computed } from 'vue'
import { useWindowScroll } from '@vueuse/core'
const { y } = useWindowScroll()
const show = computed(() => y.value > 600)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <Transition name="fade">
    <button v-if="show" class="totop" @click="toTop" aria-label="Kembali ke atas">
      <i class="fa-solid fa-arrow-up"></i>
    </button>
  </Transition>
</template>

<style scoped>
.totop {
  position: fixed;
  left: 20px;
  bottom: 22px;
  z-index: 45;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--navy-700);
  box-shadow: var(--shadow-md);
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}
.totop:hover { background: var(--navy-700); color: #fff; transform: translateY(-3px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
