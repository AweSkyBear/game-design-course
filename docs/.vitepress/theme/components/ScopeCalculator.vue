<script setup lang="ts">
// <ScopeCalculator /> — turns a content list into calendar months.
import { computed, reactive, ref } from 'vue'

const rows = reactive([
  { name: 'Core mechanic & controls', count: 1, days: 15 },
  { name: 'Levels / encounters', count: 12, days: 3 },
  { name: 'Enemies / obstacles / pieces', count: 8, days: 3 },
  { name: 'Systems (shop, save, progression)', count: 3, days: 8 },
  { name: 'Screens & menus', count: 8, days: 1.5 },
  { name: 'Music tracks & sound sets', count: 5, days: 2 },
])
const hours = ref(15)
const people = ref(1)
const buffer = ref(100)
const base = computed(() => rows.reduce((s, r) => s + (r.count || 0) * (r.days || 0), 0))
const months = computed(() => (base.value * 8 * (1 + buffer.value / 100)) / (hours.value * people.value) / 4.33)
const verdict = computed(() => {
  const m = months.value
  if (m <= 3) return 'A small game. Realistic, and a good first release.'
  if (m <= 9) return 'A serious small game. Prove the core is fun before you commit to the content.'
  if (m <= 24) return 'Medium territory. You need a vertical slice, milestones and a plan for money or stamina.'
  return 'Too big for this team as written. Cut the rows with the highest count × days first.'
})
const add = () => rows.push({ name: 'New item', count: 1, days: 1 })
</script>

<template>
  <section class="tool">
    <header><span class="badge">🛠 TOOL</span><strong>Scope calculator</strong></header>
    <div class="scroll">
      <table>
        <thead><tr><th>What you must make</th><th>How many</th><th>Days each</th><th>Days</th><th></th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="i">
            <td><input v-model="r.name" class="name" :aria-label="`Item ${i + 1} name`" /></td>
            <td><input v-model.number="r.count" type="number" min="0" :aria-label="`${r.name}: how many`" /></td>
            <td><input v-model.number="r.days" type="number" min="0" step="0.5" :aria-label="`${r.name}: days each`" /></td>
            <td>{{ ((r.count || 0) * (r.days || 0)).toFixed(1) }}</td>
            <td><button :aria-label="`Remove ${r.name}`" @click="rows.splice(i, 1)">✕</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <button @click="add">Add row</button>
    <div class="controls" style="margin-top: 12px">
      <label><span>Hours per week, per person <b>{{ hours }}</b></span><input v-model.number="hours" type="range" min="3" max="40" /></label>
      <label><span>People <b>{{ people }}</b></span><input v-model.number="people" type="range" min="1" max="15" /></label>
      <label><span>Buffer for iteration, bugs, polish, launch <b>{{ buffer }}%</b></span><input v-model.number="buffer" type="range" min="0" max="300" step="10" /></label>
    </div>
    <p class="verdict"><strong>{{ base.toFixed(0) }} working days → about {{ months.toFixed(1) }} calendar months.</strong> {{ verdict }}</p>
  </section>
</template>

<style scoped>
.scroll { overflow-x: auto; }
table { margin: 4px 0 10px !important; }
input { width: 76px; border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 4px 6px; background: var(--vp-c-bg); color: var(--vp-c-text-1); }
input.name { width: 230px; }
.controls input { width: 100%; border: 0; padding: 0; }
</style>
