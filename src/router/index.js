// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import MovieDetail from '@/pages/MovieDetail.vue'
import Favorites from '@/pages/Favorites.vue'
import Auth from '@/pages/Auth.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Home },
        { path: '/movie/:id', component: MovieDetail, props: true },
        { path: '/favorites', component: Favorites, meta: { requireAuth: true } },
        { path: '/auth', component: Auth }
    ],
    scrollBehavior() {
        return { top: 0 }
    }
})

router.beforeEach(async (to) => {
    const a = useAuthStore()
    if (!a.ready) await a.init()

    if (to.meta.requireAuth && !a.user) {
        return { path: '/auth', query: { next: to.fullPath } }
    }
})

export default router