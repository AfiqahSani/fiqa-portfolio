<script setup lang="ts">
import { computed, ref } from 'vue'
import type { WordEntry } from '../../data/case001'
import {
  findWordPlacement,
  getSelectionCells,
  getSelectionText,
  validateSelection,
  type Coordinate,
} from '../../utils/wordSearch'

const props = defineProps<{
  grid: string[]
  words: WordEntry[]
  foundWords: string[]
}>()

const emit = defineEmits<{
  discover: [word: string]
  invalid: []
}>()

const gridElement = ref<HTMLDivElement | null>(null)
const dragging = ref(false)
const start = ref<Coordinate | null>(null)
const end = ref<Coordinate | null>(null)

const selectionCells = computed(() =>
  start.value && end.value ? getSelectionCells(start.value, end.value) : [],
)
const selectionKeySet = computed(() =>
  new Set(selectionCells.value.map(cell => `${cell.row}-${cell.col}`)),
)
const foundKeySet = computed(() => {
  const keys = new Set<string>()
  props.foundWords.forEach(word => {
    const placement = findWordPlacement(props.grid, word)
    if (!placement) return
    getSelectionCells(placement.start, placement.end).forEach(cell =>
      keys.add(`${cell.row}-${cell.col}`),
    )
  })
  return keys
})

function pointerDown(event: PointerEvent, row: number, col: number) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  event.preventDefault()
  dragging.value = true
  start.value = { row, col }
  end.value = { row, col }
  gridElement.value?.setPointerCapture(event.pointerId)
}

function pointerMove(event: PointerEvent) {
  if (!dragging.value) return
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-grid-cell]')
  if (!(target instanceof HTMLElement)) return
  const row = Number(target.dataset.row)
  const col = Number(target.dataset.col)
  if (Number.isFinite(row) && Number.isFinite(col)) end.value = { row, col }
}

function finishSelection() {
  if (!dragging.value || !start.value || !end.value) return
  dragging.value = false
  const matched = props.words.find(item =>
    validateSelection(props.grid, start.value as Coordinate, end.value as Coordinate, item.word),
  )
  if (matched && !props.foundWords.includes(matched.word)) {
    emit('discover', matched.word)
  } else {
    emit('invalid')
  }
  start.value = null
  end.value = null
}

function cancelSelection() {
  dragging.value = false
  start.value = null
  end.value = null
}
</script>

<template>
  <div
    ref="gridElement"
    class="word-search-grid"
    role="grid"
    aria-label="Case 001 word-search puzzle"
    @pointermove="pointerMove"
    @pointerup="finishSelection"
    @pointercancel="cancelSelection"
  >
    <button
      v-for="(row, rowIndex) in grid"
      :key="`row-${rowIndex}`"
      type="button"
      class="word-search-row"
      role="row"
      tabindex="-1"
    >
      <span
        v-for="(letter, colIndex) in row"
        :key="`${rowIndex}-${colIndex}`"
        class="word-search-cell"
        :class="{
          selected: selectionKeySet.has(`${rowIndex}-${colIndex}`),
          found: foundKeySet.has(`${rowIndex}-${colIndex}`),
        }"
        :data-row="rowIndex"
        :data-col="colIndex"
        data-grid-cell
        role="gridcell"
        :aria-label="`Row ${rowIndex + 1}, column ${colIndex + 1}, letter ${letter}`"
        @pointerdown="pointerDown($event, rowIndex, colIndex)"
      >{{ letter }}</span>
    </button>
  </div>
  <p class="selection-readout" aria-live="polite">
    {{ start && end ? getSelectionText(grid, start, end) : 'DRAG ACROSS LETTERS' }}
  </p>
</template>
