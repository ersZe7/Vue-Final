<script setup>
import { useAuthStore } from '@/stores/auth'
const a = useAuthStore(); a.init()
</script>

<template>
  <header class="hdr glass">
    <div class="inner">
      <router-link to="/" class="brand"><b>MovieScope</b></router-link>

      <div class="capsule">
        <router-link to="/" class="cap">Popular</router-link>
        <router-link to="/favorites" class="cap">Favorites</router-link>
      </div>

      <div class="auth">
        <router-link v-if="!a.user" to="/auth" class="pill">Войти</router-link>
        <button v-else class="pill" @click="a.signOut()">Выйти</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hdr{
  position: sticky; top:0; z-index:20;
  border-bottom: 1px solid #1e1e26;
}

.glass{
  background: linear-gradient(180deg, rgba(18,18,22,.85), rgba(18,18,22,.55));
  backdrop-filter: saturate(1.2) blur(8px);
}
.inner{
  max-width:1200px;
  margin:0 auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:12px 20px;
}

.brand{
  display:flex;
  align-items:center;
  gap:8px;
  color:#fff;
  font-weight:800;
}

.capsule{
  display:flex;
  gap:6px;
  padding:4px;
  border-radius:999px;
  background:#14141a;
  border:1px solid #242432;
}

.cap{
  padding:8px 12px;
  border-radius:999px;
  color:#d6d6df;
  transition: background .15s ease, color .15s ease;
}

.cap:hover{
  color:#fff;
  background:#1e1e28
}

.cap.router-link-active{
  color:#111;
  font-weight:800;
  background: linear-gradient(180deg, #ffd761, #f5c518);
  box-shadow: 0 4px 14px rgba(245,197,24,.25);
}

.pill{
  padding:8px 12px;
  border-radius:999px;
  border:1px solid #2a2a33;
  background:#1a1a22;
  color:#ececf2;
  font-weight:700;
  cursor:pointer;
}

.pill:hover{
  box-shadow: inset 0 0 0 1px rgba(245,197,24,.35) }

</style>