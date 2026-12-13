import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { authStore } from './store/auth'
import './styles/global.css'

authStore.init()

createApp(App).use(router).mount('#app')
