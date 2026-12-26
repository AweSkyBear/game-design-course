<script setup lang="ts">
// <InterestCurve /> — sketch the intensity of a level or session beat by beat.
import { computed, ref } from 'vue'
import MiniChart from './MiniChart.vue'

const presets: Record<string, number[]> = {
  'Classic: hook, waves, climax, rest': [6, 3, 5, 4, 7, 5, 9, 3],
  'Flat: one long corridor': [5, 5, 5, 5, 5, 5, 5, 5],
  'All climax: no rest': [8, 9, 9, 9, 10, 9, 10, 10],
  'Slow start': [1, 1, 2, 2, 4, 6, 9, 5],
}
const preset = ref(Object.keys(presets)[0])
const beats = ref([...presets[preset.value]])
const load = () => (beats.value = [...presets[preset.value]])
const points = computed(() => beats.value.map((y, i) => ({ x: i + 1, y })))
const notes = computed(() => {
  const b = beats.value
  const max = Math.max(...b)
  const at = b.lastIndexOf(max)
  const out: string[] = []
  if (b[0] < 4) out.push('Weak hook: beat 1 gives little reason to stay.')
  if (b[0] >= max) out.push('The opening is the high point, so everything after it is a let-down.')
  if (max - Math.min(...b) < 3) out.push('Too flat: no contrast, so nothing stands out.')
  if (b.some((_, i) => i > 1 && b[i] >= 8 && b[i - 1] >= 8 && b[i - 2] >= 8)) out.push('Three or more intense beats in a row: players tire. Add a rest.')
  if (at < b.length - 3) out.push('The climax comes early. Move the peak closer to the end.')
  if (at === b.length - 1) out.push('It stops at the peak. A short wind-down lets the climax land.')
  return out.length ? out : ['Strong shape: a hook, rising waves with rests, a late climax and a wind-down.']
})
</script>

<template>
  <section class="tool">
    <header><span class="badge">🛠 TOOL</span><strong>Interest curve sketchpad</strong></header>
    <label>Start from
      <select v-model="preset" @change="load"><option v-for="(_, k) in presets" :key="k">{{ k }}</option></select>
    </label>
    <div class="controls beats">
      <label v-for="(_, i) in beats" :key="i"><span>Beat {{ i + 1 }} <b>{{ beats[i] }}</b></span>
        <input v-model.number="beats[i]" type="range" min="0" max="10" /></label>
    </div>
    <MiniChart :points="points" x-label="Beat" y-label="Intensity (0 to 10)" :max="10" />
    <ul class="verdict"><li v-for="n in notes" :key="n">{{ n }}</li></ul>
  </section>
</template>

<style scoped>
.beats { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)) !important; margin-top: 10px; }
ul.verdict { padding-left: 32px; }
</style>
