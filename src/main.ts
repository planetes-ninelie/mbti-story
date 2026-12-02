import { createApp } from 'vue'
import App from '@/App.vue'
import { i18n } from '@/locale'
import { router } from '@/router'
import { pinia } from '@/stores'
import '@/assets/main.css'

createApp(App).use(pinia).use(i18n).use(router).mount('#app')
