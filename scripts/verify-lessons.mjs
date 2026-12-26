// Checks that every lesson in docs/.vitepress/course.ts exists, every module has a SPEC.md,
// every lesson has the required building blocks, quiz answers are in range, walkthrough actors
// exist, and every worksheet a lab links to is on disk.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { modules, reference } from '../docs/.vitepress/course.ts'

let problems = 0
let lessons = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}
// Component attributes are plain JS literals written by the course authors.
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`:${name}="([^"]*)"`))
  return m ? new Function(`return (${m[1]})`)() : undefined
}

for (const m of [...modules, { base: reference.base, lessons: reference.pages }]) {
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(`${dir}SPEC.md missing`)
  for (const { slug } of m.lessons) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    const isCapstone = dir.includes('12-capstones')
    if (/^\d\d-/.test(slug) && !isCapstone) {
      lessons++
      if (!t.includes('<SequencePlayer')) warn(`${file}: no <SequencePlayer> walkthrough`)
      if (!t.includes('<Quiz')) warn(`${file}: no <Quiz>`)
      if (!/## Key takeaways/i.test(t)) warn(`${file}: no "Key takeaways" section`)
      if (!/## Try it/i.test(t)) warn(`${file}: no "Try it" exercise`)
      const words = t.split(/\s+/).length
      if (words < 900) warn(`${file}: only ${words} words`)
    }
    if (slug === 'lab' && !t.includes('<LabLink')) warn(`${file}: no <LabLink>`)
    try {
      for (const [tag] of t.matchAll(/<SequencePlayer[\s\S]*?\/>/g)) {
        const ids = new Set(attr(tag, 'actors').map((a) => a.id))
        const steps = attr(tag, 'steps')
        if (/\n\s*\n/.test(tag)) warn(`${file}: blank line inside a component tag`)
        for (const s of steps) {
          for (const id of [s.from, s.to, ...[s.over ?? []].flat()])
            if (id && !ids.has(id)) warn(`${file}: unknown actor "${id}"`)
          if ((s.label ?? '').length > 40) warn(`${file}: label too long "${s.label}"`)
          if (!s.say) warn(`${file}: step without narration`)
        }
      }
      for (const [tag] of t.matchAll(/<Quiz[\s\S]*?\/>/g))
        for (const q of attr(tag, 'questions'))
          if (!q.options[q.answer] || !q.explain) warn(`${file}: bad quiz item "${q.q}"`)
      for (const [tag] of t.matchAll(/<LabLink[\s\S]*?\/>/g))
        for (const f of attr(tag, 'files'))
          if (!existsSync(join('docs/public/templates', f))) warn(`${file}: worksheet ${f} missing`)
    } catch (e) {
      warn(`${file}: cannot parse component data (${e.message})`)
    }
  }
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules, ${lessons} lessons look complete`)
process.exit(problems ? 1 : 0)
