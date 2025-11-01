import { createApp } from 'vue'
import { createPinia } from 'pinia'

// import './assets/main.css'
import './assets/style.css'

import App from './App.vue'
import router from './router'
import 'nprogress/nprogress.css'

const app = createApp(App)
import { inject } from '@vercel/analytics'
inject()
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.mount('#app')
