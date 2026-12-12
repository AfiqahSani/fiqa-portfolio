<script setup lang="ts">
import type { Suspect } from '../../data/case001'

defineProps<{ suspects: Suspect[] }>()
</script>

<template>
  <section class="suspect-panel">
    <div class="game-panel-heading"><span>PERSONS OF INTEREST</span><small>04 PROFILES</small></div>
    <article v-for="(suspect, index) in suspects" :key="suspect.id">
      <span>0{{ index + 1 }}</span>
      <div>
        <h3>{{ suspect.name }}</h3>
        <p>{{ suspect.occupation }} / {{ suspect.relationship }}</p>
        <dl>
          <div><dt>Background</dt><dd>{{ suspect.background }}</dd></div>
          <div><dt>Possible motive</dt><dd>{{ suspect.motive }}</dd></div>
          <div><dt>Claimed alibi</dt><dd>{{ suspect.alibi }}</dd></div>
          <div><dt>Evidence check</dt><dd>{{ suspect.evidence }}</dd></div>
        </dl>
      </div>
    </article>
  </section>
</template>
