import { openLightbox } from '@/composables/lightbox.js'

// Directive v-lightbox: membuat sebuah <img> (atau elemen berisi <img>) dapat diklik
// untuk ditampilkan besar dalam modal. Sumber gambar besar bisa dioverride lewat
// nilai directive: v-lightbox="'/path/besar.jpg'".
export default {
  mounted(el, binding) {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img')
    el.style.cursor = 'zoom-in'
    el._lightboxHandler = (e) => {
      e.preventDefault()
      const src = binding.value || (img && (img.currentSrc || img.src))
      const alt = (img && img.alt) || ''
      if (src) openLightbox(src, alt)
    }
    el.addEventListener('click', el._lightboxHandler)
  },
  unmounted(el) {
    if (el._lightboxHandler) el.removeEventListener('click', el._lightboxHandler)
  },
}
