# Case studies: medium games that worked

> After this lesson you can describe how four teams kept a medium-sized game under control, and use their decisions as questions for your
> own.

## Why it matters

With medium games, people talk about ambition. More instructive is the question of **where they saved**. Each of these games is generous in one place and
economical in many others. As always: beware of [survivorship bias](/modules/07-small-games/03-case-studies). Details come from public reporting.

## Hades (early access 2018, release 2020)

**What it is**: an action roguelite about the son of the god of the dead, who keeps trying to run away from home.
**Made by**: Supergiant Games, a small, experienced studio.

**Decisions worth studying**

- **The frustration of the genre becomes the engine of the story.** You die, you come home, and people talk to you. The most annoying moment in a roguelike is now
  something to look forward to.
- **Early access with a plan.** Around two years, with a visible roadmap. By the studio's account, each big update had to bring something new, such as another god.
- **One place that carries a lot.** The home is small, and it changes constantly. Little space, plenty to care about.
- **Conditions instead of branches.** A large pool of short conversations that match the situation (see [Narrative design](/modules/06-content-feel/02-narrative)).

**Question to take away**: what is the most annoying moment in your genre, and what could you hide in it?

## Dave the Diver (early access 2022, release 2023)

**What it is**: diving by day, sushi restaurant by night.
**Made by**: Mintrocket, a small team within the large publisher Nexon. That is why there was a public debate about whether it is an "indie" game. For us the point is: a manageable
team with experienced people and a parent company.

**Decisions worth studying**

- **Two simple systems that need each other**, rather than one complicated system.
- **Pixels plus 3D.** The style is unmistakable and makes many small ideas affordable.
- **Constant surprises.** New little activities keep turning up, often only once.
- **The other side**: that variety is also the most common point of criticism, because some interludes distract from the core.

**Question to take away**: do your interludes strengthen the core, or do they cover up that it lacks something?

## Clair Obscur: Expedition 33 (2025)

**What it is**: a turn-based role-playing game with real-time dodging and parrying, and a painterly look.
**Made by**: Sandfall Interactive, with a core team that is usually given as around 30 people. The credits list many more: contractors and outside studios, for animation and
quality assurance among other things.

**Decisions worth studying**

- **A tradition with one twist.** Turn-based combat, but defence demands reactions. The hook fits into a sentence.
- **A strong premise.** Each year a painted number decides who dies. You understand at once and want to know why.
- **Linear where others are open.** Focused paths and a modest overworld map save a gigantic amount of content.
- **Bought in rather than built.** A standard engine, outside partners, and their own strength where it counts.

**Question to take away**: what will *you* do yourself because it is the heart of the game, and what can others do better?

**And a caution**: "30 people did it" is a good headline and a poor basis for planning. When you compare, count *everyone* involved, and the years of experience they
brought.

## It Takes Two (2021)

**What it is**: a pure two-player adventure about a couple in crisis.
**Made by**: Hazelight, with a publisher behind it.

**Decisions worth studying**

- **Two players only, always.** No solo mode, no compromise. Every single task is built for exactly two.
- **Theme = mechanics.** A couple must work together again. So must you.
- **New tools in every chapter.** Expensive and generous. This is where the money went.
- **Friend pass.** One copy is enough for two. The biggest hurdle for co-op games, removed by a business decision.

**Question to take away**: which group do you serve *completely*, and whom do you consciously leave out?

## What they have in common

| | Generous with | Economical with |
| --- | --- | --- |
| **Hades** | Characters, dialogue, feel | Number of places |
| **Dave the Diver** | Variety, charm | Depth of each part, realism |
| **Expedition 33** | Look, music, combat, premise | Open world, everything bought in |
| **It Takes Two** | New ideas in each chapter | Target group, replay value |

1. **A clear focus of generosity.** Players remember it, and forgive the rest.
2. **An old frustration, solved.**
3. **A hook in one sentence.**
4. **Experienced teams.** Hardly any of these is a debut without previous experience. That is not discouraging. It is a reason to make a few small games first.

