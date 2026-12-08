<template>
  <aside class="panel">
    <h3>Alati</h3>
    <button :class="{ active: canvasStore.tool === 'pencil' }" @click="canvasStore.tool = 'pencil'">
      Olovka
    </button>
    <button :class="{ active: canvasStore.tool === 'eraser' }" @click="canvasStore.tool = 'eraser'">
      Gumica
    </button>

    <h3><label for="color">Boja</label></h3>
    <input id="color" type="color" v-model="canvasStore.color" />
    <span class="hint">{{ canvasStore.color }}</span>

    <h3><label for="size">Veličina</label></h3>
    <!-- @change, a ne v-model: velicina se menja tek kad se unos potvrdi (Enter ili klik van polja).
         Sa v-model bi se, dok kucas "20", platno prvo smanjilo na 2x2 i obrisalo crtez. -->
    <input
      id="size"
      type="number"
      :min="MIN_SIZE"
      :max="MAX_SIZE"
      :value="canvasStore.size"
      @change="changeSize"
    />
    <span class="hint">od {{ MIN_SIZE }} do {{ MAX_SIZE }}</span>
  </aside>
</template>

<script setup lang="ts">
  import { useCanvasStore, MIN_SIZE, MAX_SIZE } from '@/stores/CanvasStore'

  const canvasStore = useCanvasStore()

  function changeSize(event: Event) {
    const input = event.target as HTMLInputElement
    // prazno polje (ili nesto sto nije broj) ne menja velicinu
    if (input.value !== '') {
      canvasStore.resize(Number(input.value))
    }
    input.value = String(canvasStore.size) // npr. upisano 50 -> u polju pise stvarna velicina 24
  }
</script>

<style scoped>
  .panel {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    width: 10rem;
    border: solid 2px #FFCCBC;
    border-radius: 10px;
  }

  h3 {
    margin: 0;
    color: #FF8A65;
  }

  button {
    background-color: black;
    color: white;
    padding: 0.5rem;
    border: solid 2px #FF8A65;
    border-radius: 5px;
    cursor: pointer;
  }

  .active {
    background-color: #FF8A65;
    color: black;
  }

  input[type="color"] {
    width: 100%;
    height: 2.5rem;
    border: none;
    background: none;
    cursor: pointer;
  }

  input[type="number"] {
    width: 100%;
    padding: 0.4rem;
    color: white;
    background-color: black;
    border: solid 2px #FF8A65;
    border-radius: 5px;
  }

  .hint {
    font-family: monospace;
  }
</style>
