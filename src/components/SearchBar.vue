<script setup>
import { ref } from 'vue';
import Favorites from "@/pages/Favorites.vue";
const q = ref('')
const emit = defineEmits(['search'])
function onSumbit(){
  emit('search', q.value.trim())
}
</script>


<template>
  <form @submit.prevent = "onSumbit" class = "search">
    <input v-model="q" placeholder="Найти фильм..."/>
    <button>Поиск</button>
  </form>
</template>


<style scoped>
.search {
  display: flex;
  gap: 8px;
  margin: 12px 0;
}

input{
  flex: 1;
  padding: 8px 12px;
  border-radius: 4px;
  border:1px solid #444;
  background: #f5c518;
  color: #111;
  font-weight: 700;
}
</style>