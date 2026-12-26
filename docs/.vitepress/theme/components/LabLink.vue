<script setup lang="ts">
// <LabLink time="60 min" :files="['core-loop-card.md']" /> — downloads for a design lab's worksheets.
import { withBase } from 'vitepress'
defineProps<{ files: string[]; time?: string; need?: string }>()
</script>

<template>
  <div class="lab">
    <div class="h">🧪 Design lab<span v-if="time"> · {{ time }}</span></div>
    <p v-if="need">You need: {{ need }}</p>
    <div class="links">
      <a v-for="f in files" :key="f" :href="withBase('/templates/' + f)" :download="f" target="_self">⬇ {{ f }}</a>
    </div>
  </div>
</template>

<style scoped>
.lab { margin: 20px 0; padding: 14px 18px; border-radius: 14px; border: 1px solid var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.h { font-weight: 600; }
.lab p { margin: 6px 0 !important; font-size: 14px; }
.links { display: flex; gap: 8px 18px; flex-wrap: wrap; font-size: 14px; }
</style>
