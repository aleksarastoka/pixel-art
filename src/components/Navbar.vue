<template>
  <nav>
    <RouterLink :to="{ name: 'home' }">Home</RouterLink>
    <RouterLink :to="{ name: 'gallery' }">Gallery</RouterLink>
    <RouterLink :to="{ name: 'draw' }">New</RouterLink>

    <span class="spacer"></span>

    <!-- sta se vidi u meniju zavisi od toga da li je korisnik prijavljen (Auth Store) -->
    <template v-if="authStore.isLoggedIn">
      <span class="username">{{ authStore.username }}</span>
      <RouterLink :to="{ name: 'gallery', query: { author: authStore.userId } }">My Gallery</RouterLink>
      <button @click="logout">Logout</button>
    </template>
    <template v-else>
      <RouterLink :to="{ name: 'login' }">Login</RouterLink>
      <RouterLink :to="{ name: 'register' }">Register</RouterLink>
    </template>
  </nav>
</template>

<script setup lang="ts">
  import { RouterLink, useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/AuthStore'
  import { useNotifyStore } from '@/stores/NotifyStore'

  const router = useRouter()
  const authStore = useAuthStore()
  const notifyStore = useNotifyStore()

  function logout() {
    authStore.logout()
    notifyStore.success('Uspešna odjava.')
    router.push({ name: 'home' })
  }
</script>

<style scoped>
  nav {
    background-color: black;
    padding: 1rem;
    border-bottom: dotted 3px #FFCCBC;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  .spacer {
    flex: 1;
  }

  a,
  button {
    color: white;
    text-decoration: none;
    font: inherit;
    cursor: pointer;
  }

  a:hover,
  button:hover {
    text-decoration: underline;
  }

  .username {
    color: #FF8A65;
  }
</style>
