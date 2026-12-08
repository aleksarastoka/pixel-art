import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Tool } from '@/types/tool'
import type { PictureDto } from '@/types/api'

export const MIN_SIZE = 1
export const MAX_SIZE = 24 // API prima najvise 24x24
const DEFAULT_SIZE = 16
const BACKGROUND = '#ffffff' // gumica boji u pozadinu: API prima samo #rgb / #rrggbb

function emptyGrid(size: number): string[][] {
  return Array.from({ length: size }, () => new Array<string>(size).fill(BACKGROUND))
}

// Mi cuvamo sliku po redovima (pixels[red][kolona]), a API po kolonama (picture_data[x][y]).
// Matrica je kvadratna, pa ista funkcija prebacuje u oba smera.
export function transpose(grid: string[][]): string[][] {
  return grid.map((_, i) => grid.map(row => row[i] ?? BACKGROUND))
}

export const useCanvasStore = defineStore('canvas', () => {
  const size = ref(DEFAULT_SIZE)
  const pixels = ref<string[][]>(emptyGrid(DEFAULT_SIZE))
  const color = ref('#000000')
  const tool = ref<Tool>('pencil')

  // Podaci o otvorenom crtezu; pictureId === null znaci nov, jos nesacuvan crtez
  const pictureId = ref<string | null>(null)
  const name = ref('')
  const authorId = ref<string | null>(null)

  function paint(row: number, col: number) {
    const r = pixels.value[row]
    if (r && col >= 0 && col < size.value) {
      r[col] = tool.value === 'eraser' ? BACKGROUND : color.value
    }
  }

  function paintLine(r0: number, c0: number, r1: number, c1: number) {
    const steps = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0))
    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 0 : i / steps
      paint(Math.round(r0 + (r1 - r0) * t), Math.round(c0 + (c1 - c0) * t))
    }
  }

  // Nova velicina u granicama [1, 24]; postojeci pikseli se prepisuju, novi su beli
  function resize(newSize: number) {
    const n = Math.min(MAX_SIZE, Math.max(MIN_SIZE, Math.round(newSize)))
    if (Number.isNaN(n) || n === size.value) return

    const old = pixels.value
    pixels.value = Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => old[r]?.[c] ?? BACKGROUND)
    )
    size.value = n
  }

  // Prazno platno za nov crtez
  function reset() {
    size.value = DEFAULT_SIZE
    pixels.value = emptyGrid(DEFAULT_SIZE)
    pictureId.value = null
    name.value = ''
    authorId.value = null
  }

  // Crtez sa servera -> platno
  function loadFromApi(picture: PictureDto) {
    pixels.value = transpose(picture.picture_data)
    size.value = picture.picture_data.length
    pictureId.value = picture.picture_id
    name.value = picture.name
    authorId.value = picture.author.user_id
  }

  // Platno -> format za server
  function toApi(): string[][] {
    return transpose(pixels.value)
  }

  return {
    size, pixels, color, tool, pictureId, name, authorId,
    paint, paintLine, resize, reset, loadFromApi, toApi,
  }
})
