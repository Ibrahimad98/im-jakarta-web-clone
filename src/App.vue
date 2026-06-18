<script setup>
import TheNavbar from '@/components/layout/TheNavbar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp.vue'
import ScrollTop from '@/components/layout/ScrollTop.vue'
import TheLightbox from '@/components/ui/TheLightbox.vue'
</script>

<template>
  <TheNavbar />
  <main>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <div :key="route.path" class="route-view">
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>
  </main>
  <TheFooter />
  <FloatingWhatsApp />
  <ScrollTop />
  <TheLightbox />
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-leave-to {
  opacity: 0;
}
</style>
