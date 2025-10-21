<script setup>
import Header from '@/components/Header.vue'
</script>

<template>
  <div class="app">
    <Header />
    <main class="container">
      <router-view v-slot= "{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
      </router-view>
    </main>
  </div>
</template>

<style>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;
}

body{
  background: #0f0f0f;
  color: #eee;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial;
}

a {
  color: #f5c518;
  text-decoration: none;
}
</style>