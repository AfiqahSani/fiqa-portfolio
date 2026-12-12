import { describe, expect, it } from 'vitest'
import { case001 } from '../data/case001'
import { validateCaseSolution } from './validateCaseSolution'

describe('case solution validation', () => {
  it('accepts only the complete correct combination', () => {
    expect(validateCaseSolution({
      suspect: case001.solution.suspect,
      method: case001.solution.method,
      location: case001.solution.location,
    }, case001.solution)).toBe(true)

    expect(validateCaseSolution({
      suspect: case001.solution.suspect,
      method: case001.solution.method,
      location: 'Archive room',
    }, case001.solution)).toBe(false)
  })
})
