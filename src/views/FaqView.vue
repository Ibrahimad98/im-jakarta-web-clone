<script setup>
import { ref } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import { faqs } from '@/data/content.js'
import { school } from '@/data/site.js'

const openIdx = ref(0)
const toggle = (i) => (openIdx.value = openIdx.value === i ? -1 : i)
</script>

<template>
  <PageHero
    title="Pertanyaan Umum"
    crumb="FAQ"
    subtitle="Jawaban atas pertanyaan yang paling sering ditanyakan calon orang tua murid."
  />

  <section class="section">
    <div class="container faq__grid">
      <div class="faq__list">
        <div v-for="(f, i) in faqs" :key="i" class="faq" :class="{ open: openIdx === i }" v-reveal="{ delay: (i % 3) * 60 }">
          <button class="faq__q" @click="toggle(i)" :aria-expanded="openIdx === i">
            <span>{{ f.q }}</span>
            <i class="fa-solid" :class="openIdx === i ? 'fa-minus' : 'fa-plus'"></i>
          </button>
          <div class="faq__a" :style="{ maxHeight: openIdx === i ? '320px' : '0' }">
            <p>{{ f.a }}</p>
          </div>
        </div>
      </div>

      <aside class="faq__aside card" v-reveal="{ delay: 120 }">
        <i class="fa-solid fa-headset"></i>
        <h3>Masih Ada Pertanyaan?</h3>
        <p>Tim admin kami siap membantu Anda pada jam kerja sekolah.</p>
        <a :href="`https://wa.me/${school.whatsapp}`" target="_blank" rel="noopener" class="btn btn--primary"><i class="fa-brands fa-whatsapp"></i> Chat WhatsApp</a>
        <a :href="`tel:${school.phone.replace(/\s/g, '')}`" class="btn btn--outline"><i class="fa-solid fa-phone"></i> {{ school.phone }}</a>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.faq__grid { display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: start; }
.faq { border: 1px solid var(--line); border-radius: 16px; margin-bottom: 14px; overflow: hidden; background: #fff; transition: border-color 0.2s ease, box-shadow 0.2s ease; }
.faq.open { border-color: var(--gold-500); box-shadow: var(--shadow-sm); }
.faq__q {
  width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 1rem;
  background: none; border: none; padding: 1.15rem 1.4rem; text-align: left;
  font-family: var(--font-display); font-weight: 600; font-size: 1.05rem; color: var(--navy-800);
}
.faq__q i { flex-shrink: 0; width: 30px; height: 30px; border-radius: 50%; background: var(--soft); color: var(--navy-700); display: grid; place-items: center; font-size: 0.8rem; transition: background 0.2s ease, color 0.2s ease; }
.faq.open .faq__q i { background: var(--gold-500); color: var(--navy-900); }
.faq__a { overflow: hidden; transition: max-height 0.35s ease; }
.faq__a p { padding: 0 1.4rem 1.2rem; margin: 0; }

.faq__aside { padding: 32px; text-align: center; position: sticky; top: 100px; background: linear-gradient(160deg, var(--navy-700), var(--navy-900)); color: #fff; }
.faq__aside i { font-size: 2.2rem; color: var(--gold-400); margin-bottom: 0.5rem; }
.faq__aside h3 { color: #fff; }
.faq__aside p { color: rgba(255, 255, 255, 0.8); }
.faq__aside .btn { width: 100%; justify-content: center; margin-top: 0.6rem; }
.faq__aside .btn--outline { color: #fff; border-color: rgba(255, 255, 255, 0.4); }
.faq__aside .btn--outline:hover { background: rgba(255, 255, 255, 0.12); }

@media (max-width: 880px) { .faq__grid { grid-template-columns: 1fr; } .faq__aside { position: static; } }
</style>
