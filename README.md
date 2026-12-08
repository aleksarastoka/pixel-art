# Pixel Art

Web aplikacija za kolaborativno crtanje pixel art slika, rađena u Vue 3 + TypeScript (Vite, Vue Router, Pinia).
Drugi projekat iz predmeta Skript jezici.

## Pokretanje

```sh
npm install
npm run dev
```

Provera tipova i produkcioni build:

```sh
npm run build
```

## KT1

- Stranice povezane u router: Home, Login, Register, Galerija (`/gallery`), pojedinačna slika (`/gallery/:id`), Crtanje (`/draw`) i stranica 404 za nepostojeće putanje
- Navbar na svim stranicama: Home, Gallery, New, Login, Register, Logout (svi linkovi su vidljivi jer još nema autentifikacije)
- Stranica za crtanje: panel sa alatima (olovka i izbor boje) i platno od 32 x 32 piksela (`div` elementi)
- Klik boji piksel, a prevlačenje sa pritisnutim levim tasterom crta liniju
- Stanje crteža (pikseli, boja, alat) čuva se u Pinia store-u (`src/stores/canvas.ts`), pa crtež ostaje i kad se pređe na drugu stranicu

## KT2

Aplikacija je povezana sa backendom (`VITE_API_URL` u `.env`, podrazumevano `https://pixeldraw.cituljko.pp.ua/api`).

- **API sloj** (`src/api/client.ts`): svi zahtevi idu kroz `apiFetch`, koji dodaje `Authorization: Bearer` token, proverava `failed` i baca `ApiError` sa kodom greške; poruke za korisnika su po `ErrorCode`
- **Obaveštenja**: `stores/notify.ts` + `v-snackbar` u `App.vue` javljaju uspeh ili grešku svake akcije prema backendu
- **Auth** (`stores/auth.ts`): login, registracija i logout; token, `user_id` i `username` se čuvaju u Pinia store-u i u localStorage-u
- **Forme** (Vuetify `v-form`): username 2–32, lozinka 8–128, ponovljena lozinka mora da se poklapa, ime crteža 1–40
- **Navigacija**: Login/Register samo za neulogovane; username, My Gallery i Logout za ulogovane
- **Crtanje** (`/draw`, `/draw/:id`): čuvanje novog crteža (POST), otvaranje postojećeg (GET), čuvanje izmena (PATCH), gumica, veličina platna 1–24 bez brisanja crteža; `transpose` prevodi platno (`[red][kolona]`) u format API-ja (`picture_data[x][y]`)
- **Galerija** (`/gallery?page=&author=`): paginacija, poruke za učitavanje i praznu listu, kartica sa nazivom, autorom, datumom i minijaturom, filter po autoru, My Gallery, preimenovanje i brisanje (uz potvrdu) samo sopstvenih crteža
