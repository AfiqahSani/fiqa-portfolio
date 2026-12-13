import { describe, expect, it } from 'vitest'
import { case001 } from '../data/case001'
import {
  findWordPlacement,
  getSelectionCells,
  validatePuzzle,
  validateSelection,
} from './wordSearch'

describe('word-search puzzle', () => {
  it('contains every target word in a valid placement', () => {
    expect(validatePuzzle(case001.grid, case001.words.map(item => item.word))).toEqual([])
    case001.words.forEach(item => {
      expect(findWordPlacement(case001.grid, item.word)).not.toBeNull()
      expect(validateSelection(case001.grid, item.placement.start, item.placement.end, item.word)).toBe(true)
      expect(validateSelection(case001.grid, item.placement.end, item.placement.start, item.word)).toBe(true)
    })
  })

  it('supports all eight straight-line directions', () => {
    const starts = [
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
      { row: 3, col: 3 },
    ]
    const ends = [
      { row: 3, col: 5 },
      { row: 3, col: 1 },
      { row: 5, col: 3 },
      { row: 1, col: 3 },
      { row: 5, col: 5 },
      { row: 5, col: 1 },
      { row: 1, col: 5 },
      { row: 1, col: 1 },
    ]
    ends.forEach((end, index) => {
      expect(getSelectionCells(starts[index], end)).toHaveLength(3)
    })
  })

  it('rejects invalid or non-straight selections', () => {
    expect(validateSelection(case001.grid, { row: 0, col: 0 }, { row: 1, col: 1 }, 'LEDGER')).toBe(false)
    expect(validateSelection(case001.grid, { row: 0, col: 0 }, { row: 0, col: 5 }, 'yellow tulip')).toBe(false)
  })
})
