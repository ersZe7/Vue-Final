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
        { path: '/favorites', component: Favorites },
        { path: '/auth', component: Auth }
    ],
    scrollBehavior: () => ({ top: 0 })
})

router.beforeEach(async () => {
    const a = useAuthStore()
    if (!a.ready) await a.init()
})

export default router