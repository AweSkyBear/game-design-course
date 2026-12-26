<script setup lang="ts">
// <LootLab /> — exact distribution of "tries until the drop", with an optional pity timer.
import { computed, ref } from 'vue'
import MiniChart from './MiniChart.vue'

const rate = ref(5)
const usePity = ref(false)
const pity = ref(40)

// pmf[i] = chance that the first drop is on try i+1
const pmf = computed(() => {
  const p = rate.value / 100
  const out: number[] = []
  let alive = 1
  const cap = usePity.value ? pity.value : 3000
  for (let i = 1; i <= cap && alive > 1e-6; i++) {
    const hit = usePity.value && i === cap ? alive : alive * p
    out.push(hit)
    alive -= hit
  }
  return out
})
const pct = (q: number) => {
  let c = 0
  for (let i = 0; i < pmf.value.length; i++) {
    c += pmf.value[i]
    if (c >= q) return i + 1
  }
  return pmf.value.length
}
const mean = computed(() => pmf.value.reduce((s, p, i) => s + p * (i + 1), 0))
const points = computed(() => {
  const n = Math.max(10, Math.min(pct(0.99), pmf.value.length))
  let c = 0
  const all = pmf.value.slice(0, n).map((p) => (c += p) && c * 100)
  const step = Math.max(1, Math.ceil(n / 60))
  return all.map((y, i) => ({ x: i + 1, y })).filter((_, i) => i % step === 0 || i === all.length - 1)
})
</script>

<template>
  <section class="tool">
    <header><span class="badge">🛠 TOOL</span><strong>Drop rate &amp; pity lab</strong></header>
    <div class="controls">
      <label><span>Drop chance per try <b>{{ rate }}%</b></span><input v-model.number="rate" type="range" min="1" max="50" /></label>
      <label><span>Pity timer <b>{{ usePity ? 'on' : 'off' }}</b></span>
        <select v-model="usePity"><option :value="false">Off: pure chance</option><option :value="true">On: guaranteed by try N</option></select></label>
      <label v-if="usePity"><span>Guaranteed on try <b>{{ pity }}</b></span><input v-model.number="pity" type="range" min="2" max="200" /></label>
    </div>
    <MiniChart :points="points" x-label="Try" y-label="Players who have the item by this try" :max="100" :format="(n: number) => n.toFixed(0) + '%'" />
    <p class="verdict">
      Average player: <strong>{{ mean.toFixed(1) }} tries</strong>. Half have it by try <strong>{{ pct(0.5) }}</strong>.
      The unluckiest 1 in 20 needs <strong>{{ pct(0.95) }}</strong>{{ usePity ? '' : ' or more' }}, and 1 in 100 needs <strong>{{ pct(0.99) }}</strong>{{ usePity ? '' : ' or more' }}.
      Design for those last two numbers: they are the players who quit and write the review.
    </p>
  </section>
</template>
