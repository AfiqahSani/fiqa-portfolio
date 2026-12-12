<script setup lang="ts">
import { watch } from 'vue'
import CaseBriefing from '../components/game/CaseBriefing.vue'
import CaseVerdict from '../components/game/CaseVerdict.vue'
import DeductionForm from '../components/game/DeductionForm.vue'
import EvidencePanel from '../components/game/EvidencePanel.vue'
import HintPanel from '../components/game/HintPanel.vue'
import InvestigationProgress from '../components/game/InvestigationProgress.vue'
import SuspectPanel from '../components/game/SuspectPanel.vue'
import WordSearchGrid from '../components/game/WordSearchGrid.vue'
import { useCaseFiles } from '../composables/useCaseFiles'
import { case001 } from '../data/case001'

const {
  stage,
  foundWords,
  foundEvidence,
  hintCount,
  attempts,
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
} = useCaseFiles()

function onDiscover(word: string) {
  const discovered = discoverWord(word)
  if (!discovered) feedback.value = 'That word has already been discovered.'
}

function onInvalidSelection() {
  feedback.value = 'No target word matched that straight-line selection.'
}

function returnToInvestigation() {
  stage.value = 'investigation'
}

watch(stage, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<template>
  <div class="case-files-app">
    <header class="case-files-header">
      <RouterLink to="/" class="case-files-back">← BACK TO PORTFOLIO</RouterLink>
      <div><span>THE CASE FILES</span><small>CASE NO. {{ case001.number }} / {{ case001.difficulty }}</small></div>
      <RouterLink to="/" class="case-files-brand">AS<span>.</span></RouterLink>
    </header>

    <main>
      <CaseBriefing v-if="stage === 'briefing'" :case-data="case001" @begin="begin" />

      <template v-else-if="stage === 'investigation'">
        <InvestigationProgress
          :stage="stage"
          :words-found="foundWords.length"
          :words-total="case001.words.length"
          :evidence-count="foundEvidence.length"
          :score="score"
          :max-score="180"
        />
        <section class="case-investigation">
          <div class="investigation-heading">
            <div><p>CASE NO. {{ case001.number }} / WORD SEARCH INVESTIGATION</p><h1>Find the evidence.</h1></div>
            <div class="investigation-meter"><span>INVESTIGATION PROGRESS</span><strong>{{ progress }}%</strong><i><b :style="{ width: `${progress}%` }"></b></i></div>
          </div>
          <p v-if="feedback" class="game-feedback" aria-live="polite">{{ feedback }}</p>
          <div class="puzzle-layout">
            <div class="puzzle-board">
              <div class="game-panel-heading"><span>WORD SEARCH GRID</span><small>DRAG IN ANY DIRECTION</small></div>
              <WordSearchGrid
                :grid="case001.grid"
                :words="case001.words"
                :found-words="foundWords"
                @discover="onDiscover"
                @invalid="onInvalidSelection"
              />
            </div>
            <aside class="word-list">
              <div class="game-panel-heading"><span>HIDDEN WORDS</span><small>{{ foundWords.length }} FOUND</small></div>
              <p v-for="item in case001.words" :key="item.word" :class="{ found: foundWords.includes(item.word) }">
                <span>{{ foundWords.includes(item.word) ? '✓' : '○' }}</span>{{ item.word }}
              </p>
              <HintPanel :hint="currentHint" :hint-count="hintCount" @hint="useHint" />
            </aside>
          </div>
          <EvidencePanel
            :evidence="case001.evidence"
            :found-words="foundWords"
            :selected-evidence-id="selectedEvidence"
            @select="selectedEvidence = $event"
          />
          <SuspectPanel :suspects="case001.suspects" />
          <div class="deduction-unlock">
            <div><span>FINAL DEDUCTION</span><p>{{ canDeduce ? 'Every evidence file is unlocked. The deduction stage is ready.' : 'Discover every hidden word to unlock the final deduction.' }}</p></div>
            <button type="button" :disabled="!canDeduce" @click="openDeduction">Open Final Deduction <span>↗</span></button>
          </div>
        </section>
      </template>

      <template v-else-if="stage === 'deduction'">
        <InvestigationProgress
          :stage="stage"
          :words-found="foundWords.length"
          :words-total="case001.words.length"
          :evidence-count="foundEvidence.length"
          :score="score"
          :max-score="180"
        />
        <section class="case-deduction">
          <div class="investigation-heading">
            <div><p>CASE NO. {{ case001.number }} / FINAL DEDUCTION</p><h1>Connect the evidence.</h1></div>
            <button type="button" class="case-secondary-button" @click="returnToInvestigation">← Revisit Investigation</button>
          </div>
          <EvidencePanel
            :evidence="case001.evidence"
            :found-words="foundWords"
            :selected-evidence-id="selectedEvidence"
            @select="selectedEvidence = $event"
          />
          <SuspectPanel :suspects="case001.suspects" />
          <DeductionForm
            v-model="deduction"
            :suspects="case001.suspects"
            :methods="case001.answerOptions.methods"
            :locations="case001.answerOptions.locations"
            :feedback="feedback"
            @submit="submitDeduction"
          />
        </section>
      </template>

      <CaseVerdict
        v-else
        :solution="case001.solution"
        :score="score"
        :attempts="attempts"
        :hint-count="hintCount"
        @replay="replay"
      />
    </main>
  </div>
</template>
