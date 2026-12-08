<template>
  <!-- platno se crta kolona po kolona, jer su pikseli u store-u kao u API-ju: pixels[x][y] -->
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

  // platno je uvek oko 384px: sto je manje piksela, to je svaki piksel veci
  const pixelSize = computed(() => Math.floor(384 / canvasStore.size) + 'px')

  // poslednji obojeni piksel dok je levi taster pritisnut (null = trenutno ne crtamo)
  let last: { x: number, y: number } | null = null

  // pritisak levog tastera boji piksel i pocinje crtanje
  function start(x: number, y: number) {
    canvasStore.paint(x, y)
    last = { x, y }
  }

  // mis je presao na drugi piksel: ako crtamo, bojimo liniju od poslednjeg piksela do ovog
  function move(x: number, y: number) {
    if (last) {
      canvasStore.paintLine(last.x, last.y, x, y)
      last = { x, y }
    }
  }

  // taster je pusten ili je mis izasao sa platna: crtanje je gotovo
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
