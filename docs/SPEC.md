# SPEC: Site, components & authoring guide

Scope: everything under `docs/`. Parent: [../SPEC.md](../SPEC.md).

## 1. Platform

- VitePress 1.6, `cleanUrls`, local search. `SPEC.md` files and `public/**` are not published as pages.
- `.vitepress/course.ts` generates sidebar, lesson header, "mark complete", "up next" and the progress page. New lesson = entry there + `.md` file.
- `DOCS_BASE` sets the base path (GitHub Pages: `/<repo>/`). Progress lives in `localStorage`.

## 2. Components (global)

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Narrated, animated walkthrough. Step kinds: `req` (default), `res`, `event`, `error`, `self`; without `from`/`to` it is a note |
| `<Quiz :questions />` | Multiple choice with explanations |
| `<VideoEmbed id title author />` | Click-to-load YouTube (nocookie) |
| `<LabLink time need :files />` | Worksheet downloads from `public/templates/` |
| `<CourseProgress />` | Dashboard |
| `<LensDeck />` `<InterestCurve />` `<EconomySim />` `<ProgressionLab />` `<LootLab />` `<ScopeCalculator />` | Interactive tools |

`LessonMeta` and `LessonFooter` are injected automatically. Do not add them in Markdown.

## 3. Lesson template

````md
# Title

> After this lesson you can … (one sentence)

## Why it matters
## (concept sections: prose, tables, callouts)

::: tip 🎮 In the wild
:::
::: info 🔍 Through a lens: Name
:::
::: info 🤖 AI note
:::

## ▶ Walkthrough

<SequencePlayer
  title="…"
  :actors="[{ id: 'p', label: 'Player', icon: '🎮' }, { id: 'g', label: 'Game', icon: '🧩' }]"
  :steps="[
    { from: 'p', to: 'g', label: 'up to 40 characters', say: 'What the narrator says.' },
  ]"
/>

## 🎬 Watch        (optional, verified ID only)
## Try it
## Common pitfalls
## Quiz
## Key takeaways
````

Rules checked by `npm run verify:lessons`: at least 900 words, walkthrough, quiz, *Try it* and takeaways present, quiz answers in range, actor ids known, labels ≤ 40 characters, no blank lines inside component tags, worksheets exist.

Inside component attributes: single-quoted strings, no apostrophes or double quotes in the text. No double curly braces in prose.

## 4. Voice

- Address the reader as "you". Short sentences, concrete examples, no jargon without an explanation.
- Schell's ideas in our own words with a credit, never as a quotation. His name is spelled **Jesse Schell**.
- Facts that age (sales, laws, platform rules) carry a date and a source on `reference/resources.md`.
- Invented tests, numbers and people are recognisable as examples.
- People whose pronouns are not known: *they*.

## 5. Adding a worksheet

File in `public/templates/`, then `<LabLink>` and `<<< @/public/templates/x.md` in the lab, then a row in `reference/templates.md`.
