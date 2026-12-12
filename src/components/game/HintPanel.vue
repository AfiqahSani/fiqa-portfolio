<script setup lang="ts">
defineProps<{ hint: string; hintCount: number }>()
defineEmits<{ hint: [] }>()
</script>

<template>
  <section class="hint-panel">
    <div><span>HINT ASSISTANCE</span><small>{{ hintCount }} used / 5-point penalty each</small></div>
    <p v-if="hint" aria-live="polite">{{ hint }}</p>
    <button type="button" @click="$emit('hint')">Request a hint <span>↗</span></button>
  </section>
</template>
