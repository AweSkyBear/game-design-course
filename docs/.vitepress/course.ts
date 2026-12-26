// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-foundations/'
  summary: string
  lab?: boolean // has a lab.md with worksheets
  lessons: Lesson[]
}

const overview: Lesson = { slug: 'index', title: 'Module overview', minutes: 3 }

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, your toolkit, and how designers think.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 6 },
      { slug: 'setup', title: 'Your design toolkit', minutes: 12 },
      { slug: 'mental-model', title: 'The designer\'s mental model', minutes: 12 },
    ],
  },
  {
    id: '01',
    title: 'Foundations',
    base: '/modules/01-foundations/',
    summary: 'Experiences, core loops, mechanics and choices that matter.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-experience', title: 'Designing an experience, not a feature list', minutes: 12 },
      { slug: '02-core-loops', title: 'Core loops', minutes: 14 },
      { slug: '03-mechanics-dynamics', title: 'Mechanics, dynamics & emergence', minutes: 14 },
      { slug: '04-meaningful-choices', title: 'Meaningful choices', minutes: 13 },
      { slug: 'lab', title: 'Lab: take a game apart', minutes: 75 },
    ],
  },
  {
    id: '02',
    title: 'Jesse Schell\'s Lenses',
    base: '/modules/02-lenses/',
    summary: 'The most useful ideas from The Art of Game Design, put to work.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-tetrad-theme', title: 'The elemental tetrad, theme & resonance', minutes: 14 },
      { slug: '02-listening-ideas-loop', title: 'Listening, ideas & the rule of the loop', minutes: 15 },
      { slug: '03-balance-interest-control', title: 'Balance, interest curves & indirect control', minutes: 16 },
      { slug: '04-using-lenses', title: 'Using lenses in real design reviews', minutes: 13 },
      { slug: 'lab', title: 'Lab: a lens review', minutes: 60 },
    ],
  },
  {
    id: '03',
    title: 'Ways to Design a Game',
    base: '/modules/03-design-approaches/',
    summary: 'Mechanics-first, experience-first, systems-first, player-first, and how to pick.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-mechanics-first', title: 'Mechanics-first & toy-first', minutes: 13 },
      { slug: '02-experience-first', title: 'Experience-, theme- & story-first', minutes: 13 },
      { slug: '03-systems-constraints', title: 'Systems-first & constraint-first', minutes: 13 },
      { slug: '04-player-market-first', title: 'Player-, market- & remix-first, and choosing', minutes: 15 },
      { slug: 'lab', title: 'Lab: one idea, three ways', minutes: 90 },
    ],
  },
  {
    id: '04',
    title: 'Players',
    base: '/modules/04-players/',
    summary: 'Motivation, difficulty, onboarding, accessibility and respect.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-motivation', title: 'Why people play', minutes: 13 },
      { slug: '02-flow-difficulty', title: 'Flow & difficulty', minutes: 14 },
      { slug: '03-onboarding', title: 'Teaching without tutorials', minutes: 13 },
      { slug: '04-accessibility-ethics', title: 'Accessibility & ethical design', minutes: 14 },
      { slug: 'lab', title: 'Lab: the first five minutes', minutes: 75 },
    ],
  },
  {
    id: '05',
    title: 'Systems & Balance',
    base: '/modules/05-systems/',
    summary: 'Economies, progression, randomness and the maths of fairness.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-economies', title: 'Game economies', minutes: 15 },
      { slug: '02-progression', title: 'Progression & rewards', minutes: 14 },
      { slug: '03-randomness', title: 'Randomness', minutes: 14 },
      { slug: '04-balancing', title: 'Balancing in practice', minutes: 15 },
      { slug: 'lab', title: 'Lab: balance a tiny shop', minutes: 90 },
    ],
  },
  {
    id: '06',
    title: 'Levels, Story & Feel',
    base: '/modules/06-content-feel/',
    summary: 'Level design, narrative, game feel and interfaces.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-level-design', title: 'Level design & pacing', minutes: 15 },
      { slug: '02-narrative', title: 'Narrative design', minutes: 14 },
      { slug: '03-game-feel', title: 'Game feel & juice', minutes: 13 },
      { slug: '04-ui-ux', title: 'Interfaces & information', minutes: 12 },
      { slug: 'lab', title: 'Lab: a level on paper', minutes: 90 },
    ],
  },
  {
    id: '07',
    title: 'Designing Small Games',
    base: '/modules/07-small-games/',
    summary: 'One strong idea, finished in weeks or months.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-scope', title: 'Scope: the skill that ships games', minutes: 14 },
      { slug: '02-depth-from-little', title: 'Depth & replay from very little', minutes: 14 },
      { slug: '03-case-studies', title: 'Case studies: small games that worked', minutes: 13 },
      { slug: 'lab', title: 'Lab: a 48-hour design jam', minutes: 120 },
    ],
  },
  {
    id: '08',
    title: 'Designing Medium Games',
    base: '/modules/08-medium-games/',
    summary: 'Pillars, vertical slices, content pipelines and playing together.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-pillars-systems', title: 'What changes at medium size: pillars & systems', minutes: 15 },
      { slug: '02-slice-pipeline', title: 'Vertical slices & content pipelines', minutes: 14 },
      { slug: '03-multiplayer', title: 'Designing co-op & multiplayer', minutes: 14 },
      { slug: '04-case-studies', title: 'Case studies: medium games that worked', minutes: 13 },
      { slug: 'lab', title: 'Lab: pillars & slice plan', minutes: 90 },
    ],
  },
  {
    id: '09',
    title: 'Design Documents',
    base: '/modules/09-design-docs/',
    summary: 'One-pagers, pitches, GDDs and specs that people really read.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-which-document', title: 'Which document, when', minutes: 13 },
      { slug: '02-one-pager-pitch', title: 'One-pagers & pitches', minutes: 14 },
      { slug: '03-gdd-specs', title: 'The living GDD & feature specs', minutes: 16 },
      { slug: '04-keeping-alive', title: 'Decisions, diagrams & keeping docs alive', minutes: 13 },
      { slug: 'lab', title: 'Lab: write the spec', minutes: 90 },
    ],
  },
  {
    id: '10',
    title: 'Making the Game',
    base: '/modules/10-production/',
    summary: 'From concept to launch: prototypes, playtests, milestones and money.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-phases', title: 'The phases of production', minutes: 15 },
      { slug: '02-prototyping', title: 'Prototyping', minutes: 14 },
      { slug: '03-playtesting', title: 'Playtesting', minutes: 15 },
      { slug: '04-planning-teams', title: 'Planning, teams & cutting', minutes: 14 },
      { slug: '05-business-launch', title: 'Business models, launch & after', minutes: 16 },
      { slug: 'lab', title: 'Lab: run a real playtest', minutes: 120 },
    ],
  },
  {
    id: '11',
    title: 'Designing with AI',
    base: '/modules/11-ai/',
    summary: 'Where AI helps, where it hurts, and the rules around it.',
    lab: true,
    lessons: [
      overview,
      { slug: '01-where-ai-helps', title: 'Where AI helps, and where it does not', minutes: 14 },
      { slug: '02-design-partner', title: 'AI as a design partner: prompts that work', minutes: 16 },
      { slug: '03-prototype-balance', title: 'Prototyping & balancing with AI', minutes: 15 },
      { slug: '04-in-game-rules', title: 'AI inside the game, disclosure & rights', minutes: 16 },
      { slug: 'lab', title: 'Lab: AI against you', minutes: 75 },
    ],
  },
  {
    id: '12',
    title: 'Capstones (design only)',
    base: '/modules/12-capstones/',
    summary: 'Six games to design from brief to pitch, plus a full worked example.',
    lessons: [
      { slug: 'index', title: 'How the capstones work', minutes: 10 },
      { slug: '00-worked-example', title: 'Worked example: Tidekeeper', minutes: 25 },
      { slug: '01-one-button', title: 'Capstone 1: one-button arcade (small)', minutes: 360 },
      { slug: '02-puzzle', title: 'Capstone 2: puzzle game (small)', minutes: 480 },
      { slug: '03-roguelite', title: 'Capstone 3: roguelite deckbuilder (small to medium)', minutes: 720 },
      { slug: '04-cozy-sim', title: 'Capstone 4: cozy management sim (medium)', minutes: 900 },
      { slug: '05-mystery', title: 'Capstone 5: narrative mystery (medium)', minutes: 900 },
      { slug: '06-co-op', title: 'Capstone 6: co-op chaos (medium)', minutes: 900 },
      { slug: 'review', title: 'Review, rubric & portfolio', minutes: 20 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets' },
    { slug: 'templates', title: 'Templates' },
    { slug: 'ai-prompts', title: 'AI prompt library' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
