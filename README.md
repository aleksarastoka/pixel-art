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
