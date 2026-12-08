<template>
  <div class="card">
    <!-- klik na minijaturu ili ime otvara crtez na stranici Draw -->
    <RouterLink :to="{ name: 'draw-edit', params: { id: picture.picture_id } }">
      <PictureThumb :pixels="picture.picture_data" />
    </RouterLink>
    <RouterLink class="name" :to="{ name: 'draw-edit', params: { id: picture.picture_id } }">
      {{ picture.name }}
    </RouterLink>

    <!-- klik na autora dodaje ?author= na istu stranicu, pa galerija prikazuje samo crteze tog autora -->
    <RouterLink class="author" :to="{ name: 'gallery', query: { author: picture.author.user_id } }">
      {{ picture.author.username }}
    </RouterLink>
    <span class="date">{{ date }}</span>

    <!-- samo svoje crteze korisnik moze da preimenuje i obrise -->
    <div v-if="isMine" class="actions">
      <v-btn size="small" variant="tonal" @click="emit('rename')">Preimenuj</v-btn>
      <v-btn size="small" variant="tonal" color="error" @click="emit('remove')">Obriši</v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { RouterLink } from 'vue-router'
  import PictureThumb from '@/components/PictureThumb.vue'
  import { useAuthStore } from '@/stores/AuthStore'
  import type { PictureDto } from '@/types/api'

  const props = defineProps<{
    picture: PictureDto
  }>()

  // kartica sama ne menja crtez, nego javi galeriji sta je korisnik kliknuo
  const emit = defineEmits<{
    rename: []
    remove: []
  }>()

  const authStore = useAuthStore()

  const isMine = computed(() => props.picture.author.user_id === authStore.userId)
  const date = computed(() => new Date(props.picture.created_at).toLocaleDateString('sr-Latn-RS'))
</script>

<style scoped>
  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    padding: 0.75rem;
    width: 11rem;
    border: solid 1px #FFCCBC;
    border-radius: 10px;
  }

  a {
    color: white;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .name {
    font-weight: bold;
    text-align: center;
    word-break: break-word;
  }

  .author {
    color: #FF8A65;
  }

  .date {
    font-size: 0.85rem;
    color: gray;
  }

  .actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.25rem;
  }
</style>
