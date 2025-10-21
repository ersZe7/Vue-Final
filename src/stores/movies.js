import { defineStore } from 'pinia'
import { getPopular, searchMovies } from '@/api/tmdb.js' // убедись, что файл существует

export const useMoviesStore = defineStore('movies', {
    state: () => ({
        list: [],
        loading: false,
        error: ''
    }),
    actions: {
        async fetchPopular(page = 1) {
            try {
                this.loading = true
                this.error = ''
                const { data } = await getPopular(page)
                this.list = data?.results ?? []
            } catch (e) {
                this.error = e?.message || 'Ошибка загрузки'
            } finally {
                this.loading = false
            }
        },
        async search(q, page = 1) {
            if (!q) return this.fetchPopular(page)
            try {
                this.loading = true
                this.error = ''
                const { data } = await searchMovies(q, page)
                this.list = data?.results ?? []
            } catch (e) {
                this.error = e?.message || 'Ошибка поиска'
            } finally {
                this.loading = false
            }
        }
    }
})