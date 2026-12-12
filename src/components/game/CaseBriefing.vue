<script setup lang="ts">
import type { Case001 } from '../../data/case001'

defineProps<{ caseData: Case001 }>()
defineEmits<{ begin: [] }>()
</script>

<template>
  <section class="case-briefing">
    <div class="case-briefing-main">
      <p class="case-eyebrow">CASE NO. {{ caseData.number }} / {{ caseData.difficulty }}</p>
      <h1>{{ caseData.title }}</h1>
      <p class="case-tagline">Every clue matters. Every word has a purpose.</p>
      <p class="case-summary">{{ caseData.incidentSummary }}</p>
      <div class="victim-card">
        <span>VICTIM / CASE RECORD</span>
        <h2>{{ caseData.victim.name }}</h2>
        <p>{{ caseData.victim.occupation }}</p>
        <p>{{ caseData.victim.description }}</p>
      </div>
      <button type="button" class="case-primary-button" @click="$emit('begin')">Begin Investigation <span>↗</span></button>
    </div>
    <aside class="case-suspect-overview">
      <p>PERSONS OF INTEREST / 04</p>
      <article v-for="(suspect, index) in caseData.suspects" :key="suspect.id">
        <span>0{{ index + 1 }}</span>
        <div><h2>{{ suspect.name }}</h2><p>{{ suspect.occupation }}</p><small>{{ suspect.relationship }}</small></div>
      </article>
      <div class="case-instructions">
        <h2>Investigation instructions</h2>
        <p>Find the hidden words to unlock evidence. Revisit every record, connect the timeline and submit a complete deduction.</p>
      </div>
    </aside>
  </section>
</template>
