<script setup>
import { ref } from 'vue'
const q = ref('')
const emit = defineEmits(['search'])
const submit = () => emit('search', q.value.trim())
</script>

<template>
  <form @submit.prevent="submit" class="search">
    <input v-model="q" placeholder="Найти фильм..." />
    <button>Поиск</button>
  </form>
</template>

<style scoped>
.search{
  display:flex;
  gap:10px;
  margin:12px 0
}

input{
  flex:1;
  padding:12px 14px;
  border-radius:12px;
  border:1px solid #2a2a33;
  background: rgba(24,24,30,.75);
  color:#f2f2f6;
  outline:none;
  box-shadow: 0 1px 0 rgba(255,255,255,.02), inset 0 0 0 1px transparent;
}

button{
  padding:10px 14px;
  border-radius:12px;
  border:1px solid #3a2a00;
  background: linear-gradient(180deg, #ffd761, #f5c518);
  color:#111;
  font-weight:800;
  cursor:pointer;
}

button:hover{
  transform: translateY(-1px)
}
</style>