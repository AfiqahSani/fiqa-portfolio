import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCaseFiles } from './useCaseFiles'

afterEach(() => {
  vi.unstubAllGlobals()
})

function stubStorage() {
  vi.stubGlobal('localStorage', {
    getItem: vi.fn(() => null),
    setItem: vi.fn(),
    removeItem: vi.fn(),
  })
}

describe('Case Files investigation state', () => {
  it('unlocks evidence once and prevents duplicate discovery', () => {
    stubStorage()
    const investigation = useCaseFiles()
    expect(investigation.discoverWord('LEDGER')).toBe(true)
    expect(investigation.discoverWord('LEDGER')).toBe(false)
    expect(investigation.foundEvidence.value.map(item => item.word)).toEqual(['LEDGER'])
  })

  it('requires all three deduction categories and resets replay state', () => {
    stubStorage()
    const investigation = useCaseFiles()
    investigation.deduction.value = { suspect: 'Nora Vale', method: '', location: 'Greenhouse' }
    expect(investigation.submitDeduction()).toBe(false)

    investigation.deduction.value = {
      suspect: 'Nora Vale',
      method: 'Night Bloom toxin in tea',
      location: 'Greenhouse',
    }
    expect(investigation.submitDeduction()).toBe(true)
    expect(investigation.stage.value).toBe('resolution')

    investigation.replay()
    expect(investigation.stage.value).toBe('briefing')
    expect(investigation.foundWords.value).toEqual([])
    expect(investigation.deduction.value).toEqual({ suspect: '', method: '', location: '' })
  })
})
