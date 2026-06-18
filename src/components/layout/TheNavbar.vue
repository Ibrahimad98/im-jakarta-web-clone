<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'
import { nav, school, social } from '@/data/site.js'

const { y } = useWindowScroll()
const open = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => (open.value = false)
)
</script>

<template>
  <header class="topbar">
    <div class="container topbar__inner">
      <div class="topbar__contacts">
        <a :href="`tel:${school.phone.replace(/\s/g, '')}`"><i class="fa-solid fa-phone"></i> {{ school.phone }}</a>
        <span class="sep">·</span>
        <span><i class="fa-solid fa-location-dot"></i> Pejaten Timur, Jakarta Selatan</span>
      </div>
      <div class="topbar__social">
        <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label">
          <i :class="s.icon"></i>
        </a>
      </div>
    </div>
  </header>

  <nav class="nav" :class="{ 'nav--scrolled': y > 24 }">
    <div class="container nav__inner">
      <RouterLink to="/" class="nav__brand" aria-label="Beranda">
        <img src="/assets/img/logo.png" :alt="school.name" />
      </RouterLink>

      <ul class="nav__links">
        <li v-for="item in nav" :key="item.to">
          <RouterLink :to="item.to" class="nav__link">{{ item.label }}</RouterLink>
        </li>
      </ul>

      <div class="nav__actions">
        <RouterLink to="/spmb" class="btn btn--primary nav__cta">
          <i class="fa-solid fa-graduation-cap"></i> Daftar SPMB
        </RouterLink>
        <button class="nav__toggle" :class="{ active: open }" @click="open = !open" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <!-- Mobile drawer -->
    <Transition name="drawer">
      <div v-if="open" class="drawer">
        <ul>
          <li v-for="item in nav" :key="item.to">
            <RouterLink :to="item.to" @click="open = false">{{ item.label }}</RouterLink>
          </li>
        </ul>
        <RouterLink to="/spmb" class="btn btn--primary" @click="open = false">
          <i class="fa-solid fa-graduation-cap"></i> Daftar SPMB
        </RouterLink>
        <div class="drawer__social">
          <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" :aria-label="s.label">
            <i :class="s.icon"></i>
          </a>
        </div>
      </div>
    </Transition>
  </nav>
  <div v-if="open" class="drawer__backdrop" @click="open = false"></div>
</template>

<style scoped>
/* Top bar */
.topbar {
  background: var(--navy-900);
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.82rem;
}
.topbar__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 38px;
}
.topbar__contacts {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.topbar__contacts i { color: var(--gold-400); margin-right: 0.3rem; }
.topbar__contacts a:hover { color: #fff; }
.topbar .sep { opacity: 0.4; }
.topbar__social { display: flex; gap: 0.9rem; }
.topbar__social a:hover { color: var(--gold-400); }

/* Nav */
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: saturate(160%) blur(12px);
  border-bottom: 1px solid var(--line);
  transition: box-shadow 0.3s ease, background 0.3s ease;
}
.nav--scrolled { box-shadow: var(--shadow-sm); }
.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--nav-h);
  gap: 1rem;
}
.nav__brand img { height: 42px; width: auto; }

.nav__links {
  display: flex;
  gap: 0.3rem;
  margin-left: auto;
}
.nav__link {
  position: relative;
  display: block;
  padding: 0.55rem 0.85rem;
  font-weight: 600;
  font-size: 0.94rem;
  color: var(--slate);
  border-radius: 10px;
  transition: color 0.2s ease, background 0.2s ease;
}
.nav__link:hover { color: var(--navy-700); background: var(--soft); }
.nav__link.router-link-active { color: var(--navy-700); }
.nav__link.router-link-active::after {
  content: '';
  position: absolute;
  left: 0.85rem;
  right: 0.85rem;
  bottom: 0.15rem;
  height: 2px;
  border-radius: 2px;
  background: var(--gold-500);
}

.nav__actions { display: flex; align-items: center; gap: 0.8rem; }
.nav__cta { padding: 0.62rem 1.15rem; font-size: 0.88rem; }

.nav__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  padding: 6px;
}
.nav__toggle span {
  width: 24px;
  height: 2px;
  background: var(--navy-800);
  border-radius: 2px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.nav__toggle.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav__toggle.active span:nth-child(2) { opacity: 0; }
.nav__toggle.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Drawer */
.drawer {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #fff;
  border-bottom: 1px solid var(--line);
  padding: 18px 22px 26px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.drawer ul { display: flex; flex-direction: column; }
.drawer li a {
  display: block;
  padding: 0.8rem 0.4rem;
  font-weight: 600;
  color: var(--slate);
  border-bottom: 1px solid var(--line);
}
.drawer li a.router-link-active { color: var(--navy-700); }
.drawer__social { display: flex; gap: 1.1rem; font-size: 1.15rem; color: var(--navy-700); padding-top: 4px; }
.drawer__backdrop {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(19, 26, 74, 0.35);
}

.drawer-enter-active, .drawer-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; transform: translateY(-8px); }

@media (max-width: 1024px) {
  .nav__links { display: none; }
  .nav__toggle { display: flex; }
}
@media (max-width: 560px) {
  .topbar__contacts span:last-child { display: none; }
  .nav__cta span { display: none; }
}
</style>
