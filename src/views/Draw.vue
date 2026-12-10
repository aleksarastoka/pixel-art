<template>
  <p v-if="loading">Učitavanje crteža…</p>

  <template v-else>
    <h1>{{ canvasStore.pictureId ? canvasStore.name : 'Novi crtež' }}</h1>
    <p v-if="canvasStore.pictureId" class="author">Autor: {{ canvasStore.author }}</p>

    <div class="draw">
      <ToolPanel />

      <div class="work">
        <PixelCanvas />

        <v-btn v-if="canvasStore.pictureId" color="primary" :loading="saving" @click="saveChanges">
          Sačuvaj izmene
        </v-btn>

        <v-form v-else ref="form" class="save" @submit.prevent="saveNew">
          <v-text-field v-model="canvasStore.name" label="Ime crteža" :rules="pictureNameRules" />
          <v-btn type="submit" color="primary" :loading="saving">Sačuvaj</v-btn>
        </v-form>
      </div>
    </div>
  </template>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import ToolPanel from '@/components/ToolPanel.vue'
  import PixelCanvas from '@/components/PixelCanvas.vue'
  import { useCanvasStore } from '@/stores/CanvasStore'
  import { usePictureStore } from '@/stores/PictureStore'
  import { useNotifyStore } from '@/stores/NotifyStore'
  import { pictureNameRules } from '@/utils/rules'

  const route = useRoute()
  const router = useRouter()
  const canvasStore = useCanvasStore()
  const pictureStore = usePictureStore()
  const notifyStore = useNotifyStore()

  const form = ref()
  const loading = ref(true)
  const saving = ref(false)

  async function loadPicture() {
    const id = route.params.id as string | undefined

    if (!id) {
      if (canvasStore.pictureId) {
        canvasStore.reset()
      }
      loading.value = false
      return
    }

    try {
      const picture = await pictureStore.getPicture(id)
      canvasStore.loadPicture(picture)
    } catch (e) {
      notifyStore.error((e as Error).message)
      router.replace({ name: 'draw' })
    } finally {
      loading.value = false
    }
  }

  onMounted(loadPicture)

  async function saveNew() {
    const { valid } = await form.value.validate()
    if (!valid) return

    saving.value = true
    try {
      const id = await pictureStore.createPicture(canvasStore.name.trim(), canvasStore.pixels)
      notifyStore.success('Crtež je sačuvan.')
      router.replace({ name: 'draw-edit', params: { id } })
    } catch (e) {
      notifyStore.error((e as Error).message)
    } finally {
      saving.value = false
    }
  }

  async function saveChanges() {
    saving.value = true
    try {
      await pictureStore.savePicture(route.params.id as string, canvasStore.pixels)
      notifyStore.success('Izmene su sačuvane.')
    } catch (e) {
      notifyStore.error((e as Error).message)
    } finally {
      saving.value = false
    }
  }
</script>

<style scoped>
  h1 {
    margin-bottom: 0;
  }

  .author {
    color: #FF8A65;
  }

  .draw {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: flex-start;
    margin-top: 1rem;
  }

  .work {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .save {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
  }
</style>
