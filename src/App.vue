<template>
  <Navbar />

  <div class="content">
    <!-- :key je cela adresa: kad se ona promeni (npr. /gallery?page=2 ili /draw/:id),
         stranica se napravi iznova i u onMounted ponovo ucita svoje podatke -->
    <RouterView :key="$route.fullPath" />
  </div>

  <!-- jedno mesto za sva obavestenja o uspehu ili gresci (Notify Store) -->
  <v-snackbar v-model="notifyStore.show" :color="notifyStore.color" :timeout="3000">
    {{ notifyStore.text }}
  </v-snackbar>
</template>

<script setup lang="ts"> // setup funkcija -> sve ovde definisano je automatski vidljivo u komponenti
  import { RouterView } from 'vue-router'
  import Navbar from '@/components/Navbar.vue'
  import { useNotifyStore } from '@/stores/NotifyStore'

  const notifyStore = useNotifyStore()
</script>

<style>
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: black;
    color: #FBE9E7;
    font-family: sans-serif;
  }

  /* Vuetify resetuje margine, pa naslove i pasuse vracamo rucno */
  h1 {
    font-size: 2rem;
    margin: 0.5rem 0 1rem;
  }

  p {
    margin: 0.5rem 0;
  }

  #app {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .content {
    padding: 1rem;
    max-width: 100%;
  }
</style>
