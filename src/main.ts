import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './router'

const redirect = new URLSearchParams(window.location.search).get('redirect')
if (redirect) {
  const target = `${import.meta.env.BASE_URL}${redirect.replace(/^\/+/, '')}`
  window.history.replaceState(null, '', target)
}

createApp(App).use(router).mount('#app')
