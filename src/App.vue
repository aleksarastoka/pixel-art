<template>
  <Navbar />
  <div class="content">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
  import { RouterView } from 'vue-router'
  import Navbar from '@/components/Navbar.vue'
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
