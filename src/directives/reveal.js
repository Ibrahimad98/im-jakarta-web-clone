// Directive v-reveal: animasi muncul saat elemen masuk viewport.
// Dirancang tahan banting terhadap navigasi SPA + page transition:
//  1. Jika elemen sudah berada di viewport saat mount -> langsung tampil (rAF).
//  2. Sisanya diamati IntersectionObserver.
//  3. Fallback timer memastikan konten tidak pernah "tersangkut" tak terlihat.

const supported = typeof IntersectionObserver !== 'undefined'

const io = supported
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    )
  : null

function reveal(el) {
  el.classList.add('is-visible')
  if (io) io.unobserve(el)
  if (el._revealTimer) {
    clearTimeout(el._revealTimer)
    el._revealTimer = null
  }
}

function inViewport(el) {
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight || document.documentElement.clientHeight
  return r.top < vh * 0.95 && r.bottom > 0
}

export default {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value?.delay) el.style.transitionDelay = `${binding.value.delay}ms`

    if (!supported) {
      el.classList.add('is-visible')
      return
    }

    // Tampilkan segera bila sudah terlihat saat halaman dimuat/berpindah.
    requestAnimationFrame(() => {
      if (inViewport(el)) reveal(el)
    })

    io.observe(el)

    // Jaring pengaman: apa pun yang terjadi, konten muncul maksimal 900ms.
    el._revealTimer = setTimeout(() => reveal(el), 900)
  },
  unmounted(el) {
    if (io) io.unobserve(el)
    if (el._revealTimer) clearTimeout(el._revealTimer)
  },
}
