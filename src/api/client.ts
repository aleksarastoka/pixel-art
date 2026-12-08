import type { ErrorCode } from '@/types/api'
import { useAuthStore } from '@/stores/auth'

// Jedno mesto za adresu backenda (vrednost iz .env, a ako je nema, referentni server)
export const BASE_URL: string = import.meta.env.VITE_API_URL ?? 'https://pixeldraw.cituljko.pp.ua/api'

// NETWORK_ERROR nije kod sa servera: koristimo ga kad server uopste ne odgovori
type ClientErrorCode = ErrorCode | 'NETWORK_ERROR'

export class ApiError extends Error {
  code: ClientErrorCode
  extra?: unknown

  constructor(code: ClientErrorCode, extra?: unknown) {
    super(code)
    this.code = code
    this.extra = extra
  }
}

const messages: Record<ClientErrorCode, string> = {
  DUPLICATE_USERNAME: 'Korisničko ime je zauzeto.',
  BAD_PICTURE_DATA: 'Crtež nije u ispravnom formatu.',
  LOGGED_IN: 'Već si prijavljen.',
  INCORRECT_CREDENTIALS: 'Pogrešno korisničko ime ili lozinka.',
  INVALID_DATA: 'Podaci nisu ispravni.',
  NO_SUCH_ENTITY: 'Crtež ne postoji.',
  NOT_YOURS: 'Ovo nije tvoj crtež.',
  NOT_AUTHENTICATED: 'Moraš biti prijavljen.',
  INTERNAL_ERROR: 'Greška na serveru. Pokušaj ponovo.',
  NETWORK_ERROR: 'Server nije dostupan. Proveri internet vezu.',
}

// Poruka za korisnika na osnovu greske koju je bacio apiFetch
export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) return messages[e.code]
  return 'Nešto nije u redu.'
}

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  auth?: boolean // false za /auth/login i /auth/register: oni odbijaju zahtev sa tokenom (LOGGED_IN)
}

// Svi zahtevi ka backendu idu kroz ovu funkciju
export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options
  const authStore = useAuthStore()

  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth && authStore.token) headers['Authorization'] = `Bearer ${authStore.token}`

  let res: Response
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    // fetch baca gresku samo kad pukne mreza, ne na 4xx/5xx
    throw new ApiError('NETWORK_ERROR')
  }

  const data = await res.json().catch(() => null)

  // Greska nikad nije 2xx i uvek ima failed: true i code
  if (!res.ok || !data || data.failed) {
    const code: ErrorCode = data?.code ?? 'INTERNAL_ERROR'
    // token je istekao ili nije vazeci: odjavi korisnika
    if (code === 'NOT_AUTHENTICATED' && authStore.token) authStore.logout()
    throw new ApiError(code, data?.extra)
  }

  return data as T
}
