import { createApp } from 'vue'
import { Quasar } from 'quasar'
import quasarUserOptions from './quasar-user-options'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// Import your pages/components
import HomePage from './pages/HomePage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomePage
    }
  ]
})

const app = createApp(App)

app.use(Quasar, quasarUserOptions)
app.use(router)

app.mount('#app')