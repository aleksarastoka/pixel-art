import { defineStore } from 'pinia'
import type { Tool } from '@/types/tool'
import type { PictureDto } from '@/types/api'

export const MIN_SIZE = 1
export const MAX_SIZE = 24 // API prima crteze od 1x1 do 24x24
const START_SIZE = 16
const WHITE = '#ffffff' // boja praznog piksela; gumica "brise" tako sto piksel oboji u belo

// Pravi prazno (belo) platno velicine size x size
function emptyGrid(size: number): string[][] {
  const grid: string[][] = []
  for (let x = 0; x < size; x++) {
    grid.push(new Array(size).fill(WHITE))
  }
  return grid
}

// Stanje platna je u store-u, pa crtez ostaje i kad se ode na drugu stranicu.
// Piksele cuvamo isto kao API: pixels[x][y] je boja piksela u koloni x i redu y,
// pa crtez saljemo serveru (i ucitavamo sa servera) bez ikakvog pretvaranja.
export const useCanvasStore = defineStore('canvas', {
  state: () => ({
    size: START_SIZE,
    pixels: emptyGrid(START_SIZE),
    color: '#000000',
    tool: 'pencil' as Tool,

    // otvoreni crtez sa servera (pictureId je null dok nov crtez nije sacuvan)
    pictureId: null as string | null,
    name: '',
    author: '',
  }),

  actions: {
    // Oboji jedan piksel: olovka izabranom bojom, a gumica u belo
    paint(x: number, y: number) {
      if (this.tool === 'eraser') {
        this.pixels[x][y] = WHITE
      } else {
        this.pixels[x][y] = this.color
      }
    },

    // Kad se mis brzo pomera, preskoci neke piksele, pa bojimo sve piksele na liniji izmedju dva piksela
    paintLine(x0: number, y0: number, x1: number, y1: number) {
      const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
      for (let i = 0; i <= steps; i++) {
        const t = steps === 0 ? 0 : i / steps
        this.paint(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t))
      }
    },

    // Promena velicine platna. Velicina mora biti od 1 do 24, a crtez se ne brise:
    // pikseli koji staju u novo platno se prepisuju, a novi pikseli su beli.
    resize(newSize: number) {
      let size = Math.round(newSize)
      if (size < MIN_SIZE) size = MIN_SIZE
      if (size > MAX_SIZE) size = MAX_SIZE

      const pixels = emptyGrid(size)
      const keep = Math.min(size, this.size) // koliko starih piksela staje u novo platno
      for (let x = 0; x < keep; x++) {
        for (let y = 0; y < keep; y++) {
          pixels[x][y] = this.pixels[x][y]
        }
      }

      this.pixels = pixels
      this.size = size
    },

    // Prazno platno za nov crtez
    reset() {
      this.size = START_SIZE
      this.pixels = emptyGrid(START_SIZE)
      this.pictureId = null
      this.name = ''
      this.author = ''
    },

    // Crtez ucitan sa servera ide na platno
    loadPicture(picture: PictureDto) {
      this.size = picture.picture_data.length
      this.pixels = picture.picture_data
      this.pictureId = picture.picture_id
      this.name = picture.name
      this.author = picture.author.username
    },
  },
})
