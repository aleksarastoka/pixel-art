<template>
  <nav>
    <RouterLink :to="{ name: 'home' }">Home</RouterLink>
    <RouterLink :to="{ name: 'gallery' }">Gallery</RouterLink>
    <RouterLink :to="{ name: 'draw' }">New</RouterLink>
    <RouterLink :to="{ name: 'login' }">Login</RouterLink>
    <RouterLink :to="{ name: 'register' }">Register</RouterLink>
    <!-- Nema još autentifikacije, pa Logout za sada vraća na Home -->
    <RouterLink :to="{ name: 'home' }">Logout</RouterLink>
  </nav>
</template>

<script setup lang="ts">
  import { RouterLink } from 'vue-router'
</script>

<style scoped>
  nav {
    background-color: black;
    padding: 1rem;
    border-bottom: dotted 3px #FFCCBC;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  a {
    color: white;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
</style>