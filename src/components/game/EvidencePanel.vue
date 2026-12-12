<script setup lang="ts">
import { computed } from 'vue'
import type { Evidence } from '../../data/case001'

const props = defineProps<{
  evidence: Evidence[]
  foundWords: string[]
  selectedEvidenceId: string | null
}>()

defineEmits<{ select: [id: string] }>()

const selectedEvidence = computed(() =>
  props.evidence.find(item => item.id === props.selectedEvidenceId &&
    props.foundWords.includes(item.word)),
)
</script>

<template>
  <section class="evidence-panel">
    <div class="game-panel-heading"><span>EVIDENCE FILES</span><small>{{ foundWords.length }} / {{ evidence.length }} UNLOCKED</small></div>
    <div class="evidence-layout">
      <div class="evidence-list">
        <button
          v-for="item in evidence"
          :key="item.id"
          type="button"
          :disabled="!foundWords.includes(item.word)"
          :class="{ active: selectedEvidenceId === item.id }"
          @click="$emit('select', item.id)"
        >
          <span>{{ item.reference }}</span>
          <strong>{{ foundWords.includes(item.word) ? item.title : 'UNLOCKED BY DISCOVERY' }}</strong>
          <small>{{ foundWords.includes(item.word) ? item.category : 'LOCKED' }}</small>
        </button>
      </div>
      <article v-if="selectedEvidence" class="evidence-detail">
        <p>{{ selectedEvidence.reference }} / {{ selectedEvidence.category }}</p>
        <h3>{{ selectedEvidence.title }}</h3>
        <dl>
          <div><dt>Description</dt><dd>{{ selectedEvidence.description }}</dd></div>
          <div><dt>Investigation findings</dt><dd>{{ selectedEvidence.findings }}</dd></div>
          <div><dt>Relevance</dt><dd>{{ selectedEvidence.relevance }}</dd></div>
        </dl>
      </article>
      <article v-else class="evidence-detail evidence-empty">
        <p>SELECT UNLOCKED EVIDENCE</p>
        <h3>Evidence details will appear here.</h3>
      </article>
    </div>
  </section>
</template>
