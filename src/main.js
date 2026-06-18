import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.css'
import revealDirective from './directives/reveal.js'
import lightboxDirective from './directives/lightbox.js'

const app = createApp(App)
app.directive('reveal', revealDirective)
app.directive('lightbox', lightboxDirective)
app.use(router)
app.mount('#app')
