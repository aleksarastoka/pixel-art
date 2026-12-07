import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Tool } from '@/types/tool'

const SIZE = 32              
const BACKGROUND = '#ffffff'

export const useCanvasStore = defineStore('canvas', () => {
  const pixels = ref<string[][]>(
    Array.from({ length: SIZE }, () => new Array<string>(SIZE).fill(BACKGROUND))
  )

  const color = ref('#000000')
  const tool = ref<Tool>('pencil') 

  function paint(row: number, col: number) {
    const r = pixels.value[row]
    if (r && col >= 0 && col < SIZE && tool.value === 'pencil') {
      r[col] = color.value
    }
  }

  function paintLine(r0: number, c0: number, r1: number, c1: number) {
    const steps = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0))
    for (let i = 0; i <= steps; i++) {
      const t = steps === 0 ? 0 : i / steps 
      paint(Math.round(r0 + (r1 - r0) * t), Math.round(c0 + (c1 - c0) * t))
    }
  }

  return { pixels, color, tool, paint, paintLine }
})
