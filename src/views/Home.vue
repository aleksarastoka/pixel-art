<template>
  <section class="hero">
    <h1>Pixel Art</h1>
    <p>Crtaj piksel po piksel, sam ili zajedno sa drugima u realnom vremenu.</p>
    <div class="actions">
      <RouterLink class="btn primary" :to="{ name: 'draw' }">Počni da crtaš</RouterLink>
      <RouterLink class="btn" :to="{ name: 'gallery' }">Galerija</RouterLink>
    </div>
  </section>

  <section class="features">
    <div class="card">
      <h3>Crtaj</h3>
      <p>Izaberi boju i boji piksele olovkom.</p>
    </div>
    <div class="card">
      <h3>Sarađuj</h3>
      <p>Više korisnika crta na istom platnu istovremeno.</p>
    </div>
    <div class="card">
      <h3>Podeli</h3>
      <p>Sačuvaj crtež i objavi ga u javnoj galeriji.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { RouterLink } from 'vue-router'
</script>

<style scoped>

  .hero {
    text-align: center;
    padding: 2rem 0;
  }

  .hero h1 {
    font-size: 3rem;
    color: #FF8A65;
    margin: 0 0 1rem;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 1.5rem;
  }

  .btn {
    padding: 0.75rem 1.5rem;
    border: solid 2px #FF8A65;
    border-radius: 10px;
    color: white;
    text-decoration: none;
  }

  .primary {
    background-color: #FF8A65;
    color: black;
  }

  .features {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .card {
    width: 14rem;
    padding: 1rem;
    border: solid 1px #FFCCBC;
    border-radius: 10px;
  }

  .card h3 {
    margin-top: 0;
    color: #FF8A65;
  }

</style>
