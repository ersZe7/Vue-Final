import { defineStore } from 'pinia'
import { getPopular, searchMovies, getMovie, getSimilar } from '@/api/tmdb'

export const useMoviesStore = defineStore('movies', {
    state: () => ({ list: [], loading:false, error:'', current:null, similar:[] }),
    actions: {
        async fetchPopular(page=1){
            try{ this.loading=true; this.error=''
                const { data } = await getPopular(page)
                this.list = data?.results ?? []
            }catch(e){ this.error = e?.message || 'Ошибка загрузки' }
            finally{ this.loading=false }
        },
        async search(q,p=1){
            if(!q) return this.fetchPopular(p)
            try{ this.loading=true; this.error=''
                const { data } = await searchMovies(q,p)
                this.list = data?.results ?? []
            }catch(e){ this.error = e?.message || 'Ошибка поиска' }
            finally{ this.loading=false }
        },
        async fetchMovie(id){
            try{ this.loading=true; this.error=''
                const [m,s] = await Promise.all([getMovie(id), getSimilar(id)])
                this.current = m.data; this.similar = s.data.results
            }catch(e){ this.error = e?.message || 'Ошибка' }
            finally{ this.loading=false }
        }
    }
})