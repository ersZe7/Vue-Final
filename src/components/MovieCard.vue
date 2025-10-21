<script setup>
import { imgUrl } from '@/api/tmdb'
import { useFavsStore } from '@/stores/favs'
const props = defineProps({ movie: { type:Object, required:true } })
const favs = useFavsStore()
const rating = () => Number(props.movie?.vote_average ?? 0).toFixed(1)
</script>

<template>
  <div class="card">
    <router-link :to="`/movie/${movie.id}`">
      <img v-if="movie.poster_path" :src="imgUrl(movie.poster_path)" :alt="movie.title" loading="lazy" />
      <div v-else class="noimg">No image</div>
    </router-link>
    <div class="info">
      <h3 class="title">{{ movie.title }}</h3>
      <div class="row">
        <span>⭐ {{ rating() }}</span>
        <button class="btn" @click="favs.toggle(movie.id)">
          {{ favs.has(movie.id) ? '− В избранном' : '+ В избранное' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card{
  background:#111;
  border-radius:12px;
  padding:10px;
  color:#fff;
  text-align:center;
  transition:transform .2s
}

.card:hover{
  transform:scale(1.03)
}

img{width:100%;
  border-radius:10px;
  display:block
}

.noimg{
  width:100%;
  height:260px;
  background:#222;
  border-radius:10px;
  display:flex;
  align-items:center;
  justify-content:center;
  color:#888
}

.title{
  font-size:14px;
  margin:8px 0;
  line-height:1.2
}

.row{
  display:flex;
  justify-content:space-between;
  align-items:center
}

.btn{
  font-size:12px;
  padding:6px 10px;
  border:none;
  border-radius:8px;
  background:#f5c518;
  color:#111;
  cursor:pointer
}
</style>