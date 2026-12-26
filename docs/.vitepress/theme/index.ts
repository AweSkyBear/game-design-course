import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SequencePlayer from './components/SequencePlayer.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import LabLink from './components/LabLink.vue'
import LensDeck from './components/LensDeck.vue'
import ProgressionLab from './components/ProgressionLab.vue'
import LootLab from './components/LootLab.vue'
import InterestCurve from './components/InterestCurve.vue'
import EconomySim from './components/EconomySim.vue'
import ScopeCalculator from './components/ScopeCalculator.vue'
import './custom.css'

const components = {
  SequencePlayer, Quiz, VideoEmbed, CourseProgress, LabLink,
  LensDeck, ProgressionLab, LootLab, InterestCurve, EconomySim, ScopeCalculator,
}

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    for (const [name, c] of Object.entries(components)) app.component(name, c)
  },
} satisfies Theme
