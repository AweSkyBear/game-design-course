<script setup lang="ts">
// <LensDeck /> — draw random lenses to review a design with.
import { computed, ref } from 'vue'
import { lenses, lensGroups, type Lens } from '../lenses'

const group = ref('All')
const pool = computed(() => (group.value === 'All' ? lenses : lenses.filter((l) => l.group === group.value)))
const hand = ref<Lens[]>(lenses.slice(0, 3)) // fixed first hand keeps server and client markup equal
function draw() {
  hand.value = pool.value
    .map((l) => [Math.random(), l] as const)
    .sort((a, b) => a[0] - b[0])
    .slice(0, 3)
    .map(([, l]) => l)
}
</script>

<template>
  <section class="tool">
    <header>
      <span class="badge">🛠 TOOL</span><strong>Lens deck</strong>
      <select v-model="group" aria-label="Lens group" @change="draw">
        <option>All</option><option v-for="g in lensGroups" :key="g">{{ g }}</option>
      </select>
      <button class="primary" @click="draw">Draw three</button>
    </header>
    <div class="hand">
      <article v-for="l in hand" :key="l.name">
        <small>{{ l.group }}</small>
        <strong>{{ l.name }}</strong>
        <p>{{ l.ask }}</p>
      </article>
    </div>
    <small class="src">{{ lenses.length }} lenses. Names from Jesse Schell's <em>The Art of Game Design</em>; questions written for this course.</small>
  </section>
</template>

<style scoped>
.hand { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
article { display: flex; flex-direction: column; gap: 4px; padding: 14px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg); }
article small { color: var(--vp-c-brand-1); font-weight: 600; }
article p { margin: 0 !important; font-size: 14px; line-height: 1.5; }
.src { display: block; margin-top: 10px; color: var(--vp-c-text-2); }
</style>
