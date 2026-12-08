<template>
  <Navbar />
  <div class="content">
    <RouterView />
  </div>

  <!-- jedno mesto za sva obavestenja (uspeh / greska) -->
  <v-snackbar v-model="notify.show" :color="notify.color" :timeout="3000" location="bottom">
    {{ notify.text }}
  </v-snackbar>
</template>

<script setup lang="ts"> // setup funkcija -> sve ovde definisano je automatski vidljivo u komponenti
  import { RouterView } from 'vue-router'
  import Navbar from '@/components/Navbar.vue'
  import { useNotifyStore } from '@/stores/notify'

  const notify = useNotifyStore()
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
