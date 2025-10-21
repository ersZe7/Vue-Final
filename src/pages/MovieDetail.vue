<script setup>
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMoviesStore } from '@/stores/movies'
import { imgUrl } from '@/api/tmdb'
import MovieCard from '@/components/MovieCard.vue'

const route = useRoute()
const m = useMoviesStore()
onMounted(() => m.fetchMovie(route.params.id))
const mv = computed(() => m.current)
</script>

<template>
  <div>
    <p v-if="m.loading" style="color:#aaa">Загрузка…</p>
    <p v-if="m.error" style="color:#f66">{{ m.error }}</p>

    <div v-if="mv" class="detail">
      <img :src="imgUrl(mv.poster_path,'w500')" :alt="mv.title" />
      <div class="info">
        <h1>{{ mv.title }}</h1>
        <p>{{ mv.overview }}</p>
        <p><b>Рейтинг:</b> ⭐ {{ Number(mv.vote_average).toFixed(1) }}</p>
        <p><b>Жанры:</b> {{ mv.genres?.map(g=>g.name).join(', ') }}</p>
      </div>
    </div>

    <h2 v-if="m.similar?.length">Похожие</h2>
    <div class="grid">
      <MovieCard v-for="s in m.similar" :key="s.id" :movie="s" />
    </div>
  </div>
</template>

<style scoped>
.detail{display:grid;grid-template-columns:300px 1fr;gap:20px;margin-bottom:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px}
img{border-radius:12px}
</style>