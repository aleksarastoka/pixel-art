<template>
  <h1>{{ title }}</h1>
  <p v-if="author"><RouterLink :to="{ name: 'gallery' }">Prikaži sve crteže</RouterLink></p>

  <p v-if="loading">Učitavanje crteža…</p>
  <p v-else-if="error">{{ error }}</p>
  <p v-else-if="pictureStore.pictures.length === 0">Nema crteža.</p>

  <div v-else class="grid">
    <PictureCard
      v-for="picture in pictureStore.pictures"
      :key="picture.picture_id"
      :picture="picture"
      @rename="startRename(picture)"
      @remove="toDelete = picture"
    />
  </div>

  <v-pagination v-if="pageCount > 1" :model-value="page" :length="pageCount" @update:model-value="goToPage" />

  <Dialog :show="toRename !== null" @close="toRename = null">
    <template #title>Promeni ime</template>
    <v-form ref="renameForm" @submit.prevent="rename">
      <v-text-field v-model="newName" label="Novo ime" :rules="pictureNameRules" autofocus />
      <div class="buttons">
        <v-btn variant="text" @click="toRename = null">Otkaži</v-btn>
        <v-btn type="submit" color="primary" :loading="busy">Sačuvaj</v-btn>
      </div>
    </v-form>
  </Dialog>

  <Dialog :show="toDelete !== null" @close="toDelete = null">
    <template #title>Obriši crtež</template>
    <p>Da li sigurno želiš da obrišeš crtež „{{ toDelete?.name }}”? Ovo ne može da se poništi.</p>
    <div class="buttons">
      <v-btn variant="text" @click="toDelete = null">Otkaži</v-btn>
      <v-btn color="error" :loading="busy" @click="remove">Obriši</v-btn>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { RouterLink, useRoute, useRouter } from 'vue-router'
  import PictureCard from '@/components/PictureCard.vue'
  import Dialog from '@/components/Dialog.vue'
  import { useAuthStore } from '@/stores/AuthStore'
  import { usePictureStore } from '@/stores/PictureStore'
  import { useNotifyStore } from '@/stores/NotifyStore'
  import { pictureNameRules } from '@/utils/rules'
  import type { PictureDto } from '@/types/api'

  const LIMIT = 12

  const route = useRoute()
  const router = useRouter()
  const authStore = useAuthStore()
  const pictureStore = usePictureStore()
  const notifyStore = useNotifyStore()

  const loading = ref(true)
  const error = ref('')

  const page = computed(() => Math.max(1, Number(route.query.page) || 1))
  const author = computed(() => route.query.author as string | undefined)
  const pageCount = computed(() => Math.ceil(pictureStore.total / LIMIT))

  const title = computed(() => {
    if (!author.value) return 'Galerija'
    if (author.value === authStore.userId) return 'Moja galerija'

    const first = pictureStore.pictures[0]
    if (loading.value || !first) return 'Crteži autora'
    return 'Crteži korisnika ' + first.author.username
  })

  async function loadPictures() {
    loading.value = true
    error.value = ''
    try {
      await pictureStore.getPictures(page.value, LIMIT, author.value)
    } catch (e) {
      error.value = (e as Error).message
      notifyStore.error(error.value)
    } finally {
      loading.value = false
    }
  }

  onMounted(loadPictures)

  function goToPage(newPage: number) {
    router.push({ query: { ...route.query, page: newPage } })
  }

  const busy = ref(false)

  const toRename = ref<PictureDto | null>(null)
  const newName = ref('')
  const renameForm = ref()

  function startRename(picture: PictureDto) {
    toRename.value = picture
    newName.value = picture.name
  }

  async function rename() {
    const { valid } = await renameForm.value.validate()
    if (!valid || !toRename.value) return

    busy.value = true
    try {
      await pictureStore.renamePicture(toRename.value.picture_id, newName.value.trim())
      notifyStore.success('Ime je promenjeno.')
      toRename.value = null
    } catch (e) {
      notifyStore.error((e as Error).message)
    } finally {
      busy.value = false
    }
  }

  const toDelete = ref<PictureDto | null>(null)

  async function remove() {
    if (!toDelete.value) return

    busy.value = true
    try {
      await pictureStore.deletePicture(toDelete.value.picture_id)
      notifyStore.success('Crtež je obrisan.')
      toDelete.value = null

      if (pictureStore.pictures.length === 1 && page.value > 1) {
        goToPage(page.value - 1)
      } else {
        await loadPictures()
      }
    } catch (e) {
      notifyStore.error((e as Error).message)
    } finally {
      busy.value = false
    }
  }
</script>

<style scoped>
  .grid {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1rem;
  }

  .buttons {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  a {
    color: #FF8A65;
  }
</style>
