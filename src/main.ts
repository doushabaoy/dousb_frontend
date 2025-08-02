import { createPinia } from 'pinia'
import Vant from 'vant'
import 'vant/es/toast/style'
import 'vant/lib/index.css'
import { createApp } from 'vue'
import App from './App.vue'
import './assets/common.css'
import router from './router'
const app = createApp(App)

app.use(createPinia())
app.use(router)

// app.use(Button)
app.use(Vant)
app.mount('#app')
