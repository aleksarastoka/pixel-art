import { defineStore } from 'pinia'
import { api } from '@/api/client'
import type { LoginRes } from '@/types/api'

// Prijavljeni korisnik. Token i podaci o korisniku cuvaju se i u localStorage-u,
// pa korisnik ostaje prijavljen i posle osvezavanja stranice (F5).
export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token'),
    userId: localStorage.getItem('userId'),
    username: localStorage.getItem('username'),
  }),

  getters: {
    isLoggedIn(): boolean {
      return this.token !== null
    },
  },

  actions: {
    async login(username: string, password: string) {
      const data: LoginRes = await api('/auth/login', 'POST', { username, password })

      this.token = data.token
      this.userId = data.user_id
      this.username = data.username

      localStorage.setItem('token', data.token)
      localStorage.setItem('userId', data.user_id)
      localStorage.setItem('username', data.username)
    },

    async register(username: string, password: string) {
      await api('/auth/register', 'POST', { username, password })
    },

    // Backend nema rutu za odjavu: dovoljno je da zaboravimo token
    logout() {
      this.token = null
      this.userId = null
      this.username = null

      localStorage.removeItem('token')
      localStorage.removeItem('userId')
      localStorage.removeItem('username')
    },
  },
})
