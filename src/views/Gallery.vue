<template>
  <h1>{{ heading }}</h1>
  <p v-if="author"><RouterLink :to="{ name: 'gallery' }">Prikaži sve crteže</RouterLink></p>

  <p v-if="pictures.loading">Učitavanje crteža…</p>
  <p v-else-if="pictures.failed">Crteži nisu učitani.</p>
  <p v-else-if="pictures.items.length === 0">Nema crteža.</p>

  <template v-else>
    <div class="grid">
      <PictureCard
        v-for="p in pictures.items"
        :key="p.picture_id"
        :picture="p"
        @rename="startRename(p)"
        @remove="startDelete(p)"
      />
    </div>

    <v-pagination
      v-if="pageCount > 1"
      :model-value="page"
      :length="pageCount"
      @update:model-value="goToPage"
    />
  </template>

  <!-- promena imena -->
  <v-dialog v-model="renameOpen" max-width="420">
    <v-card title="Promeni ime">
      <v-form ref="renameForm" @submit.prevent="confirmRename">
        <v-card-text>
          <v-text-field v-model="newName" label="Novo ime" :rules="pictureNameRules" autofocus />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="renameOpen = false">Otkaži</v-btn>
          <v-btn type="submit" color="primary" :loading="busy">Sačuvaj</v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>

  <!-- potvrda brisanja (destruktivna akcija) -->
  <v-dialog v-model="deleteOpen" max-width="420">
    <v-card title="Obriši crtež">
      <v-card-text>
        Da li sigurno želiš da obrišeš „{{ selected?.name }}”? Ovo ne može da se poništi.
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="deleteOpen = false">Otkaži</v-btn>
        <v-btn color="error" :loading="busy" @click="confirmDelete">Obriši</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
  import { ref, computed, watch } from 'vue'
  import { RouterLink, useRoute, useRouter } from 'vue-router'
  import PictureCard from '@/components/PictureCard.vue'
  import { useAuthStore } from '@/stores/auth'
  import { usePicturesStore } from '@/stores/pictures'
  import { useNotifyStore } from '@/stores/notify'
  import { errorMessage } from '@/api/client'
  import { pictureNameRules, type FormRef } from '@/utils/rules'
  import type { PictureDto } from '@/types/api'

  const LIMIT = 12 // crteza po strani (API dozvoljava 1-25)

  const route = useRoute()
  const router = useRouter()
  const auth = useAuthStore()
  const pictures = usePicturesStore()
  const notify = useNotifyStore()

  // strana i autor zive u URL-u (query), pa rade Back/Forward i link moze da se podeli
  const page = computed(() => {
    const p = Number(route.query.page)
    return Number.isInteger(p) && p >= 1 ? p : 1
  })
  const author = computed(() => (typeof route.query.author === 'string' ? route.query.author : null))
  const pageCount = computed(() => Math.ceil(pictures.total / LIMIT))

  const heading = computed(() => {
    if (!author.value) return 'Galerija'
    if (author.value === auth.userId) return 'Moja galerija'
    const name = pictures.items[0]?.author.username
    return name ? `Crteži korisnika ${name}` : 'Crteži autora'
  })

  async function load() {
    if (route.name !== 'gallery') return // napustamo galeriju, ne treba ucitavati

    try {
      const applied = await pictures.loadPage(page.value, LIMIT, author.value)
      if (!applied) return // u medjuvremenu je trazena druga strana ili drugi autor

      // trazena strana je posle poslednje (npr. ?page=100, ili posle brisanja): idi na poslednju stvarnu
      const last = Math.max(1, Math.ceil(pictures.total / LIMIT))
      if (page.value > last) {
        router.replace({ query: { ...route.query, page: String(last) } })
      }
    } catch (e) {
      notify.error(errorMessage(e))
    }
  }

  // ista komponenta ostaje kad se menja samo query (?page, ?author), pa ga pratimo
  watch(() => route.query, load, { immediate: true })

  function goToPage(p: number) {
    router.push({ query: { ...route.query, page: String(p) } })
  }

  // --- promena imena ---
  const selected = ref<PictureDto | null>(null)
  const busy = ref(false)
  const renameOpen = ref(false)
  const newName = ref('')
  const renameForm = ref<FormRef | null>(null)

  function startRename(p: PictureDto) {
    selected.value = p
    newName.value = p.name
    renameOpen.value = true
  }

  async function confirmRename() {
    if (!selected.value) return
    const result = await renameForm.value?.validate()
    if (!result?.valid) return

    busy.value = true
    try {
      await pictures.renamePicture(selected.value.picture_id, newName.value.trim())
      notify.success('Ime je promenjeno.')
      renameOpen.value = false
    } catch (e) {
      notify.error(errorMessage(e))
    } finally {
      busy.value = false
    }
  }

  // --- brisanje ---
  const deleteOpen = ref(false)

  function startDelete(p: PictureDto) {
    selected.value = p
    deleteOpen.value = true
  }

  async function confirmDelete() {
    if (!selected.value) return

    busy.value = true
    try {
      await pictures.deletePicture(selected.value.picture_id)
      notify.success('Crtež je obrisan.')
      deleteOpen.value = false
      await load() // brisanje pomera ostale crteze, pa stranu ucitamo ponovo
    } catch (e) {
      notify.error(errorMessage(e))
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

  a {
    color: #FF8A65;
  }
</style>
