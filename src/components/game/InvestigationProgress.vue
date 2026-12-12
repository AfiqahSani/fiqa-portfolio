<script setup lang="ts">
defineProps<{
  stage: string
  wordsFound: number
  wordsTotal: number
  evidenceCount: number
  score: number
  maxScore: number
}>()
</script>

<template>
  <section class="investigation-progress" aria-label="Investigation progress">
    <div><span>CURRENT STAGE</span><strong>{{ stage.toUpperCase() }}</strong></div>
    <div><span>WORDS FOUND</span><strong>{{ wordsFound }} / {{ wordsTotal }}</strong></div>
    <div><span>EVIDENCE</span><strong>{{ evidenceCount }} / {{ wordsTotal }}</strong></div>
    <div><span>SCORE</span><strong>{{ score }} / {{ maxScore }}</strong></div>
  </section>
</template>
