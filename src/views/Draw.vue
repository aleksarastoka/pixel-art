<template>
  <h1 v-if="canvas.pictureId">{{ canvas.name }}</h1>
  <h1 v-else>Novi crtež</h1>

  <p v-if="loading">Učitavanje crteža…</p>

  <div v-else class="draw">
    <ToolPanel />

    <div class="work">
      <PixelCanvas />

      <!-- nov crtez: pre cuvanja mora ime -->
      <v-form v-if="!canvas.pictureId" ref="form" class="save" @submit.prevent="save">
        <v-text-field v-model="canvas.name" label="Ime crteža" :rules="pictureNameRules" />
        <v-btn type="submit" color="primary" :loading="saving">Sačuvaj</v-btn>
      </v-form>

      <!-- postojeci crtez: Save salje samo PATCH sa novim stanjem platna -->
      <v-btn v-else color="primary" :loading="saving" @click="save">Sačuvaj izmene</v-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import ToolPanel from '@/components/ToolPanel.vue'
  import PixelCanvas from '@/components/PixelCanvas.vue'
  import { useCanvasStore } from '@/stores/canvas'
  import { usePicturesStore } from '@/stores/pictures'
  import { useNotifyStore } from '@/stores/notify'
  import { errorMessage } from '@/api/client'
  import { pictureNameRules, type FormRef } from '@/utils/rules'

  const route = useRoute()
  const router = useRouter()
  const canvas = useCanvasStore()
  const pictures = usePicturesStore()
  const notify = useNotifyStore()

  const form = ref<FormRef | null>(null)
  const loading = ref(false)
  const saving = ref(false)

  // redni broj poslednjeg ucitavanja: ako se ruta promeni dok cekamo, stari odgovor se odbacuje
  let lastRequest = 0

  async function load(id: string | undefined) {
    const current = ++lastRequest

    // /draw: nov crtez; ako je u store-u ostao otvoren postojeci, krecemo od praznog platna
    if (!id) {
      if (canvas.pictureId) canvas.reset()
      loading.value = false
      return
    }

    loading.value = true
    try {
      const picture = await pictures.getPicture(id)
      if (current !== lastRequest) return // u medjuvremenu je otvoren drugi crtez
      canvas.loadFromApi(picture)
    } catch (e) {
      if (current !== lastRequest) return
      notify.error(errorMessage(e))
      router.replace({ name: 'draw' })
    } finally {
      if (current === lastRequest) loading.value = false
    }
  }

  // Ista komponenta se koristi za /draw i /draw/:id, pa se ne pravi ponovo kad se menja samo id.
  // Zato pratimo id iz rute; immediate: true = pokreni i odmah, pri prvom otvaranju.
  watch(
    () => route.params.id,
    id => load(typeof id === 'string' ? id : undefined),
    { immediate: true },
  )

  async function save() {
    saving.value = true
    try {
      if (canvas.pictureId) {
        await pictures.savePictureData(canvas.pictureId, canvas.toApi())
        notify.success('Izmene su sačuvane.')
      } else {
        const result = await form.value?.validate()
        if (!result?.valid) return

        const id = await pictures.createPicture(canvas.name.trim(), canvas.toApi())
        notify.success('Crtež je sačuvan.')
        // POST vrati id -> otvori /draw/:id -> watch ucita crtez; sledeci Save je PATCH
        // replace, da Back ne vrati na prazan /draw
        router.replace({ name: 'draw-edit', params: { id } })
      }
    } catch (e) {
      notify.error(errorMessage(e))
    } finally {
      saving.value = false
    }
  }
</script>

<style scoped>

  .draw {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    align-items: flex-start;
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
