<template>
  <h1>Crtanje</h1>
  <div class="draw">
    <ToolPanel />
    <PixelCanvas />
  </div>
</template>

<script setup lang="ts">
  import ToolPanel from '@/components/ToolPanel.vue'
  import PixelCanvas from '@/components/PixelCanvas.vue'
</script> 

<style scoped>

  .draw {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: flex-start;
  }

</style>
