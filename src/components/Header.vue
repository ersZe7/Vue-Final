<script setup>
import {useAuthStore} from "@/stores/auth.js";
const a = useAuthStore(); a.init()
</script>


<template>
  <header class="hdr">
    <router-link class="logo" to="/">MovieScope</router-link>
    <nav class="nav">
      <router-link to="/">Popular</router-link>
      <router-link to="/favorites">Favorites</router-link>
      <router-link v-if="!a.user" to="/auth">Войти</router-link>
      <button v-else @click="a.signOut()">Выйти</button>
    </nav>
  </header>
</template>


<style scoped>
.hdr{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #222;
  background: #111;
}

.logo {
  color: #fff;
  text-decoration: none;
  font-weight: 800;
}

.nav a, .nav button {
  margin-left: 12px;
  color: #f5c518;
  background: transparent;
  border: none;
  cursor: pointer;

}


</style>