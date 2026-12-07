<template>
  <h1>Slika #{{ route.params.id }}</h1>
</template>

<script setup lang="ts">
  import { useRoute } from 'vue-router'

  const route = useRoute()
</script>
