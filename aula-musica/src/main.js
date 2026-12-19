import { createApp } from 'vue'
import './styles/main.css'
import App from './App.vue'
import { router } from './router.js'
import { aparece } from './aparecer.js'

createApp(App).use(router).directive('aparece', aparece).mount('#app')
