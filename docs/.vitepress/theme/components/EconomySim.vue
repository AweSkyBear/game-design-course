<script setup lang="ts">
// <EconomySim /> — one currency, one faucet, one sink, optional reinvestment.
import { computed, ref } from 'vue'
import MiniChart from './MiniChart.vue'

const start = ref(50)
const faucet = ref(20)
const sink = ref(15)
const reinvest = ref(0)

const points = computed(() => {
  let gold = start.value
  const out = [{ x: 0, y: gold }]
  for (let m = 1; m <= 60; m++) {
    gold = Math.max(0, gold + faucet.value * (1 + reinvest.value / 100) ** (m - 1) - sink.value)
    out.push({ x: m, y: gold })
  }
  return out
})
const verdict = computed(() => {
  const end = points.value.at(-1)!.y
  const broke = points.value.findIndex((p) => p.y === 0)
  if (broke > 0 && end === 0) return `Players are broke by minute ${broke} and stay broke. Every purchase is off the table, so there are no choices left.`
  if (broke > 0) return `Players hit zero at minute ${broke}, then recover. That can be a tense early game, or the moment beginners quit.`
  if (end > faucet.value * 60) return 'Runaway growth: reinvestment compounds and currency loses meaning. Add a sink that scales with wealth.'
  if (end > sink.value * 20) return 'Steady surplus. Fine in a short game; in a long one players stop caring about price. Add things worth saving for.'
  return 'Money stays tight and in play. Prices are likely to feel like real decisions.'
})
</script>

<template>
  <section class="tool">
    <header><span class="badge">🛠 TOOL</span><strong>Faucet &amp; sink simulator</strong></header>
    <div class="controls">
      <label><span>Starting gold <b>{{ start }}</b></span><input v-model.number="start" type="range" min="0" max="500" step="10" /></label>
      <label><span>Faucet: gold earned per minute <b>{{ faucet }}</b></span><input v-model.number="faucet" type="range" min="0" max="100" /></label>
      <label><span>Sink: gold spent per minute <b>{{ sink }}</b></span><input v-model.number="sink" type="range" min="0" max="100" /></label>
      <label><span>Income growth per minute (reinvestment) <b>{{ reinvest }}%</b></span><input v-model.number="reinvest" type="range" min="0" max="15" /></label>
    </div>
    <MiniChart :points="points" x-label="Minute" y-label="Gold in the player's pocket" />
    <p class="verdict">{{ verdict }}</p>
  </section>
</template>
