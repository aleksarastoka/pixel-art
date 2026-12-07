<template>
  <div class="canvas" @mouseleave="stop">
    <div class="row" v-for="(row, r) in store.pixels" :key="r">
      <div
        class="pixel"
        v-for="(pixelColor, c) in row"
        :key="c"
        :style="{ backgroundColor: pixelColor }"
        @mousedown.left="start(r, c)"
        @mouseenter="move($event, r, c)"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useCanvasStore } from '@/stores/canvas'

  const store = useCanvasStore()

  let last: { r: number, c: number } | null = null

  const start = (r: number, c: number) => {
    store.paint(r, c)
    last = { r, c }
  }

  const move = (event: MouseEvent, r: number, c: number) => {
    if (event.buttons !== 1) {
      last = null
      return
    }
    if (last) {
      store.paintLine(last.r, last.c, r, c)
    } else {
      store.paint(r, c)
    }
    last = { r, c }
  }

  const stop = () => {
    last = null
  }
</script>

<style scoped>

  .canvas {
    display: flex;
    flex-direction: column;
    border: solid 2px #FFCCBC;
    user-select: none;
    cursor: crosshair;
  }

  .row {
    display: flex;         
  }

  .pixel {
    width: 16px;
    height: 16px;
    border: solid 1px #e0e0e0; 
  }

</style>
