<template>
  <!-- minijatura crteza: isti raspored kao na platnu (kolona po kolona) -->
  <div class="thumb">
    <div class="column" v-for="(column, x) in pixels" :key="x">
      <div class="pixel" v-for="(color, y) in column" :key="y" :style="{ backgroundColor: color }"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    pixels: string[][] // picture_data sa servera
  }>()
</script>

<style scoped>
  .thumb {
    display: flex;
    width: 120px;
    height: 120px;
    border: solid 1px #FFCCBC;
  }

  .column {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .pixel {
    flex: 1;
  }
</style>
