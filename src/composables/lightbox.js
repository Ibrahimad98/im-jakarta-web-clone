import { reactive } from 'vue'

// State global tunggal untuk modal/lightbox gambar.
export const lightboxState = reactive({
  open: false,
  src: '',
  alt: '',
})

export function openLightbox(src, alt = '') {
  lightboxState.src = src
  lightboxState.alt = alt
  lightboxState.open = true
  document.documentElement.style.overflow = 'hidden'
}

export function closeLightbox() {
  lightboxState.open = false
  document.documentElement.style.overflow = ''
}
