export type ScoreInput = {
  wordsFound: number
  evidenceCollected: number
  solved: boolean
  hintsUsed: number
  failedAttempts: number
}

export function calculateScore(input: ScoreInput): number {
  const discoveryPoints = input.wordsFound * 5 + input.evidenceCollected * 5
  const deductionPoints = input.solved ? 30 + 20 + 20 + 10 : 0
  const penalties = input.hintsUsed * 5 + input.failedAttempts * 5
  return Math.max(0, discoveryPoints + deductionPoints - penalties)
}
