<script setup>
import { onMounted } from 'vue'
import { useMoviesStore } from '@/stores/movies'
import SearchBar from '@/components/SearchBar.vue'
import MovieCard from '@/components/MovieCard.vue'

const m = useMoviesStore()
onMounted(() => m.fetchPopular())
const doSearch = (q) => q ? m.search(q) : m.fetchPopular()
</script>

<template>
  <div>
    <SearchBar @search="doSearch" />
    <p v-if="m.loading" style="color:#aaa">Загрузка…</p>
    <p v-if="m.error" style="color:#f66">{{ m.error }}</p>

    <div v-if="!m.loading && m.list?.length" class="grid">
      <MovieCard v-for="mv in m.list" :key="mv.id" :movie="mv" />
    </div>
  </div>
</template>

<style scoped>
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;margin-top:16px}
</style>