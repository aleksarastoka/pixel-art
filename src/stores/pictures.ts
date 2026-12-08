import { ref } from 'vue'
import { defineStore } from 'pinia'
import { apiFetch } from '@/api/client'
import type {
  PictureDto,
  PictureListingPage,
  GetPictureRes,
  NewPictureRes,
  UpdatePictureRes,
  DeletePictureRes,
} from '@/types/api'

// Store za crteze: komponente pozivaju akcije, a akcije salju zahteve (kao TaskStore u vezbi 7)
export const usePicturesStore = defineStore('pictures', () => {
  // trenutna strana galerije
  const items = ref<PictureDto[]>([])
  const total = ref(0)
  const loading = ref(false)
  const failed = ref(false)

  // redni broj poslednjeg zahteva za listu: odgovor na stariji zahtev se odbacuje
  let lastRequest = 0

  // Vraca false ako je u medjuvremenu poslat noviji zahtev (pa ovaj rezultat nije upisan)
  async function loadPage(page: number, limit: number, author: string | null): Promise<boolean> {
    const current = ++lastRequest
    loading.value = true
    failed.value = false
    try {
      const params = new URLSearchParams({ limit: String(limit), page: String(page) })
      if (author) params.set('author', author)

      const res = await apiFetch<PictureListingPage>(`/pictures?${params}`)
      if (current !== lastRequest) return false // stigao je noviji zahtev, ovaj odgovor je zastareo

      items.value = res.pictures
      total.value = res.total
      return true
    } catch (e) {
      if (current !== lastRequest) return false
      failed.value = true
      throw e // poruku prikazuje komponenta
    } finally {
      if (current === lastRequest) loading.value = false
    }
  }

  async function getPicture(id: string): Promise<PictureDto> {
    const res = await apiFetch<GetPictureRes>(`/pictures/${id}`)
    return res.picture
  }

  async function createPicture(name: string, pictureData: string[][]): Promise<string> {
    const res = await apiFetch<NewPictureRes>('/pictures', {
      method: 'POST',
      body: { name, picture_data: pictureData },
    })
    return res.picture_id
  }

  // Save na postojecem crtezu: samo novo stanje platna (backend vraca NOT_YOURS ako nisi autor)
  async function savePictureData(id: string, pictureData: string[][]) {
    await apiFetch<UpdatePictureRes>(`/pictures/${id}`, {
      method: 'PATCH',
      body: { picture_data: pictureData },
    })
  }

  // PATCH je Partial: saljemo samo ime; u listu ga upisujemo tek kad server potvrdi
  async function renamePicture(id: string, name: string) {
    await apiFetch<UpdatePictureRes>(`/pictures/${id}`, {
      method: 'PATCH',
      body: { name },
    })
    const item = items.value.find(p => p.picture_id === id)
    if (item) item.name = name
  }

  async function deletePicture(id: string) {
    await apiFetch<DeletePictureRes>(`/pictures/${id}`, { method: 'DELETE' })
  }

  return {
    items, total, loading, failed,
    loadPage, getPicture, createPicture, savePictureData, renamePicture, deletePicture,
  }
})
