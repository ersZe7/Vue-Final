<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter, useRoute } from 'vue-router'
const a = useAuthStore(); a.init()

const email = ref('');
const password = ref('');
const err = ref('');
const ok = ref('');
const router = useRouter();
const route = useRoute();

async function login(){
  try{
    err.value='';
    await a.signIn(email.value,password.value);
    router.push(route.query.next || '/')
  }
  catch(e){
    err.value=e.message
  }
}

async function signup(){
  try{
    err.value='';
    await a.signUp(email.value,password.value);
    ok.value='Проверьте почту (если включено подтверждение)'
  }
  catch(e){
    err.value=e.message
  }
}

async function logout(){
  await a.signOut() }
</script>

<template>
  <div class="box">
    <h1>Вход / Регистрация</h1>
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Пароль" />
    <div class="row">
      <button @click="login">Войти</button>
      <button @click="signup">Регистрация</button>
      <button v-if="a.user" @click="logout">Выйти</button>
    </div>
    <p v-if="ok" class="ok">{{ ok }}</p>
    <p v-if="err" class="err">{{ err }}</p>
    <p v-if="a.user">Вы вошли как <b>{{ a.user.email }}</b></p>
  </div>
</template>

<style scoped>
.box{
  max-width:360px;
  margin:40px auto;
  padding:16px;
  border:1px solid #333;
  border-radius:12px;
  background:#111;
  color:#fff
}

input{
  width:100%;
  margin:8px 0;
  padding:8px;
  background:#222;
  border:1px solid #333;
  border-radius:8px;
  color:#fff
}

.row{
  display:flex;
  gap:8px;
  flex-wrap:wrap
}

button{
  padding:8px 12px;
  border-radius:8px;
  border:1px solid #444;
  background:#f5c518;
  color:#111;
  font-weight:700;
  cursor:pointer
}

.ok{
  color:#9f9
}

.err{
  color:#f66
}
</style>