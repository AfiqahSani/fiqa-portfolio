import { describe, expect, it } from 'vitest'
import { calculateScore } from './calculateScore'

describe('case scoring', () => {
  it('awards discovery and evidence points', () => {
    expect(calculateScore({ wordsFound: 10, evidenceCollected: 10, solved: false, hintsUsed: 0, failedAttempts: 0 })).toBe(100)
  })

  it('adds deduction points and applies penalties', () => {
    expect(calculateScore({ wordsFound: 10, evidenceCollected: 10, solved: true, hintsUsed: 2, failedAttempts: 1 })).toBe(165)
  })
})
