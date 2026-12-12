<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Suspect } from '../../data/case001'

type Deduction = {
  suspect: string
  method: string
  location: string
}

const props = defineProps<{
  suspects: Suspect[]
  methods: string[]
  locations: string[]
  modelValue: Deduction
  feedback: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Deduction]
  submit: []
}>()

const local = ref<Deduction>({ ...props.modelValue })

watch(() => props.modelValue, value => {
  local.value = { ...value }
}, { deep: true })

function update(field: keyof Deduction, value: string) {
  local.value[field] = value
  emit('update:modelValue', { ...local.value })
}
</script>

<template>
  <section class="deduction-form">
    <div class="game-panel-heading"><span>FINAL DEDUCTION</span><small>ALL THREE ANSWERS REQUIRED</small></div>
    <p class="deduction-intro">Select a complete combination. The case is not solved by identifying only the suspect.</p>
    <div class="deduction-grid">
      <label>
        <span>CULPRIT</span>
        <select :value="local.suspect" @change="update('suspect', ($event.target as HTMLSelectElement).value)">
          <option value="">Select suspect</option>
          <option v-for="suspect in suspects" :key="suspect.id" :value="suspect.name">{{ suspect.name }}</option>
        </select>
      </label>
      <label>
        <span>METHOD</span>
        <select :value="local.method" @change="update('method', ($event.target as HTMLSelectElement).value)">
          <option value="">Select method</option>
          <option v-for="method in methods" :key="method" :value="method">{{ method }}</option>
        </select>
      </label>
      <label>
        <span>LOCATION</span>
        <select :value="local.location" @change="update('location', ($event.target as HTMLSelectElement).value)">
          <option value="">Select location</option>
          <option v-for="location in locations" :key="location" :value="location">{{ location }}</option>
        </select>
      </label>
    </div>
    <p v-if="feedback" class="deduction-feedback" aria-live="polite">{{ feedback }}</p>
    <button type="button" class="case-primary-button" @click="$emit('submit')">Submit Final Verdict <span>↗</span></button>
  </section>
</template>
