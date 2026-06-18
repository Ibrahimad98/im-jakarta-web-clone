<script setup>
import { ref, computed } from 'vue'
import PageHero from '@/components/ui/PageHero.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { school } from '@/data/site.js'

const steps = [
  { icon: 'fa-solid fa-file-pen', title: 'Pengisian Formulir', text: 'Lengkapi data calon murid dan orang tua melalui formulir pendaftaran.' },
  { icon: 'fa-solid fa-money-check-dollar', title: 'Pembayaran Pendaftaran', text: 'Lakukan pembayaran biaya pendaftaran sesuai gelombang yang dipilih.' },
  { icon: 'fa-solid fa-clipboard-check', title: 'Observasi & Wawancara', text: 'Calon murid mengikuti observasi serta wawancara bersama orang tua.' },
  { icon: 'fa-solid fa-bullhorn', title: 'Pengumuman & Daftar Ulang', text: 'Hasil seleksi diumumkan, dilanjutkan proses daftar ulang.' },
]

const waves = [
  { name: 'Gelombang 1', period: 'Juli – September 2026', note: 'Potongan biaya terbesar', featured: true },
  { name: 'Gelombang 2', period: 'Oktober – Desember 2026', note: 'Kuota terbatas' },
  { name: 'Gelombang 3', period: 'Januari 2027 – kuota penuh', note: 'Selama kuota tersedia' },
]

const reqs = [
  'Usia minimal 6 tahun per Juli 2026',
  'Fotokopi Akta Kelahiran',
  'Fotokopi Kartu Keluarga',
  'Pas foto terbaru ukuran 3×4',
  'Fotokopi rapor TK/PAUD (bila ada)',
  'Mengisi formulir pendaftaran',
]

const form = ref({ nama: '', ortu: '', telp: '', pesan: '' })
const waLink = computed(() => {
  const t = `Assalamualaikum, saya ingin mendaftar SPMB ${school.name}.%0A%0ANama Calon Murid: ${form.value.nama}%0ANama Orang Tua: ${form.value.ortu}%0ANo. Telepon: ${form.value.telp}%0APesan: ${form.value.pesan}`
  return `https://wa.me/${school.whatsapp}?text=${t}`
})
</script>

<template>
  <PageHero
    title="SPMB Online"
    crumb="SPMB"
    subtitle="Penerimaan Murid Baru tahun ajaran 2026/2027 telah dibuka. Daftarkan buah hati Anda menjadi bagian keluarga besar Insan Mandiri."
  />

  <!-- Steps -->
  <section class="section">
    <div class="container">
      <SectionHeading center eyebrow="Alur Pendaftaran" title="Empat Langkah Mudah" />
      <div class="grid grid-4 steps">
        <div v-for="(s, i) in steps" :key="s.title" class="step" v-reveal="{ delay: i * 80 }">
          <div class="step__num">{{ i + 1 }}</div>
          <div class="step__icon"><i :class="s.icon"></i></div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Waves -->
  <section class="section section--soft">
    <div class="container">
      <SectionHeading center eyebrow="Gelombang Pendaftaran" title="Pilih Gelombang Anda" lead="Mendaftar lebih awal memberikan keuntungan biaya dan kepastian kuota." />
      <div class="grid grid-3">
        <div v-for="w in waves" :key="w.name" class="wave card" :class="{ featured: w.featured }" v-reveal>
          <span v-if="w.featured" class="wave__badge">Paling Untung</span>
          <h3>{{ w.name }}</h3>
          <p class="wave__period"><i class="fa-regular fa-calendar"></i> {{ w.period }}</p>
          <p class="wave__note">{{ w.note }}</p>
          <a :href="`https://wa.me/${school.whatsapp}`" target="_blank" rel="noopener" class="btn" :class="w.featured ? 'btn--primary' : 'btn--outline'">Pilih Gelombang</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Requirements + Form -->
  <section class="section">
    <div class="container spmb__grid">
      <div v-reveal>
        <SectionHeading eyebrow="Persyaratan" title="Berkas yang Disiapkan" />
        <ul class="reqs">
          <li v-for="r in reqs" :key="r"><i class="fa-solid fa-circle-check"></i> {{ r }}</li>
        </ul>
        <div class="info-card">
          <i class="fa-solid fa-circle-info"></i>
          <p>Informasi biaya dan jadwal lengkap dapat ditanyakan langsung kepada admin melalui WhatsApp atau telepon sekolah.</p>
        </div>
      </div>

      <div class="form-card card" v-reveal="{ delay: 120 }">
        <h3>Formulir Pendaftaran Cepat</h3>
        <p class="form-card__sub">Isi data berikut, lalu kirim melalui WhatsApp untuk diproses admin kami.</p>
        <form @submit.prevent>
          <label>Nama Calon Murid
            <input v-model="form.nama" type="text" placeholder="Nama lengkap anak" required />
          </label>
          <label>Nama Orang Tua / Wali
            <input v-model="form.ortu" type="text" placeholder="Nama orang tua" required />
          </label>
          <label>Nomor Telepon / WhatsApp
            <input v-model="form.telp" type="tel" placeholder="08xxxxxxxxxx" required />
          </label>
          <label>Pesan (opsional)
            <textarea v-model="form.pesan" rows="3" placeholder="Pertanyaan atau catatan tambahan"></textarea>
          </label>
          <a :href="waLink" target="_blank" rel="noopener" class="btn btn--primary form-card__submit">
            <i class="fa-brands fa-whatsapp"></i> Kirim via WhatsApp
          </a>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps { counter-reset: step; }
