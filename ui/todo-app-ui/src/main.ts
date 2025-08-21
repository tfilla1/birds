import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

// import api from './plugins/api'
// import axios from 'axios'
// import axios from './plugins/axios'

import BaseInput from './components/BaseInput.vue'
import "@/plugins/vee-validate";
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)


app.component('BaseInput', BaseInput)

// app.use(api, { baseUrl: 'http://localhost:5111' })
// app.use(axios, { baseUrl: 'http://localhost:5111' })
// const api = axios.create({
//     baseURL: import.meta.env.VITE_API_URI,
// })
// app.use(api)
app.mount('#app')
