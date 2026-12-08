import { defineStore } from 'pinia'
import { api } from '@/api/client'
import type { PictureDto, PictureListingPage, GetPictureRes, NewPictureRes } from '@/types/api'

// Crtezi sa servera. Komponente pozivaju akcije, a akcije salju zahteve (kao TaskStore u vezbi 7).
export const usePictureStore = defineStore('pictures', {
  state: () => ({
    pictures: [] as PictureDto[], // crtezi na trenutnoj strani galerije
    total: 0, // ukupan broj crteza (treba za broj strana)
  }),

  actions: {
    // Jedna strana galerije; author je id korisnika ciji crtezi se traze (ili undefined za sve)
    async getPictures(page: number, limit: number, author?: string) {
      let path = `/pictures?page=${page}&limit=${limit}`
      if (author) {
        path += `&author=${author}`
      }

      const data: PictureListingPage = await api(path)
      this.pictures = data.pictures
      this.total = data.total
    },

    async getPicture(id: string) {
      const data: GetPictureRes = await api(`/pictures/${id}`)
      return data.picture
    },

    // Nov crtez (POST); server vraca id sacuvanog crteza
    async createPicture(name: string, pictureData: string[][]) {
      const data: NewPictureRes = await api('/pictures', 'POST', { name, picture_data: pictureData })
      return data.picture_id
    },

    // Cuvanje izmena postojeceg crteza (PATCH): saljemo samo novo stanje platna.
    // Ako korisnik nije autor, server vraca gresku NOT_YOURS.
    async savePicture(id: string, pictureData: string[][]) {
      await api(`/pictures/${id}`, 'PATCH', { picture_data: pictureData })
    },

    // Promena imena (PATCH): saljemo samo ime, pa ga menjamo i u listi
    async renamePicture(id: string, name: string) {
      await api(`/pictures/${id}`, 'PATCH', { name })

      const picture = this.pictures.find(p => p.picture_id === id)
      if (picture) {
        picture.name = name
      }
    },

    async deletePicture(id: string) {
      await api(`/pictures/${id}`, 'DELETE')
    },
  },
})
