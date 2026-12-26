# Game Design for Modern Games

A free, hands-on course in designing small and medium games: from the first idea through systems, levels and documents to a
tested design that a team could build. **Design only, no programming required.**

**13 modules · 44 lessons · 11 design labs with worksheets · 6 capstones plus a complete worked example.**
Every lesson combines **text**, an **animated narrated walkthrough**, a **quiz** and progress tracking, many also a **curated video**.
Six **interactive tools** let you try things out: lens deck, interest curve, economy, progression, loot odds, scope.

| # | Module | Design lab |
| --- | --- | --- |
| 00 | Start Here: how to learn, toolkit, mental model | – |
| 01 | Foundations: experience, core loops, mechanics & dynamics, choices | Take a game apart |
| 02 | Schell's lenses: tetrad, theme, rule of the loop, interest curves, reviews | A lens review |
| 03 | Ways to design: mechanics-, toy-, experience-, story-, systems-, constraint-, player-, market-first, remix | One idea, three ways |
| 04 | Players: motivation, flow, onboarding, accessibility, ethics | The first five minutes |
| 05 | Systems & balance: economies, progression, randomness, balancing | Balance a tiny shop |
| 06 | Content & feel: levels, narrative, game feel, interfaces | A level on paper |
| 07 | Small games: scope, depth from little, case studies | 48-hour design jam |
| 08 | Medium games: pillars, vertical slices, co-op, case studies | Pillars & slice plan |
| 09 | Design documents: which one, one-pager, pitch, living GDD, specs, decision log | Write the spec |
| 10 | Making the game: phases, prototypes, playtests, planning, cutting, launch | Run a real playtest |
| 11 | Designing with AI: where it helps, prompts, prototypes & simulation, disclosure & rights | AI against you |
| 12 | Capstones: one-button arcade, puzzle, roguelite, cozy sim, mystery, co-op | Worked example *Tidekeeper*, rubric |

Plus a **reference**: decision guides, cheat sheets, templates, AI prompt library, glossary, resources.

## Run it locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run docs:build` / `docs:preview` | Builds the static site (and fails on dead links) / shows the build |
| `npm run verify:lessons` | Every lesson exists and has walkthrough, quiz, exercise and takeaways; worksheets exist |
| `npm run verify:videos` | Every embedded YouTube ID still exists |
| `npm run sim:tidekeeper` | The balance simulation from the worked example |

## Deploy for free

**GitHub Pages** (workflow included): push to a public repository on branch `main`, then **Settings → Pages → Source: GitHub Actions**.
[`deploy-docs.yml`](.github/workflows/deploy-docs.yml) builds with the correct base path.

**Netlify**: [`netlify.toml`](netlify.toml) is included. **Cloudflare Pages / Vercel**: build command `npm run docs:build`, output
`docs/.vitepress/dist`, `NODE_VERSION=24`.

## Specs & contributing

Start with [SPEC.md](SPEC.md) (master spec), then [docs/SPEC.md](docs/SPEC.md) (components & authoring guide). Each module has a SPEC of its own.
The curriculum's single source of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts), and the worksheets live in
[`docs/public/templates/`](docs/public/templates).

## A note on the sources

Ideas from Jesse Schell's *The Art of Game Design: A Book of Lenses* are summarised in our own words with our own examples. The course does not replace the
book and has no connection with its author. Market, legal and AI facts were checked in December 2026. See
[resources](docs/reference/resources.md).

## License

Not yet chosen. Decide before publishing (the sister course uses CC BY 4.0 for text and MIT for code).
