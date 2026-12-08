import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { apiFetch } from '@/api/client'
import type { LoginRes, UserCreationRes } from '@/types/api'

const STORAGE_KEY = 'auth'

interface SavedAuth {
  token: string
  userId: string
  username: string
}

// Citanje prijave iz localStorage-a (da korisnik ostane ulogovan posle F5)
function loadSaved(): SavedAuth | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as SavedAuth
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const saved = loadSaved()

  const token = ref<string | null>(saved?.token ?? null)
  const userId = ref<string | null>(saved?.userId ?? null)
  const username = ref<string | null>(saved?.username ?? null)

  const isLoggedIn = computed(() => token.value !== null)

  async function login(name: string, password: string) {
    const res = await apiFetch<LoginRes>('/auth/login', {
      method: 'POST',
      body: { username: name, password },
      auth: false,
    })

    token.value = res.token
    userId.value = res.user_id
    username.value = res.username

    const toSave: SavedAuth = { token: res.token, userId: res.user_id, username: res.username }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  }

  async function register(name: string, password: string) {
    await apiFetch<UserCreationRes>('/auth/register', {
      method: 'POST',
      body: { username: name, password },
      auth: false,
    })
  }

  // Logout nema rutu na backendu: dovoljno je da zaboravimo token
  function logout() {
    token.value = null
    userId.value = null
    username.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { token, userId, username, isLoggedIn, login, register, logout }
})
