import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App) // napravi aplikaciju, App.vue joj je koren

app.use(createPinia()) // ukljuci plugine
app.use(router)

app.mount('#app') // iscrtaj je u <div id="app">