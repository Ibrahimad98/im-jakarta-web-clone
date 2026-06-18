<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
  duration: { type: Number, default: 1600 },
})

const display = ref(0)
const el = ref(null)

function run() {
  const start = performance.now()
  const animate = (now) => {
    const t = Math.min((now - start) / props.duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    display.value = Math.round(props.value * eased)
    if (t < 1) requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
}

onMounted(() => {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        run()
        io.disconnect()
      }
    },
    { threshold: 0.4 }
  )
  if (el.value) io.observe(el.value)
})
</script>

<template>
  <div ref="el" class="stat">
    <div class="stat__num">{{ display.toLocaleString('id-ID') }}<span>{{ suffix }}</span></div>
    <slot />
  </div>
</template>

<style scoped>
.stat__num {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 5vw, 3.4rem);
  line-height: 1;
  color: var(--gold-400);
}
.stat__num span { font-size: 0.6em; }
</style>
