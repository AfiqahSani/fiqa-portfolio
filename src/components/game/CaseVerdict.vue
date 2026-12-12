<script setup lang="ts">
import type { CaseSolution } from '../../data/case001'

defineProps<{
  solution: CaseSolution
  score: number
  attempts: number
  hintCount: number
}>()
defineEmits<{ replay: [] }>()
</script>

<template>
  <section class="case-verdict">
    <p class="case-eyebrow">CASE STATUS / SOLVED</p>
    <h1>The Last Bloom</h1>
    <p class="verdict-lead">The complete deduction is correct. The evidence establishes one defensible sequence of events.</p>
    <div class="verdict-summary">
      <div><span>CULPRIT</span><strong>{{ solution.suspect }}</strong></div>
      <div><span>METHOD</span><strong>{{ solution.method }}</strong></div>
      <div><span>LOCATION</span><strong>{{ solution.location }}</strong></div>
    </div>
    <article class="verdict-section">
      <h2>Motive</h2>
      <p>{{ solution.motive }}</p>
    </article>
    <article class="verdict-section">
      <h2>Sequence of events</h2>
      <ol><li v-for="(item, index) in solution.sequence" :key="item"><span>0{{ index + 1 }}</span>{{ item }}</li></ol>
    </article>
    <article class="verdict-section">
      <h2>Evidence that closes the case</h2>
      <ul><li v-for="item in solution.evidence" :key="item">{{ item }}</li></ul>
    </article>
    <article class="verdict-section">
      <h2>False alibis</h2>
      <ul><li v-for="item in solution.falseAlibis" :key="item">{{ item }}</li></ul>
    </article>
    <article class="verdict-section">
      <h2>Red herrings</h2>
      <ul><li v-for="item in solution.redHerrings" :key="item">{{ item }}</li></ul>
    </article>
    <article class="verdict-section">
      <h2>Why the others were innocent</h2>
      <dl><div v-for="item in solution.innocentSuspects" :key="item.name"><dt>{{ item.name }}</dt><dd>{{ item.reason }}</dd></div></dl>
    </article>
    <div class="verdict-score">
      <div><span>FINAL SCORE</span><strong>{{ score }} / 180</strong></div>
      <div><span>DEDUCTION ATTEMPTS</span><strong>{{ attempts }}</strong></div>
      <div><span>HINTS USED</span><strong>{{ hintCount }}</strong></div>
    </div>
    <div class="verdict-actions">
      <button type="button" class="case-primary-button" @click="$emit('replay')">Replay Case <span>↗</span></button>
      <RouterLink class="case-secondary-button" to="/">Back to Portfolio <span>↗</span></RouterLink>
    </div>
  </section>
</template>
