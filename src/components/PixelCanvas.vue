<template>
  <div class="canvas" @mouseup="stop" @mouseleave="stop">
    <div class="column" v-for="(column, x) in canvasStore.pixels" :key="x">
      <div
        class="pixel"
        v-for="(pixelColor, y) in column"
        :key="y"
        :style="{ backgroundColor: pixelColor, width: pixelSize, height: pixelSize }"
        @mousedown.left="start(x, y)"
        @mouseenter="move(x, y)"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useCanvasStore } from '@/stores/CanvasStore'

  const canvasStore = useCanvasStore()

  const pixelSize = computed(() => Math.floor(384 / canvasStore.size) + 'px')

  let last: { x: number, y: number } | null = null

  function start(x: number, y: number) {
    canvasStore.paint(x, y)
    last = { x, y }
  }

  function move(x: number, y: number) {
    if (last) {
      canvasStore.paintLine(last.x, last.y, x, y)
      last = { x, y }
    }
  }

  function stop() {
    last = null
  }
</script>

<style scoped>
  .canvas {
    display: flex;
    border: solid 2px #FFCCBC;
    user-select: none;
    cursor: crosshair;
  }

  .column {
    display: flex;
    flex-direction: column;
  }

  .pixel {
    border: solid 1px #e0e0e0;
  }
</style>
