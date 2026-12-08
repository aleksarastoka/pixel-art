# Pixel Art

Web aplikacija za crtanje pixel art slika, rađena u Vue 3 + TypeScript (Vite, Vue Router, Pinia, Vuetify).
Drugi projekat iz predmeta Skript jezici.

## Pokretanje

```sh
npm install
npm run dev
```

Adresa backenda je u `.env` (`VITE_API_URL=https://pixeldraw.cituljko.pp.ua/api`).

Provera tipova i produkcioni build:

```sh
npm run build
```

## Struktura

| Fajl | Šta radi |
| --- | --- |
| `src/api/client.ts` | funkcija `api()` kroz koju idu svi zahtevi: šalje token, proverava `failed` i baca grešku sa porukom za korisnika |
| `src/stores/AuthStore.ts` | login, register i logout; token, id i korisničko ime čuvaju se i u localStorage-u |
| `src/stores/PictureStore.ts` | crteži sa servera: strana galerije, jedan crtež, POST / PATCH / DELETE |
| `src/stores/CanvasStore.ts` | stanje platna: pikseli, boja, alat, veličina i otvoreni crtež |
| `src/stores/NotifyStore.ts` | obaveštenje o uspehu ili grešci, prikazuje ga `v-snackbar` u `App.vue` |
| `src/utils/rules.ts` | pravila za proveru polja u formama |
| `src/components/Dialog.vue` | prozor preko stranice (Teleport i slotovi) za promenu imena i potvrdu brisanja |
| `src/views/` | stranice: Home, Login, Register, Draw, Gallery i 404 |

Store-ovi su napisani kao `TaskStore` iz vežbe 7 (`state`, `getters`, `actions`, `fetch` u akcijama),
forme koriste Vuetify `v-form` i `:rules` kao u vežbi 7, a `Dialog.vue` je napravljen po uzoru na vežbu 8.

## KT1

- Rute: Home, Login, Register, Galerija (`/gallery`), Crtanje (`/draw`) i stranica 404 za nepostojeće putanje
- Navbar na svim stranicama
- Stranica za crtanje: panel sa alatima (olovka, izbor boje) i platno od `div` elemenata
- Klik boji piksel, a prevlačenje sa pritisnutim levim tasterom crta liniju
- Stanje crteža čuva se u Pinia store-u, pa nesačuvan crtež ostaje i kad se pređe na drugu stranicu

## KT2

Aplikacija je povezana sa backendom.

- **Login i Register**: forme sa proverom polja (korisničko ime 2–32 karaktera, lozinka 8–128, ponovljena lozinka mora biti ista); posle registracije prelazi se na Login
- **Auth Store**: posle prijave token (JWT), id i korisničko ime čuvaju se u store-u i u localStorage-u; token se šalje kao `Authorization: Bearer ...`; Logout briše te podatke
- **Navigacija**: Login i Register vide se samo kad korisnik nije prijavljen, a korisničko ime, My Gallery i Logout samo kad jeste; My Gallery otvara galeriju sa `?author=<id korisnika>`
- **Draw** (`/draw` za nov crtež, `/draw/:id` za postojeći):
  - nov crtež se čuva tek kad se unese ime (ne sme biti prazno), šalje se `POST`
  - postojeći crtež se otvara iz galerije, ime i autor su prikazani na strani, a Save šalje `PATCH` sa novim stanjem platna (ako korisnik nije autor, server vraća `NOT_YOURS`)
  - gumica boji piksel u belo
  - veličina platna od 1 do 24; vrednost van granica se svodi na 1 ili 24, a crtež se ne briše (pikseli koji staju ostaju, novi su beli)
  - pikseli se čuvaju u istom obliku kao u API-ju (`picture_data[x][y]` = kolona x, red y), pa se šalju bez pretvaranja
- **Galerija** (`/gallery?page=&author=`): paginacija (12 crteža po strani), poruke dok se učitava i kad nema crteža; svaka kartica ima naziv, autora, datum kreiranja i minijaturu; klik na crtež otvara Draw, klik na autora dodaje `?author=` i filtrira njegove crteže; svoje crteže korisnik može da preimenuje i obriše (brisanje se potvrđuje u posebnom prozoru)
- **Obaveštenja**: svaka akcija prema backendu javlja uspeh ili grešku (zelena ili crvena poruka); za svaki kod greške iz API-ja postoji poruka na srpskom, a ako token istekne (`NOT_AUTHENTICATED`) korisnik se odjavljuje
