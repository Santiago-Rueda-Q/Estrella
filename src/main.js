import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// PrimeVue sin CSS (funciona siempre)
import PrimeVue from 'primevue/config'
import Rating from 'primevue/rating'

const app = createApp(App)

app.use(PrimeVue)
app.component('Rating', Rating)

app.mount('#app')