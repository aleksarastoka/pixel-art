<template>
  <!-- minijatura: CSS grid sa n x n celija, popunjava se red po red -->
  <div class="thumb" :style="{ gridTemplateColumns: `repeat(${rows.length}, 1fr)`, gridTemplateRows: `repeat(${rows.length}, 1fr)` }">
    <template v-for="(row, r) in rows" :key="r">
      <div v-for="(cellColor, c) in row" :key="c" :style="{ backgroundColor: cellColor }"></div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { transpose } from '@/stores/canvas'

  const props = defineProps<{
    data: string[][] // picture_data sa servera, po kolonama
  }>()

  // isto kao za platno: kolone -> redovi
  const rows = computed(() => transpose(props.data))
</script>

<style scoped>
  .thumb {
    display: grid;
    width: 120px;
    height: 120px;
    border: solid 1px #FFCCBC;
  }
</style>
