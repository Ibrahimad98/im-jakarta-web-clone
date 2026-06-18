<script setup>
import { ref } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import { school, social } from '@/data/site.js'

const sent = ref(false)
const form = ref({ nama: '', email: '', pesan: '' })
function submit() {
  sent.value = true
  setTimeout(() => (sent.value = false), 5000)
  form.value = { nama: '', email: '', pesan: '' }
}

const items = [
  { icon: 'fa-solid fa-location-dot', title: 'Alamat', value: school.address },
  { icon: 'fa-solid fa-phone', title: 'Telepon', value: school.phone, href: `tel:${school.phone.replace(/\s/g, '')}` },
  { icon: 'fa-brands fa-whatsapp', title: 'WhatsApp', value: school.whatsappDisplay, href: `https://wa.me/${school.whatsapp}` },
  { icon: 'fa-solid fa-envelope', title: 'Email', value: school.email, href: `mailto:${school.email}` },
  { icon: 'fa-solid fa-clock', title: 'Jam Operasional', value: school.hours },
]
</script>

<template>
  <PageHero
    title="Hubungi Kami"
    crumb="Kontak"
    subtitle="Kami senang menjawab pertanyaan Anda seputar pendidikan dan pendaftaran di sekolah kami."
  />

  <section class="section">
    <div class="container contact__grid">
      <div v-reveal>
        <div class="contact__items">
          <a v-for="it in items" :key="it.title" class="citem" :href="it.href || undefined" :target="it.href && it.href.startsWith('http') ? '_blank' : undefined" rel="noopener">
            <div class="citem__icon"><i :class="it.icon"></i></div>
            <div>
              <strong>{{ it.title }}</strong>
              <span>{{ it.value }}</span>
            </div>
          </a>
        </div>
        <div class="contact__social">
          <span>Ikuti kami:</span>
          <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label"><i :class="s.icon"></i></a>
        </div>
      </div>

      <div class="form-card card" v-reveal="{ delay: 120 }">
        <h3>Kirim Pesan</h3>
        <Transition name="fade">
          <p v-if="sent" class="ok"><i class="fa-solid fa-circle-check"></i> Terima kasih! Pesan Anda telah kami terima.</p>
        </Transition>
        <form @submit.prevent="submit">
          <label>Nama<input v-model="form.nama" type="text" required placeholder="Nama Anda" /></label>
          <label>Email<input v-model="form.email" type="email" required placeholder="email@contoh.com" /></label>
          <label>Pesan<textarea v-model="form.pesan" rows="4" required placeholder="Tulis pesan Anda..."></textarea></label>
          <button type="submit" class="btn btn--primary form-card__submit"><i class="fa-solid fa-paper-plane"></i> Kirim Pesan</button>
        </form>
      </div>
    </div>
  </section>

  <section class="map-wrap">
    <iframe :src="school.mapEmbed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Peta lokasi sekolah"></iframe>
  </section>
</template>

<style scoped>
.contact__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.contact__items { display: grid; gap: 16px; }
.citem { display: flex; gap: 1rem; align-items: center; padding: 1.1rem 1.3rem; border: 1px solid var(--line); border-radius: 16px; background: #fff; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.citem:hover { transform: translateY(-3px); box-shadow: var(--shadow-sm); }
.citem__icon { flex-shrink: 0; width: 50px; height: 50px; border-radius: 14px; display: grid; place-items: center; font-size: 1.2rem; background: var(--gold-100); color: var(--gold-600); }
.citem strong { display: block; color: var(--navy-800); }
.citem span { color: var(--slate); font-size: 0.92rem; }
.contact__social { display: flex; align-items: center; gap: 0.8rem; margin-top: 1.6rem; }
.contact__social span { font-weight: 600; color: var(--navy-800); }
.contact__social a { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--navy-700); color: #fff; transition: background 0.2s ease, transform 0.2s ease; }
.contact__social a:hover { background: var(--gold-500); color: var(--navy-900); transform: translateY(-3px); }

.form-card { padding: 36px; }
.form-card h3 { font-size: 1.4rem; }
.form-card label { display: block; font-weight: 600; font-size: 0.88rem; color: var(--navy-800); margin-bottom: 1rem; }
.form-card input, .form-card textarea { width: 100%; margin-top: 0.4rem; padding: 0.8rem 1rem; border: 1px solid var(--line); border-radius: 12px; font: inherit; color: var(--ink); background: var(--soft); transition: border 0.2s ease, background 0.2s ease; }
.form-card input:focus, .form-card textarea:focus { outline: none; border-color: var(--navy-500); background: #fff; }
.form-card__submit { width: 100%; justify-content: center; }
.ok { background: #e7f7ef; color: #1c7a4f; padding: 0.8rem 1rem; border-radius: 12px; font-weight: 600; font-size: 0.9rem; }

.map-wrap { height: 420px; }
.map-wrap iframe { width: 100%; height: 100%; border: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (max-width: 880px) { .contact__grid { grid-template-columns: 1fr; gap: 34px; } }
</style>