.step { position: relative; text-align: center; padding: 34px 22px; border-radius: var(--radius-lg); background: #fff; border: 1px solid var(--line); }
.step__num {
  position: absolute; top: -16px; left: 50%; transform: translateX(-50%);
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--gold-500); color: var(--navy-900);
  font-weight: 800; display: grid; place-items: center;
}
.step__icon {
  width: 62px; height: 62px; margin: 8px auto 16px; border-radius: 18px;
  display: grid; place-items: center; font-size: 1.5rem;
  background: var(--navy-700); color: var(--gold-400);
}
.step h3 { font-size: 1.1rem; }
.step p { font-size: 0.9rem; margin: 0; }

.wave { padding: 32px 28px; text-align: center; position: relative; }
.wave.featured { border-color: var(--gold-500); box-shadow: 0 16px 40px rgba(244, 169, 31, 0.18); }
.wave__badge {
  position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
  background: var(--gold-500); color: var(--navy-900); font-weight: 700; font-size: 0.78rem;
  padding: 0.3rem 0.9rem; border-radius: var(--radius-pill);
}
.wave h3 { font-size: 1.3rem; }
.wave__period { font-weight: 600; color: var(--navy-700); }
.wave__period i { color: var(--gold-600); margin-right: 0.4rem; }
.wave__note { color: var(--muted); font-size: 0.9rem; margin-bottom: 1.4rem; }

.spmb__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.reqs { display: grid; gap: 0.8rem; margin-bottom: 1.8rem; }
.reqs li { display: flex; gap: 0.6rem; align-items: flex-start; color: var(--slate); font-weight: 500; }
.reqs i { color: #20a36b; margin-top: 0.25rem; }
.info-card { display: flex; gap: 0.9rem; background: var(--gold-100); border-radius: 14px; padding: 1.1rem 1.3rem; }
.info-card i { color: var(--gold-600); font-size: 1.2rem; margin-top: 0.15rem; }
.info-card p { margin: 0; color: var(--navy-800); font-size: 0.92rem; }

.form-card { padding: 36px; }
.form-card h3 { font-size: 1.4rem; }
.form-card__sub { color: var(--muted); font-size: 0.92rem; }
.form-card label { display: block; font-weight: 600; font-size: 0.88rem; color: var(--navy-800); margin-bottom: 1rem; }
.form-card input, .form-card textarea {
  width: 100%; margin-top: 0.4rem; padding: 0.8rem 1rem;
  border: 1px solid var(--line); border-radius: 12px; font: inherit; color: var(--ink);
  background: var(--soft); transition: border 0.2s ease, background 0.2s ease;
}
.form-card input:focus, .form-card textarea:focus { outline: none; border-color: var(--navy-500); background: #fff; }
.form-card__submit { width: 100%; justify-content: center; margin-top: 0.5rem; }

@media (max-width: 880px) { .spmb__grid { grid-template-columns: 1fr; gap: 34px; } }
</style>
