import { useAuthStore } from '@/stores/AuthStore'

// Adresa backenda je u .env fajlu (VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL

// Poruka za korisnika za svaki kod greske iz API dokumentacije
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

// Svi zahtevi ka backendu idu kroz ovu funkciju (fetch kao u TaskStore-u iz vezbe 7).
// Vraca odgovor servera, a ako server javi gresku, baca Error sa porukom za korisnika.
export async function api(path: string, method = 'GET', body?: object) {
  const authStore = useAuthStore()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  // Token (JWT) saljemo uz svaki zahtev, osim uz login i register:
  // oni odbijaju zahtev koji vec ima token (greska LOGGED_IN)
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
    // ovde se stize samo kad server uopste ne odgovori (nema interneta, server ne radi...)
    throw new Error('Server nije dostupan. Pokušaj ponovo.')
  }

  // Kad zahtev ne uspe, server vraca { failed: true, code: 'KOD_GRESKE' }
  if (data.failed) {
    // token je istekao ili nije ispravan: odjavi korisnika, da bi mogao ponovo da se prijavi
    if (data.code === 'NOT_AUTHENTICATED') {
      authStore.logout()
    }
    throw new Error(errorMessages[data.code] ?? 'Nešto nije u redu.')
  }

  return data
}
