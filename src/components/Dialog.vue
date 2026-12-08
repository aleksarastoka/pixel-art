<template>
  <!-- Prozor preko cele stranice, napravljen po Dialog komponenti iz vezbe 8:
       Teleport ga iscrtava direktno u <body>, a sadrzaj (naslov, tekst, dugmad) dobija kroz slotove -->
  <Teleport to="body">
    <div v-if="show" class="background" @click.self="emit('close')">
      <div class="modal">
        <h2><slot name="title">Naslov</slot></h2>
        <slot>Nema teksta</slot>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
  defineProps<{
    show: boolean
  }>()

  // klik na tamnu pozadinu oko prozora javlja roditelju da zatvori prozor
  const emit = defineEmits<{
    close: []
  }>()
</script>

<style scoped>
  .background {
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    z-index: 100;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.6);
  }

  .modal {
    width: 26rem;
    max-width: 90%;
    padding: 2rem;
    background-color: black;
    border: 0.1rem solid #FF8A65;
    border-radius: 1rem;
  }

  h2 {
    margin: 0 0 1rem;
    color: #FF8A65;
  }
</style>
