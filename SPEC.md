# SPEC: Game Design for Modern Games

> Master specification. Every part has its own `SPEC.md` (see [Spec index](#spec-index)). When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Enable people who love games to **design** small and medium games professionally: find an idea, choose a way of designing, prove the core, shape systems and content, document it, test it, plan production, and use AI without losing their own voice.

## 2. Audience

Hobby developers, programmers, artists, writers, students, small teams. Assumed: they play games. **Not** assumed: programming, drawing, maths beyond percentages.

**Out of scope**: engine tutorials, code, networking technology, genre encyclopedia. Sister courses cover those.

## 3. Learning format (per lesson)

Why it matters → concepts with tables and real games → **▶ narrated walkthrough** → optional **🎬 verified video** → **Try it** → pitfalls → **quiz** → takeaways. Callouts: 🎮 *In the wild*, 🔍 *Through a lens*, 🤖 *AI note*. Each module ends with a **design lab** on paper or in a spreadsheet, with a worksheet to download.

## 4. Curriculum

Order: **experience → lenses → approaches → people → systems → content → size → documents → process → AI → capstones.**

| # | Module | Lab | Depends on |
| --- | --- | --- | --- |
| 00 | Start Here | – | – |
| 01 | Foundations | Take a game apart | 00 |
| 02 | Schell's lenses | A lens review | 01 |
| 03 | Ways to design | One idea, three ways | 01, 02 |
| 04 | Players | The first five minutes | 01 |
| 05 | Systems & balance | Balance a tiny shop | 01 |
| 06 | Content & feel | A level on paper | 01, 04 |
| 07 | Small games | 48-hour design jam | 01, 03 |
| 08 | Medium games | Pillars & slice plan | 05, 07 |
| 09 | Design documents | Write the spec | 01 |
| 10 | Making the game | Run a real playtest | 01, 02 |
| 11 | Designing with AI | AI against you | 10 |
| 12 | Capstones (design only) | Six briefs, one worked example | all |

## 5. Decisions

| Concern | Choice | Reason |
| --- | --- | --- |
| Site | VitePress 1.6 + Vue, same structure as *Backend Patterns* | Familiar, static, free to host |
| Labs | Worksheets (`.md`, `.csv`) instead of code | Design only, opens anywhere |
| Schell | Paraphrased, credited, own examples, **no quotations** | Copyright and respect; readers should buy the book |
| AI | A module of its own **and** a short note in lessons; vendor-neutral | Design first; tools date quickly |
| Numbers about real games | "Reported", dated, sourced on the resources page | They are rarely confirmed |
| Invented examples | Labelled as illustrative | Never pass off as test data |

## 6. Repository layout

```
README.md  SPEC.md  package.json  netlify.toml
scripts/                      verify-lessons, verify-videos, tidekeeper-sim
docs/
  SPEC.md                     components & authoring guide
  .vitepress/course.ts        curriculum (single source of truth)
  .vitepress/theme/           components, lens data, progress, styles
  public/templates/           worksheets (single source, shown in labs through <<<)
  start/                      module 00
  modules/NN-slug/            SPEC.md, index.md, lessons, lab.md
  reference/                  decision guides, cheat sheets, templates, prompts, glossary, resources
.github/workflows/            deploy to GitHub Pages
```

## 7. Definition of done

- Every page in `course.ts` exists and follows its template (`npm run verify:lessons`).
- Every module has `SPEC.md`, `index.md` and a lab; module 12 has a worked example and a rubric instead.
- Every `<VideoEmbed>` ID exists (`npm run verify:videos`).
- `npm run docs:build` succeeds with no dead links.
- Tools, quizzes and downloads work in light and dark mode and at phone width.

## Spec index

| Part | Spec |
| --- | --- |
| Site & authoring | [docs/SPEC.md](docs/SPEC.md) |
| 00 Start Here | [docs/start/SPEC.md](docs/start/SPEC.md) |
| 01 Foundations | [docs/modules/01-foundations/SPEC.md](docs/modules/01-foundations/SPEC.md) |
| 02 Schell's lenses | [docs/modules/02-lenses/SPEC.md](docs/modules/02-lenses/SPEC.md) |
| 03 Ways to design | [docs/modules/03-design-approaches/SPEC.md](docs/modules/03-design-approaches/SPEC.md) |
| 04 Players | [docs/modules/04-players/SPEC.md](docs/modules/04-players/SPEC.md) |
| 05 Systems & balance | [docs/modules/05-systems/SPEC.md](docs/modules/05-systems/SPEC.md) |
| 06 Content & feel | [docs/modules/06-content-feel/SPEC.md](docs/modules/06-content-feel/SPEC.md) |
| 07 Small games | [docs/modules/07-small-games/SPEC.md](docs/modules/07-small-games/SPEC.md) |
| 08 Medium games | [docs/modules/08-medium-games/SPEC.md](docs/modules/08-medium-games/SPEC.md) |
| 09 Design documents | [docs/modules/09-design-docs/SPEC.md](docs/modules/09-design-docs/SPEC.md) |
| 10 Making the game | [docs/modules/10-production/SPEC.md](docs/modules/10-production/SPEC.md) |
| 11 Designing with AI | [docs/modules/11-ai/SPEC.md](docs/modules/11-ai/SPEC.md) |
| 12 Capstones | [docs/modules/12-capstones/SPEC.md](docs/modules/12-capstones/SPEC.md) |
| Reference | [docs/reference/SPEC.md](docs/reference/SPEC.md) |
