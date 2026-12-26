<script setup lang="ts">
// <ProgressionLab /> — cost curve vs income curve = time per level.
import { computed, ref } from 'vue'
import MiniChart from './MiniChart.vue'

const curve = ref<'linear' | 'power' | 'exp'>('power')
const base = ref(100)
const growth = ref(1.5)
const income = ref(50)
const incomeGrowth = ref(8)
const levels = ref(20)

function setCurve() {
  growth.value = curve.value === 'exp' ? 1.15 : curve.value === 'power' ? 1.5 : 1
}
const cost = (l: number) =>
  curve.value === 'linear'
    ? base.value * l * growth.value
    : curve.value === 'power'
      ? base.value * l ** growth.value
      : base.value * growth.value ** (l - 1)
const points = computed(() =>
  Array.from({ length: levels.value }, (_, i) => {
    const l = i + 1
    return { x: l, y: cost(l) / (income.value * (1 + incomeGrowth.value / 100) ** i) }
  }),
)
const hours = computed(() => points.value.reduce((s, p) => s + p.y, 0) / 60)
const fmt = (n: number) => (n >= 90 ? `${(n / 60).toFixed(1)} h` : `${n.toFixed(n < 10 ? 1 : 0)} min`)
const verdict = computed(() => {
  const first = points.value[0].y
  const last = points.value.at(-1)!.y
  const r = last / first
  if (r > 15) return 'Late levels take far longer than early ones. That reads as a grind wall unless new content arrives at the same pace.'
  if (r < 0.8) return 'Levels get faster over time, so income outruns cost. Rewards will feel cheaper the longer people play.'
  if (r < 1.6) return 'Nearly flat pacing: a steady drip. Good for short games, but nothing feels like a big climb.'
  return 'Early levels are quick, later ones are a climb. This is the classic shape: fast hook, longer commitment.'
})
</script>

<template>
  <section class="tool">
    <header><span class="badge">🛠 TOOL</span><strong>Progression curve lab</strong></header>
    <div class="controls">
      <label><span>Cost curve</span>
        <select v-model="curve" @change="setCurve">
          <option value="linear">Linear: base × level × k</option>
          <option value="power">Power: base × level^k</option>
          <option value="exp">Exponential: base × k^(level−1)</option>
        </select></label>
      <label><span>Growth k <b>{{ growth.toFixed(2) }}</b></span>
        <input v-model.number="growth" type="range" :min="1" :max="curve === 'exp' ? 1.6 : 3" step="0.05" /></label>
      <label><span>Base cost (XP) <b>{{ base }}</b></span><input v-model.number="base" type="range" min="20" max="500" step="10" /></label>
      <label><span>XP per minute at level 1 <b>{{ income }}</b></span><input v-model.number="income" type="range" min="10" max="200" step="5" /></label>
      <label><span>Income growth per level <b>{{ incomeGrowth }}%</b></span><input v-model.number="incomeGrowth" type="range" min="0" max="40" /></label>
      <label><span>Levels <b>{{ levels }}</b></span><input v-model.number="levels" type="range" min="5" max="50" /></label>
    </div>
    <MiniChart :points="points" x-label="Level" y-label="Time to finish each level" :format="fmt" />
    <p class="verdict"><strong>Total: {{ hours.toFixed(1) }} hours.</strong> {{ verdict }}</p>
  </section>
</template>
