<template>
  <nav>
    <RouterLink :to="{ name: 'home' }">Home</RouterLink>
    <RouterLink :to="{ name: 'gallery' }">Gallery</RouterLink>
    <RouterLink :to="{ name: 'draw' }">New</RouterLink>

    <span class="spacer"></span>

    <!-- vidljivost linkova zavisi od auth store-a -->
    <template v-if="auth.isLoggedIn">
      <span class="user">{{ auth.username }}</span>
      <RouterLink :to="{ name: 'gallery', query: { author: auth.userId } }">My Gallery</RouterLink>
      <button class="link" @click="logout">Logout</button>
    </template>
    <template v-else>
      <RouterLink :to="{ name: 'login' }">Login</RouterLink>
      <RouterLink :to="{ name: 'register' }">Register</RouterLink>
    </template>
  </nav>
</template>

<script setup lang="ts">
  import { RouterLink, useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'
  import { useNotifyStore } from '@/stores/notify'

  const auth = useAuthStore()
  const notify = useNotifyStore()
  const router = useRouter()

  function logout() {
    auth.logout()
    notify.success('Odjavljen si.')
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
  .link {
    color: white;
    text-decoration: none;
    font: inherit;
    cursor: pointer;
  }

  a:hover,
  .link:hover {
    text-decoration: underline;
  }

  .user {
    color: #FF8A65;
  }
</style>
