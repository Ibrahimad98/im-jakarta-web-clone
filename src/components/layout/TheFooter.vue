<script setup>
import { school, social, nav } from '@/data/site.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="/assets/img/logo.png" :alt="school.name" class="footer__logo" />
        <p>{{ school.intro }}</p>
        <div class="footer__social">
          <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label">
            <i :class="s.icon"></i>
          </a>
        </div>
      </div>

      <div class="footer__col">
        <h4>Tautan Cepat</h4>
        <ul>
          <li v-for="item in nav" :key="item.to"><RouterLink :to="item.to">{{ item.label }}</RouterLink></li>
          <li><RouterLink to="/spmb">SPMB Online</RouterLink></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4>Kontak</h4>
        <ul class="footer__contact">
          <li><i class="fa-solid fa-location-dot"></i><span>{{ school.address }}</span></li>
          <li><i class="fa-solid fa-phone"></i><a :href="`tel:${school.phone.replace(/\s/g, '')}`">{{ school.phone }}</a></li>
          <li><i class="fa-brands fa-whatsapp"></i><a :href="`https://wa.me/${school.whatsapp}`" target="_blank" rel="noopener">{{ school.whatsappDisplay }}</a></li>
          <li><i class="fa-solid fa-envelope"></i><a :href="`mailto:${school.email}`">{{ school.email }}</a></li>
          <li><i class="fa-solid fa-clock"></i><span>{{ school.hours }}</span></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4>Lokasi</h4>
        <div class="footer__map">
          <iframe
            :src="school.mapEmbed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Lokasi sekolah"
          ></iframe>
        </div>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© {{ year }} {{ school.name }}. Seluruh hak cipta dilindungi.</p>
        <p class="footer__akr">Terakreditasi {{ school.accreditation }} · Bernaung di bawah JSIT Indonesia</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background:
    radial-gradient(800px 300px at 90% 0%, rgba(244, 169, 31, 0.12), transparent 60%),
    linear-gradient(180deg, var(--navy-800), var(--navy-900));
  color: rgba(255, 255, 255, 0.74);
}
.footer__grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1.4fr 1.3fr;
  gap: 42px;
  padding: 72px 22px 52px;
}
.footer__logo {
  height: 46px;
  background: #fff;
  padding: 8px 12px;
  border-radius: 12px;
  margin-bottom: 18px;
}
.footer__brand p { color: rgba(255, 255, 255, 0.7); max-width: 32ch; }
.footer__social { display: flex; gap: 0.7rem; margin-top: 18px; }
.footer__social a {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: background 0.2s ease, transform 0.2s ease, color 0.2s ease;
}
.footer__social a:hover { background: var(--gold-500); color: var(--navy-900); transform: translateY(-3px); }

.footer__col h4 { color: #fff; font-size: 1.1rem; margin-bottom: 1.1rem; }
.footer__col ul { display: flex; flex-direction: column; gap: 0.65rem; }
.footer__col a:hover { color: var(--gold-400); }

.footer__contact li {
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  line-height: 1.5;
}
.footer__contact i { color: var(--gold-400); margin-top: 0.25rem; width: 18px; flex-shrink: 0; }

.footer__map {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  height: 170px;
}
.footer__map iframe { width: 100%; height: 100%; border: 0; filter: grayscale(0.2) contrast(1.05); }

.footer__bottom { border-top: 1px solid rgba(255, 255, 255, 0.1); }
.footer__bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 22px;
  font-size: 0.86rem;
}
.footer__bottom p { margin: 0; }
.footer__akr { color: rgba(255, 255, 255, 0.55); }

@media (max-width: 900px) {
  .footer__grid { grid-template-columns: 1fr 1fr; gap: 34px; }
}
@media (max-width: 560px) {
  .footer__grid { grid-template-columns: 1fr; }
  .footer__bottom-inner { flex-direction: column; text-align: center; }
}
</style>
