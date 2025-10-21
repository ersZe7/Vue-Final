<script setup>
import { useRouter, useRoute } from "vue-router";
import {ref} from "vue";
import {useAuthStore} from "@/stores/auth.js";

const a = useAuthStore(); a.init()
const email = ref("");
const password = ref("");
const err = ref("");
const router = useRouter();
const route = useRoute();

async function login() {
  try {
    err.value = '';
    await a.signIn(email.value, password.value)
    router.push(route.query.next || '/');
  }
  catch (e){
    err.value = e.message;
  }
}

async function signup() {
  try{
    err.value = '';
    await a.signUp(email.value, password.value)
  }
  catch (e){
    err.value = e.message;
  }
}
</script>


<template>
  <div class = "box">
    <h1>Вход/Регистрация</h1>
    <input v-model = "email" placeholder="email" />
    <input v-model = "password" placeholder="password" />
    <div class = "row">
      <button @click = "login">Войти</button>
      <button @click = "signup">Регистрация</button>
    </div>
    <p v-if="err" style="color:#f66">{{err}}</p>
  </div>
</template>

<style scoped>

.box{
  max-width: 360px;
  margin: 40px;
}

</style>