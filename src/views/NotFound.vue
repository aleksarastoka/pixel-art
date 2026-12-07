<template>
  <h1>404</h1>
  <p>Stranica ne postoji.</p>
  <RouterLink :to="{ name: 'home' }">Nazad na početnu</RouterLink>
</template>

<script setup lang="ts">
  import { RouterLink } from 'vue-router'
</script>

<style scoped>

  a {
    color: #FF8A65;
  }

</style>
