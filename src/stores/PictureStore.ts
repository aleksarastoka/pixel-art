import { defineStore } from 'pinia'
import { api } from '@/api/client'
import type { PictureDto, PictureListingPage, GetPictureRes, NewPictureRes } from '@/types/api'

export const usePictureStore = defineStore('pictures', {
  state: () => ({
    pictures: [] as PictureDto[],
    total: 0,
  }),

  actions: {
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

    async createPicture(name: string, pictureData: string[][]) {
      const data: NewPictureRes = await api('/pictures', 'POST', { name, picture_data: pictureData })
      return data.picture_id
    },

    async savePicture(id: string, pictureData: string[][]) {
      await api(`/pictures/${id}`, 'PATCH', { picture_data: pictureData })
    },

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
