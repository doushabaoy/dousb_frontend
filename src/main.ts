import { createPinia } from 'pinia'
import Vant from 'vant'
import 'vant/es/toast/style'
import 'vant/lib/index.css'
import { createApp } from 'vue'
import App from './App.vue'
import './assets/common.css'
import router from './router'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(Vant)
app.mount('#app')
