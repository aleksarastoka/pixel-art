import { defineStore } from 'pinia'

// Obavestenje o uspehu ili gresci akcije; prikazuje ga v-snackbar u App.vue
export const useNotifyStore = defineStore('notify', {
  state: () => ({
    show: false,
    text: '',
    color: 'success', // 'success' (zeleno) ili 'error' (crveno)
  }),

  actions: {
    success(text: string) {
      this.text = text
      this.color = 'success'
      this.show = true
    },

    error(text: string) {
      this.text = text
      this.color = 'error'
      this.show = true
    },
  },
})
