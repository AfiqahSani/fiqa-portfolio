export type Coordinate = {
  row: number
  col: number
}

export function getSelectionCells(start: Coordinate, end: Coordinate): Coordinate[] {
  const rowDelta = end.row - start.row
  const colDelta = end.col - start.col
  const rowDistance = Math.abs(rowDelta)
  const colDistance = Math.abs(colDelta)

  if (rowDelta !== 0 && colDelta !== 0 && rowDistance !== colDistance) return []

  const length = Math.max(rowDistance, colDistance) + 1
  const rowStep = rowDistance === 0 ? 0 : rowDelta / rowDistance
  const colStep = colDistance === 0 ? 0 : colDelta / colDistance

  return Array.from({ length }, (_, index) => ({
    row: start.row + index * rowStep,
    col: start.col + index * colStep,
  }))
}

export function getSelectionText(grid: string[], start: Coordinate, end: Coordinate): string {
  return getSelectionCells(start, end)
    .map(cell => grid[cell.row]?.[cell.col] ?? '')
    .join('')
}

export function validateSelection(grid: string[], start: Coordinate, end: Coordinate, word: string): boolean {
  const selection = getSelectionText(grid, start, end)
  const reversed = [...word].reverse().join('')
  return selection === word || selection === reversed
}

export function findWordPlacement(grid: string[], word: string): { start: Coordinate; end: Coordinate } | null {
  const directions = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1],
  ]

  for (let row = 0; row < grid.length; row += 1) {
    for (let col = 0; col < grid[row].length; col += 1) {
      for (const [rowStep, colStep] of directions) {
        const end = {
          row: row + rowStep * (word.length - 1),
          col: col + colStep * (word.length - 1),
        }
        if (end.row < 0 || end.row >= grid.length || end.col < 0 || end.col >= grid[row].length) continue
        if (getSelectionText(grid, { row, col }, end) === word) {
          return { start: { row, col }, end }
        }
      }
    }
  }
  return null
}

export function validatePuzzle(grid: string[], words: string[]): string[] {
  return words.filter(word => findWordPlacement(grid, word) === null)
}
