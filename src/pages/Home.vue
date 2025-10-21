<script setup>
import { onMounted, ref } from 'vue'
import MovieCard from '@/components/MovieCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import { useMoviesStore } from '@/stores/movies'  // ← ВАЖНО

const m = useMoviesStore()                        // ← ВАЖНО
const lastQuery = ref('')

onMounted(() => m.fetchPopular())

function doSearch(q) {
  lastQuery.value = q || ''
  q ? m.search(q) : m.fetchPopular()
}
</script>

<template>
  <div>
    <SearchBar @search="doSearch" />
    <p v-if="m.loading" style="color:#aaa">Loading...</p>
    <p v-if="m.error" style="color:#f66">{{ m.error }}</p>

    <div v-if="!m.loading && m.list.length" class="grid">
      <MovieCard v-for="mv in m.list" :key="mv.id" :movie="mv" />
    </div>

    <p v-if="!m.loading && !m.list.length && lastQuery" style="color:#aaa">
      Ничего не найдено по запросу “{{ lastQuery }}”.
    </p>
  </div>
</template>