<template>
  <aside class="panel">
    <h3>Alati</h3>
    <button
      :class="{ active: store.tool === 'pencil' }"
      @click="store.tool = 'pencil'"
    >
      Olovka
    </button>

    <h3><label for="color">Boja</label></h3>
    <input id="color" type="color" v-model="store.color" />
    <span class="hex">{{ store.color }}</span>
  </aside>
</template>

<script setup lang="ts">
  import { useCanvasStore } from '@/stores/canvas'

  const store = useCanvasStore()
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

  .hex {
    font-family: monospace;
  }

</style>
