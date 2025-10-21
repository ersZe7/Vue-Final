<script setup>
import{imgUrl} from "@/api/tmdb.js";
import{useFavsStore} from "@/stores/favs.js";
const props = defineProps({movie: {type: Object, required: true}});
const favs = useFavsStore();
</script>



<template>
  <div class="card">
    <router-link :to="'/movie/${movie.id}'">
      <img :src="imgUrl(movie.poster_path)" alt="movie.title" loading="lazy">
      </router-link>
    <div class="body">
      <h3 class="title" :title="movie.title">{{movie.title}}</h3>
      <div class="row">
        <span>star {{ Number(movie.vote_average).toFixed(1) }}</span>
        <button class="btn" @click="favs.toggle(movie.id)">
          {{ favs.has(movie.id) ? '- В избранном' : + 'В избранное' }}
        </button>
      </div>
    </div>
  </div>
</template>


<style scoped>
.card {
  width: 180%;
  border-radius: 10px;
  display: block;
}

.title{
  font-size: 14px;
  margin: 6px 0;
  line-height: 1.2;
  color: #fff;
}

.row{
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn{
  font-size: 14px;
}

</style>