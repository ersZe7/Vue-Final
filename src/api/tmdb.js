import axios from 'axios'

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    params: { api_key: import.meta.env.VITE_TMDB_KEY, language: 'ru-RU' }
})

export const getPopular   = (page=1) => api.get('/movie/popular', { params:{ page } })
export const searchMovies = (q,p=1)   => api.get('/search/movie', { params:{ query:q, page:p } })
export const getMovie     = (id)      => api.get(`/movie/${id}`)
export const getSimilar   = (id)      => api.get(`/movie/${id}/similar`)

export const imgUrl = (path, size='w342') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : ''