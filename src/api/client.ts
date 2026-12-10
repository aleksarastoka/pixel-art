import { useAuthStore } from '@/stores/AuthStore'

const API_URL = import.meta.env.VITE_API_URL

const errorMessages: Record<string, string> = {
  DUPLICATE_USERNAME: 'Korisničko ime je zauzeto.',
  BAD_PICTURE_DATA: 'Crtež nije u ispravnom formatu.',
  LOGGED_IN: 'Korisnik je već prijavljen.',
  INCORRECT_CREDENTIALS: 'Pogrešno korisničko ime ili lozinka.',
  INVALID_DATA: 'Podaci nisu ispravni.',
  NO_SUCH_ENTITY: 'Crtež ne postoji.',
  NOT_YOURS: 'Ovo nije tvoj crtež, pa ne možeš da ga menjaš.',
  NOT_AUTHENTICATED: 'Za ovo moraš da se prijaviš.',
  INTERNAL_ERROR: 'Greška na serveru. Pokušaj ponovo.',
}

export async function api(path: string, method = 'GET', body?: object) {
  const authStore = useAuthStore()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (authStore.token && !path.startsWith('/auth')) {
    headers['Authorization'] = `Bearer ${authStore.token}`
  }

  let data
  try {
    const res = await fetch(API_URL + path, {
      method,
      headers,
      body: JSON.stringify(body),
    })
    data = await res.json()
  } catch {
    throw new Error('Server nije dostupan. Pokušaj ponovo.')
  }

  if (data.failed) {
    if (data.code === 'NOT_AUTHENTICATED') {
      authStore.logout()
    }
    throw new Error(errorMessages[data.code] ?? 'Nešto nije u redu.')
  }

  return data
}
