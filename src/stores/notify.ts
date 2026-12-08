import { ref } from 'vue'
import { defineStore } from 'pinia'

// Poruke o uspehu ili gresci; prikazuje ih v-snackbar u App.vue
export const useNotifyStore = defineStore('notify', () => {
  const show = ref(false)
  const text = ref('')
  const color = ref<'success' | 'error'>('success')

  function success(message: string) {
    text.value = message
    color.value = 'success'
    show.value = true
  }

  function error(message: string) {
    text.value = message
    color.value = 'error'
    show.value = true
  }

  return { show, text, color, success, error }
})
