<template>
  <Navbar />

  <div class="content">
    <RouterView :key="$route.fullPath" />
  </div>

  <v-snackbar v-model="notifyStore.show" :color="notifyStore.color" :timeout="3000">
    {{ notifyStore.text }}
  </v-snackbar>
</template>

<script setup lang="ts">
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