::: info 🔍 Through a lens: Fun and Unification together
Schell's theme question and the question about the most enjoyable parts go well together here. Where is the game most fun, and does the *budget* go exactly there? Make the same table for your
own project: generous with…, economical with…. If the right-hand column is empty, you do not have a plan yet.
:::

::: info 🤖 AI note
For research on medium games, let an assistant collect **sources** (postmortems, talks, interviews) and read them yourself. Team sizes, budgets and sales are exactly the kind of number that
language models confuse or invent. The "30 people" story shows that even headlines need to be checked.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Early access as a design loop"
  :actors="[
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'b', label: 'Build', icon: '🎮' },
    { id: 'c', label: 'Community', icon: '💬' },
    { id: 'r', label: 'Roadmap', icon: '🗺️' },
  ]"
  :steps="[
    { from: 't', to: 'r', label: 'what is fixed? what is open?', say: 'Before the start, the team writes down what is certain, such as the ending and the core, and what players may influence.' },
    { from: 't', to: 'b', label: 'small, but polished', say: 'The first public version is small, but it feels finished. Early access does not mean unfinished to play.' },
    { from: 'c', to: 'b', label: 'play for hundreds of hours', kind: 'event', say: 'Within weeks players put in more hours than the team has in a year.' },
    { from: 'c', to: 't', label: 'nerf the shield!', kind: 'error', say: 'They write a great deal. Many ask for the shield to be weakened.' },
    { from: 't', to: 'b', label: 'what does the data say?', say: 'The team checks. The shield is popular but does not win more often. It is merely boring to use.' },
    { from: 't', to: 'b', label: 'shield can now be thrown', say: 'So they make it more interesting, not weaker. You can throw it now.' },
    { from: 'c', to: 't', label: 'where is the co-op mode?', kind: 'error', say: 'Then many ask for a co-op mode. That would be a different game.' },
    { from: 'r', to: 'c', label: 'not in this game, and why', kind: 'res', say: 'The roadmap says no, and why. Openness disappoints people briefly. Vagueness disappoints them for years.' },
    { from: 't', to: 'b', label: 'each update: one highlight', say: 'Each update has a highlight of its own, so that coming back is worthwhile.' },
    { from: 'b', to: 'c', label: '1.0: the ending', kind: 'res', say: 'Finally version one, with the ending that was fixed from the start. The community did not design the game. It showed the team where to look.' },
  ]"
/>

## Try it

Choose a medium-sized game you like. Fill in: generous with…, economical with…, which old frustration does it solve, hook in one sentence. Then for your own idea.

## Common pitfalls

::: warning Early access as a source of money for a prototype
Buyers judge what they get today. If the core is not yet good, you collect bad reviews that stay visible.
:::

::: warning Comparing yourself with the result
You see their fifth game and compare it with your first idea. Compare yourself with your last project.
:::

## Quiz

<Quiz :questions="[
  { q: 'What did Hades do with the frustration of dying?', options: ['It removed dying', 'It made returning home the place where the story continues', 'It made the game easier'], answer: 1, explain: 'The punishment becomes a delivery of new story. An annoying moment of the genre turned into a strength.' },
  { q: 'What do successful medium games have in common in their use of resources?', options: ['High quality everywhere', 'Generous in one or two areas and clearly economical elsewhere', 'Low cost everywhere'], answer: 1, explain: 'Players remember the focus. Whoever wants to be generous everywhere runs out of time.' },
  { q: 'Why is the sentence 30 people did it risky as a basis for planning?', options: ['It leaves out contractors, partner studios and experience', 'It is always a lie', 'Small teams are slower'], answer: 0, explain: 'The credits list many more people. Count everyone, and their experience too.' },
]" />

## Key takeaways

- Decide what you are **generous** with, and save visibly elsewhere.
- Look for the **old frustration** of your genre and turn it into a strength.
- Early access is a **design loop** when the core is good and it is clear what is open.
- Count **everyone** when you compare teams.
- Experience is part of the budget. Small games build it up.
