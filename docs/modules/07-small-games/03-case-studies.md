# Case studies: small games that worked

> After this lesson you can study a successful game without copying its surface, and take away decisions instead of
> features.

## Why it matters

After every surprise hit, a wave of copies appears. Most fail. They take over what is *visible* (cards, pixels, swarms) and not what
made it work. Studying a game well means asking **which decisions were made, and what was left out**.

::: warning Read this first: survivorship bias
We study winners. For each there are hundreds of similar, well-made games that hardly anyone bought. By one count, close to 21,000 games were
released on Steam in 2025 alone. "They did X and were successful" does not mean that X caused the success. Treat what follows as **ideas to test**
and not as recipes. Luck, timing and visibility play a large part. Figures are from public reports and may change.
:::

## Balatro (2024)

**What it is**: a roguelite in which you play poker hands and bend the rules of scoring with jokers.
**Made by**: LocalThunk, a single developer (with a publisher for release). Work reportedly began in December 2021, and the game was launched in February
2024. More than five million copies had been sold by early 2025.

**Decisions worth studying**

- **A familiar base.** Many people know that a flush beats a pair. The tutorial was done centuries ago.
- **Two numbers, one multiplication.** Chips × multiplier. Easy to grasp, and enough for escalating madness.
- **Growth you can hear and see.** The score counts up, faster and hotter. The feel sells the maths.
- **Left out**: story, characters, opponents with a face, multiplayer.

**Question to take away**: what does your audience *already* know that you could use as a foundation?

## Vampire Survivors (early access 2021, release 2022)

**What it is**: you move, and weapons fire by themselves. Survive half an hour of ever larger swarms.
**Made by**: Luca Galante (poncle), at first practically alone. The early access version reportedly took about a year and about £1,100 for assets, art
and music.

**Decisions worth studying**

- **Aiming was removed.** Everything that is left, movement and choosing upgrades, gets all the attention.
- **Very low entry.** One stick, a low price, a few seconds to the first gem.
- **Rewards without pause**, inspired in part by the way slot machines present themselves. Notable here: the chests are not sold for real money.
- **Left out**: aiming, a tutorial, original artwork (at first), balance in the strict sense. At the end you are *supposed* to be absurdly strong.

**Question to take away**: which "obligatory" action of your genre could you remove altogether?

## A Short Hike (2019)

**What it is**: a bird climbs a mountain on an island, and lets itself be distracted.
**Made by**: Adam Robinson-Yu, largely alone, in a few months.

**Decisions worth studying**

- **A goal that is always visible.** The peak. Everything else is a voluntary detour.
- **One resource with several jobs.** Golden feathers mean climbing higher, flying further and being curious.
- **Coarse pixels over 3D.** The style forgives simple models and makes it unmistakable.
- **Left out**: failure, combat, time pressure, length.

**Question to take away**: what would your game be like if nothing could go wrong in it?

## Baba Is You (2019)

**What it is**: a puzzle game in which the rules are movable words.
**Made by**: Arvi Teikari (Hempuli). It began as a game jam entry in 2017.

**Decisions worth studying**

- **The jam proved the core** before years went into it.
- **One idea, with every consequence.** Hundreds of levels, one principle.
- **Minimal graphics**, so that nothing distracts from the logic.
- **Left out**: time pressure, action, a story in the usual sense.

**Question to take away**: does your idea still produce surprises after twenty situations?

## What they have in common

1. **You can say it in one sentence**, and it makes people curious.
2. **One element is taken extremely far.** Everything else is modest.
3. **They leave out things** that are considered obligatory in the genre.
4. **The core is proven early**, in prototypes, jams or early versions.
5. **The style fits the means.** None of them attempts realism.

::: info 🔍 Through a lens: Unification
Check these four with Schell's question about theme: does *everything* serve the same idea? You will find hardly any element that could be removed without
being missed. Then check your own game in the same way. That comparison teaches more than the sales figures.
:::

::: info 🤖 AI note
Asking a model "why was Balatro successful?" gives you a smooth summary of what has been written about it, with invented numbers in between. Better:
play it yourself for an hour, fill in a [teardown](/modules/01-foundations/lab), and then ask the model to **argue against** your explanation. "Name three
games that did the same and failed." Check whether these games exist.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Copying a surface, or learning a decision"
  :actors="[
    { id: 'h', label: 'Hit game', icon: '⭐' },
    { id: 'a', label: 'Team A', icon: '🅰️' },
    { id: 'b', label: 'Team B', icon: '🅱️' },
    { id: 'm', label: 'Players', icon: '👥' },
  ]"
  :steps="[
    { from: 'h', to: 'a', label: 'poker + jokers = success', say: 'A card game with poker hands becomes a hit. Team A looks at the surface.' },
    { from: 'a', to: 'a', label: 'we take blackjack', kind: 'self', say: 'Their conclusion is to do the same with blackjack. Same structure, same look, other cards.' },
    { from: 'h', to: 'b', label: 'which decision is behind it?', say: 'Team B asks which decision lies behind it. Why poker of all things?' },
    { from: 'b', to: 'b', label: 'the audience knew the rules', kind: 'self', say: 'Their answer is that the audience knew the rules already. The game could begin where others end their tutorial.' },
    { from: 'b', to: 'b', label: 'what else does everyone know?', kind: 'self', say: 'So they ask what else everybody knows. A supermarket. Conveyor belt, offers, the slowest queue.' },
    { from: 'a', to: 'm', label: 'releases a blackjack roguelite', kind: 'error', say: 'Team A releases a good game, two years later. Fourteen similar ones are already there. Players say: looks like the other one.' },
    { from: 'b', to: 'm', label: 'a till where you rig the queue', kind: 'event', say: 'Team B shows a game about a supermarket till, in which you bend the rules of the queue.' },
    { from: 'm', to: 'b', label: 'ha, what? show me', kind: 'res', say: 'Players laugh and want to see it. The principle is the same as in the hit. The surface is their own.' },
    { label: 'No guarantee. A better bet', say: 'That is no guarantee of success. But people understand at once, and have not seen it before. That is a better bet.' },
  ]"
/>

## Try it

Choose a small game you admire and write five lines: base, the one extreme element, three things **left out**, how the core was proven early, and
the question you take away. Then look for a similar game that failed. What was different, and what was perhaps only luck?

## Common pitfalls

::: warning Learning from one example
A single case proves nothing. Look for the same decision in three games, including one that failed.
:::

::: warning Confusing the final version with the beginning
You see the result of hundreds of loops. Look for early versions, development diaries and old trailers. They are more comforting and more instructive.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is survivorship bias in this context?', options: ['Drawing conclusions only from successful games and missing the many similar failures', 'Players surviving too easily', 'Preferring old games'], answer: 0, explain: 'Failed games with the same features are hardly visible, so features look more effective than they are.' },
  { q: 'What did Vampire Survivors leave out that seemed obligatory in action games?', options: ['Upgrades', 'Aiming and pressing a fire button', 'Enemies'], answer: 1, explain: 'Without aiming, position and build choice become the entire game.' },
  { q: 'What is the most useful thing to take from a case study?', options: ['The art style', 'The list of features', 'The decision behind it, turned into a question for your own game'], answer: 2, explain: 'Surfaces become outdated and get copied. Decisions can be transferred.' },
]" />

## Key takeaways

- Study **decisions and omissions**, not features.
- Keep **survivorship bias** in mind, and look for failures too.
- Common ground: one sentence, one extreme element, much left out, an early proven core, a style that fits the means.
- Turn each case into a **question** for your own game.
