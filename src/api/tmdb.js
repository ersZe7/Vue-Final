// src/lib/api.js
import axios from 'axios'
import { createClient } from '@supabase/supabase-js'

// ==== TMDB axios-инстанс ====
export const tmdb = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    // если хочешь русские названия/описания — оставь language
    params: {
        api_key: import.meta.env.VITE_TMDB_API_KEY,
        language: 'ru-RU'
    }
})

// ==== TMDB методы ====
export const getPopular = (page = 1) =>
    tmdb.get('/movie/popular', { params: { page } })

export const searchMovies = (q, page = 1) =>
    tmdb.get('/search/movie', { params: { query: q, page } })

export const getMovie = (id) =>
    tmdb.get(`/movie/${id}`)

export const getSimilar = (id) =>
    tmdb.get(`/movie/${id}/similar`)

// helper для картинок TMDB
// path приходит вида "/abc123.jpg"
export const imgUrl = (path, size = 'w342') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : ''

// ==== Supabase ====
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)