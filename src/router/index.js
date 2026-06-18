import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import TeachersView from '@/views/TeachersView.vue'
import EventsView from '@/views/EventsView.vue'
import NewsView from '@/views/NewsView.vue'
import NewsDetailView from '@/views/NewsDetailView.vue'
import GalleryView from '@/views/GalleryView.vue'
import GalleryAlbumView from '@/views/GalleryAlbumView.vue'
import AchievementsView from '@/views/AchievementsView.vue'
import SpmbView from '@/views/SpmbView.vue'
import FaqView from '@/views/FaqView.vue'
import ContactView from '@/views/ContactView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Beranda' } },
  { path: '/profil', name: 'about', component: AboutView, meta: { title: 'Profil Sekolah' } },
  { path: '/tenaga-pendidik', name: 'teachers', component: TeachersView, meta: { title: 'Tenaga Pendidik' } },
  { path: '/kegiatan', name: 'events', component: EventsView, meta: { title: 'Kegiatan' } },
  { path: '/artikel', name: 'news', component: NewsView, meta: { title: 'Artikel & Berita' } },
  { path: '/artikel/:slug', name: 'news-detail', component: NewsDetailView, meta: { title: 'Artikel' } },
  { path: '/galeri', name: 'gallery', component: GalleryView, meta: { title: 'Galeri' } },
  { path: '/galeri/:slug', name: 'gallery-album', component: GalleryAlbumView, meta: { title: 'Album Galeri' } },
  { path: '/prestasi', name: 'achievements', component: AchievementsView, meta: { title: 'Prestasi Siswa' } },
  { path: '/spmb', name: 'spmb', component: SpmbView, meta: { title: 'SPMB Online' } },
  { path: '/faq', name: 'faq', component: FaqView, meta: { title: 'FAQ' } },
  { path: '/kontak', name: 'contact', component: ContactView, meta: { title: 'Kontak' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Halaman Tidak Ditemukan' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 90 }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const base = 'SDIT Insan Mandiri Jakarta'
  document.title = to.meta?.title ? `${to.meta.title} — ${base}` : base
})

export default router
