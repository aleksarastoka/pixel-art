import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Gallery from '@/views/Gallery.vue'
import Picture from '@/views/Picture.vue'
import Draw from '@/views/Draw.vue'
import NotFound from '@/views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/login', name: 'login', component: Login },
    { path: '/register', name: 'register', component: Register },
    { path: '/gallery', name: 'gallery', component: Gallery },
    { path: '/gallery/:id', name: 'picture', component: Picture },
    { path: '/draw', name: 'draw', component: Draw },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
})

export default router
