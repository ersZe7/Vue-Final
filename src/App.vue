<script setup>
import Header from '@/components/Header.vue'
</script>

<template>
  <div class="app">
    <Header />
    <main class="container">
      <router-view v-slot="{ Component }">
        <component :is="Component || 'div'" :key="$route.fullPath" />
      </router-view>
    </main>
  </div>
</template>

<style>
.container { max-width:1100px; margin:0 auto; padding:16px; }
</style>