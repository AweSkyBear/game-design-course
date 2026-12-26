<script setup lang="ts">
// Single-series line or bar chart with hover readout and a table view. Used by the design tools.
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    points: { x: number | string; y: number }[]
    kind?: 'line' | 'bar'
    xLabel: string
    yLabel: string
    format?: (n: number) => string
    max?: number
  }>(),
  { kind: 'line', format: (n: number) => String(Math.round(n)) },
)
const W = 640
const H = 230
const L = 58
const R = 14
const T = 28
const B = 40
const hover = ref<number>()
const showTable = ref(false)

function niceMax(v: number) {
  if (v <= 0) return 10
  const p = 10 ** Math.floor(Math.log10(v))
  return ([1, 2, 2.5, 5, 10].find((s) => s * p >= v) ?? 10) * p
}
const top = computed(() => props.max ?? niceMax(Math.max(...props.points.map((p) => p.y))))
const slot = computed(() => (W - L - R) / props.points.length)
const xAt = (i: number) =>
  props.kind === 'bar'
    ? L + slot.value * (i + 0.5)
    : L + (i * (W - L - R)) / Math.max(1, props.points.length - 1)
const yAt = (v: number) => H - B - (Math.min(v, top.value) / top.value) * (H - B - T)
const path = computed(() => props.points.map((p, i) => `${i ? 'L' : 'M'}${xAt(i)},${yAt(p.y)}`).join(' '))
const ticks = computed(() => [0, 0.5, 1].map((t) => t * top.value))
const xTicks = computed(() => {
  const n = props.points.length
  const every = Math.max(1, Math.ceil(n / 9))
  return props.points.map((p, i) => ({ i, x: p.x })).filter(({ i }) => i % every === 0)
})
function move(e: PointerEvent) {
  const box = (e.currentTarget as SVGElement).getBoundingClientRect()
  const x = ((e.clientX - box.left) / box.width) * W
  const n = props.points.length
  const i = props.kind === 'bar' ? Math.floor((x - L) / slot.value) : Math.round(((x - L) / (W - L - R)) * (n - 1))
  hover.value = Math.max(0, Math.min(n - 1, i))
}
</script>

<template>
  <div>
    <svg
      :viewBox="`0 0 ${W} ${H}`"
      role="img"
      :aria-label="`${yLabel} by ${xLabel}`"
      @pointermove="move"
      @pointerleave="hover = undefined"
    >
      <text :x="L" y="16">
        {{ hover === undefined ? yLabel : `${xLabel} ${points[hover].x}: ${format(points[hover].y)}` }}
      </text>
      <g v-for="t in ticks" :key="t">
        <line class="axis" :x1="L" :x2="W - R" :y1="yAt(t)" :y2="yAt(t)" />
        <text :x="L - 6" :y="yAt(t) + 4" text-anchor="end">{{ format(t) }}</text>
      </g>
      <text v-for="t in xTicks" :key="t.i" :x="xAt(t.i)" :y="H - B + 16" text-anchor="middle">{{ t.x }}</text>
      <text :x="(L + W - R) / 2" :y="H - 6" text-anchor="middle">{{ xLabel }}</text>
      <template v-if="kind === 'line'">
        <path class="line" :d="path" />
        <template v-if="hover !== undefined">
          <line class="axis" :x1="xAt(hover)" :x2="xAt(hover)" :y1="T" :y2="H - B" />
          <circle class="mark" :cx="xAt(hover)" :cy="yAt(points[hover].y)" r="5" />
        </template>
      </template>
      <template v-else>
        <rect
          v-for="(p, i) in points"
          :key="i"
          class="mark"
          :x="xAt(i) - Math.max(1, slot - 2) / 2"
          :width="Math.max(1, slot - 2)"
          :y="yAt(p.y)"
          :height="H - B - yAt(p.y)"
          rx="2"
          :opacity="hover === undefined || hover === i ? 1 : 0.45"
        />
      </template>
    </svg>
    <button class="tbl" @click="showTable = !showTable">{{ showTable ? 'Hide' : 'Show' }} data table</button>
    <div v-if="showTable" class="scroll">
      <table>
        <thead><tr><th>{{ xLabel }}</th><th>{{ yLabel }}</th></tr></thead>
        <tbody><tr v-for="p in points" :key="p.x"><td>{{ p.x }}</td><td>{{ format(p.y) }}</td></tr></tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tbl { margin-top: 8px; }
.scroll { max-height: 220px; overflow: auto; }
</style>
