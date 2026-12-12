import { computed, ref, watch } from 'vue'
import { case001 } from '../data/case001'
import { calculateScore } from '../utils/calculateScore'
import { validateCaseSolution } from '../utils/validateCaseSolution'

export type InvestigationStage = 'briefing' | 'investigation' | 'deduction' | 'resolution'

type PersistedState = {
  stage: InvestigationStage
  foundWords: string[]
  hintCount: number
  attempts: number
  solved: boolean
  deduction: {
    suspect: string
    method: string
    location: string
  }
}

const storageKey = 'case-files-001-progress'

function loadState(): PersistedState | null {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return null
    const parsed = JSON.parse(saved) as Partial<PersistedState>
    if (!parsed.stage || !Array.isArray(parsed.foundWords)) return null
    return {
      stage: parsed.stage,
      foundWords: parsed.foundWords,
      hintCount: typeof parsed.hintCount === 'number' ? parsed.hintCount : 0,
      attempts: typeof parsed.attempts === 'number' ? parsed.attempts : 0,
      solved: parsed.solved === true,
      deduction: {
        suspect: parsed.deduction?.suspect ?? '',
        method: parsed.deduction?.method ?? '',
        location: parsed.deduction?.location ?? '',
      },
    }
  } catch (error) {
    console.warn('Unable to load saved Case Files progress.', error)
    return null
  }
}

export function useCaseFiles() {
  const saved = loadState()
  const stage = ref<InvestigationStage>(saved?.stage ?? 'briefing')
  const foundWords = ref<string[]>(saved?.foundWords ?? [])
  const hintCount = ref(saved?.hintCount ?? 0)
  const attempts = ref(saved?.attempts ?? 0)
  const solved = ref(saved?.solved ?? false)
  const deduction = ref(saved?.deduction ?? { suspect: '', method: '', location: '' })
  const currentHint = ref('')
  const feedback = ref('')
  const selectedEvidence = ref<string | null>(null)

  const foundEvidence = computed(() =>
    case001.evidence.filter(item => foundWords.value.includes(item.word)),
  )
  const canDeduce = computed(() => foundWords.value.length === case001.words.length)
  const progress = computed(() =>
    Math.round((foundWords.value.length / case001.words.length) * 100),
  )
  const score = computed(() =>
    calculateScore({
      wordsFound: foundWords.value.length,
      evidenceCollected: foundEvidence.value.length,
      solved: solved.value,
      hintsUsed: hintCount.value,
      failedAttempts: attempts.value,
    }),
  )

  function saveState() {
    const state: PersistedState = {
      stage: stage.value,
      foundWords: foundWords.value,
      hintCount: hintCount.value,
      attempts: attempts.value,
      solved: solved.value,
      deduction: deduction.value,
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch (error) {
      console.warn('Unable to save Case Files progress.', error)
    }
  }

  watch([stage, foundWords, hintCount, attempts, solved, deduction], saveState, { deep: true })

  function begin() {
    stage.value = 'investigation'
  }

  function discoverWord(word: string) {
    if (!case001.words.some(item => item.word === word)) return false
    if (foundWords.value.includes(word)) return false
    foundWords.value.push(word)
    feedback.value = `${word} discovered. Evidence unlocked.`
    return true
  }

  function useHint() {
    const next = case001.words.find(item => !foundWords.value.includes(item.word))
    if (!next) {
      currentHint.value = 'Every hidden word has been discovered. Revisit the evidence and submit your deduction.'
      return
    }
    hintCount.value += 1
    currentHint.value = next.hint
  }

  function openDeduction() {
    if (!canDeduce.value) {
      feedback.value = 'Collect every piece of evidence before opening the deduction.'
      return false
    }
    stage.value = 'deduction'
    return true
  }

  function submitDeduction() {
    const answer = deduction.value
    if (!answer.suspect || !answer.method || !answer.location) {
      feedback.value = 'Select a suspect, method and location before submitting.'
      return false
    }
    const correct = validateCaseSolution(answer, case001.solution)

    if (!correct) {
      attempts.value += 1
      feedback.value = 'Your combination is inconsistent with the evidence. Revisit the timeline and statements.'
      return false
    }

    solved.value = true
    stage.value = 'resolution'
    feedback.value = 'The complete deduction is correct.'
    return true
  }

  function replay() {
    foundWords.value = []
    hintCount.value = 0
    attempts.value = 0
    solved.value = false
    deduction.value = { suspect: '', method: '', location: '' }
    currentHint.value = ''
    feedback.value = ''
    selectedEvidence.value = null
    stage.value = 'briefing'
    try {
      localStorage.removeItem(storageKey)
    } catch (error) {
      console.warn('Unable to clear saved Case Files progress.', error)
    }
  }

  return {
    stage,
    foundWords,
    foundEvidence,
    hintCount,
    attempts,
    solved,
    deduction,
    currentHint,
    feedback,
    selectedEvidence,
    canDeduce,
    progress,
    score,
    begin,
    discoverWord,
    useHint,
    openDeduction,
    submitDeduction,
    replay,
  }
}
