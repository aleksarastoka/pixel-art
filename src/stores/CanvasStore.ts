import { defineStore } from 'pinia'
import type { Tool } from '@/types/tool'
import type { PictureDto } from '@/types/api'

export const MIN_SIZE = 1
export const MAX_SIZE = 24
const START_SIZE = 16
const WHITE = '#ffffff'

function emptyGrid(size: number): string[][] {
  const grid: string[][] = []
  for (let x = 0; x < size; x++) {
    grid.push(new Array(size).fill(WHITE))
  }
  return grid
}

export const useCanvasStore = defineStore('canvas', {
  state: () => ({
    size: START_SIZE,
    pixels: emptyGrid(START_SIZE),
    color: '#000000',
    tool: 'pencil' as Tool,

    pictureId: null as string | null,
    name: '',
    author: '',
  }),

  actions: {
    paint(x: number, y: number) {
      if (this.tool === 'eraser') {
        this.pixels[x][y] = WHITE
      } else {
        this.pixels[x][y] = this.color
      }
    },

    paintLine(x0: number, y0: number, x1: number, y1: number) {
      const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
      for (let i = 0; i <= steps; i++) {
        const t = steps === 0 ? 0 : i / steps
        this.paint(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t))
      }
    },

    resize(newSize: number) {
      let size = Math.round(newSize)
      if (size < MIN_SIZE) size = MIN_SIZE
      if (size > MAX_SIZE) size = MAX_SIZE

      const pixels = emptyGrid(size)
      const keep = Math.min(size, this.size)
      for (let x = 0; x < keep; x++) {
        for (let y = 0; y < keep; y++) {
          pixels[x][y] = this.pixels[x][y]
        }
      }

      this.pixels = pixels
      this.size = size
    },

    reset() {
      this.size = START_SIZE
      this.pixels = emptyGrid(START_SIZE)
      this.pictureId = null
      this.name = ''
      this.author = ''
    },

    loadPicture(picture: PictureDto) {
      this.size = picture.picture_data.length
      this.pixels = picture.picture_data
      this.pictureId = picture.picture_id
      this.name = picture.name
      this.author = picture.author.username
    },
  },
})
