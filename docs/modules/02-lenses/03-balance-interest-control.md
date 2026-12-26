# Balance, interest curves & indirect control

> After this lesson you can name what kind of balance is off, draw the shape of an experience, and guide
> players without telling them what to do.

## Why it matters

Three problems turn up in nearly every playtest: "something feels unfair", "it dragged in the middle"
and "they went the wrong way". Schell's book offers a tool for each.

## Balance is more than fairness

"Balance" often gets reduced to making sword and axe equally strong. Schell lists about a dozen
kinds. These are the ones small and medium games trip over most:

| Balance between… | Too far one way | Too far the other |
| --- | --- | --- |
| **Challenge ↔ success** | Frustration | Boredom |
| **Skill ↔ chance** | Beginners never win | Experts feel cheated |
| **Head ↔ hands** | Homework | Button mashing |
| **Short ↔ long** | It ends before anything develops | It outstays its welcome |
| **Reward ↔ punishment** | Nothing is at stake | People stop experimenting |
| **Freedom ↔ guidance** | Lost | On rails |
| **Simple ↔ complex** | Solved in an hour | Abandoned in ten minutes |
| **Detail ↔ imagination** | Expensive, leaves nothing to add | Too abstract to care about |

There is no correct point on any of these scales. There is only the point that suits *your* intended
experience. A horror game wants less success than a cosy one.

### Two rules of thumb for tuning numbers

- **Double it or halve it.** If a value feels wrong, do not move it by 5%. Double it or cut it in
  half, so you feel the difference and find the edges. Then close in. (This advice is common among
  designers, and Schell recommends it too.)
- **Prefer reward to punishment** when both teach the same thing. A well-known story from *World of
  Warcraft*'s development: a penalty for playing long without rest annoyed testers, so it was reframed
  as a *bonus* for being rested. The numbers were similar and the feeling was the opposite.

## Interest curves

Plot *how engaged a player is* against time, and good experiences tend to share a shape: a **hook** at
the start, a **rise and fall** that trends upwards, a **climax** near the end, and a short
**wind-down**.

Rests are not wasted time. Contrast is what makes the peaks feel high. Curves are also **nested**: each
fight, each level and the whole game should have its own version of the shape.

Draw a few and read the verdicts:

<InterestCurve />

### Where interest comes from

Schell separates three sources, which are useful when you ask *why* a beat is weak:

1. **Inherent interest**: the event matters by itself (a duel is more interesting than a walk).
2. **Presentation**: how beautifully it is done.
3. **Projection**: how much the player feels *it is happening to me*.

A small team can rarely win on the first two through spectacle. **Projection is cheap.** Names the
player chose, objects they carried, and consequences they caused all raise it.

## Indirect control

Players want to feel free, and you need them to go left. Indirect control solves this: **you shape the
situation so that they *choose* what you hoped they would.** Schell's list of tools, with small-game
versions:

- **Constraints**: two doors instead of an open field.
- **Goals**: put something visibly desirable over there.
- **Interface**: if the controller is a fishing rod, nobody asks why they cannot fly.
- **Visual design**: light, leading lines, colour, movement. Eyes go first, feet follow.
- **Characters**: a companion runs ahead, or someone calls for help.
- **Music**: pace and mood change how fast people move.

Freedom here is a *feeling*. Players do not need unlimited options. They need the ones they thought of
to be there.

::: tip 🎮 In the wild
*Journey* has almost no text and hardly any interface. From the first minute, a bright mountain sits on
the horizon, and nobody has to be told where to go. One visual choice does the work of a quest log, a
map and a marker.
:::

::: info 🤖 AI note
Interest curves are easy to fake with AI: any assistant will rate your beats and praise the "strong
arc". That is a guess from your *description*. The useful version uses real data. Write down testers'
visible reactions each minute (leaning in, sighing, talking, checking the time) and ask the assistant
to chart and summarise *those*.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Guiding a player without a sign"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'r', label: 'The room', icon: '🚪' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'r', label: 'goal: find the high door', say: 'The way forward is a door high on the left wall. In tests, almost everybody walks right and gets stuck.' },
    { from: 'd', to: 'r', label: 'idea: arrow + text', kind: 'error', say: 'The quick fix is an arrow and a line of text. It works, but players stop looking at the world and start looking for arrows.' },
    { from: 'd', to: 'r', label: 'visual: light on the ledge', say: 'Instead, use visual design. A shaft of light falls on the ledge on the left. The right side becomes dark.' },
    { from: 'r', to: 'p', label: 'eyes go left', kind: 'event', say: 'Players look at the bright part first. That is only half the work, because looking is not climbing.' },
    { from: 'd', to: 'r', label: 'character: bird flies up there', say: 'Add a character. As the player walks in, a bird takes off from the floor and lands on the high ledge.' },
    { from: 'p', to: 'p', label: 'can I get up there?', kind: 'self', say: 'Movement draws the eye, and the bird asks a question. How would I get up there?' },
    { from: 'r', to: 'p', label: 'goal: a glint behind the bird', say: 'Behind the bird, something glitters. Now there is a reason to answer the question.' },
    { from: 'd', to: 'r', label: 'constraint: right side is a dead end', say: 'Finally a constraint. The right side ends after three steps, so a wrong guess costs two seconds.' },
    { from: 'p', to: 'r', label: 'climbs left', kind: 'res', say: 'The player climbs left and finds the door.' },
    { from: 'p', to: 'd', label: 'I found a secret way!', kind: 'res', say: 'In the interview they say they found a secret path. They were led every step of the way, and felt free. That is indirect control.' },
  ]"
/>

## Try it

Take a ten-minute stretch of a game you like. Write down eight beats and set them in the sketchpad
above. Then find one place where the game steers you, and name the tool it used.

## Common pitfalls

::: warning Never letting go
Constant intensity feels flat, because there is nothing to compare it with. If testers say "it's a lot",
remove something before you add variety.
:::

::: warning Steering that shows
When players notice the push (invisible walls, a companion repeating a hint), the feeling of freedom
breaks. If they notice, use a softer tool, or be openly direct.
:::

## Quiz

<Quiz :questions="[
  { q: 'An enemy feels slightly too weak. What is a good first tuning step?', options: ['Raise its health by 3 percent', 'Double its health and see what changes', 'Add a new attack'], answer: 1, explain: 'Large steps make the effect clear and show you where the limits are. You can close in afterwards.' },
  { q: 'What is the purpose of quiet moments in an interest curve?', options: ['Saving production cost', 'They create the contrast that makes peaks feel intense', 'They are mistakes'], answer: 1, explain: 'Without contrast, constant intensity turns into background noise.' },
  { q: 'Which of these is indirect control?', options: ['An unskippable pop-up that says GO LEFT', 'Locking the camera', 'A lit path and a sound coming from the left'], answer: 2, explain: 'The player still decides. You have only made one option more attractive.' },
]" />

## Key takeaways

- Name **which** balance is off before you change numbers. The right point depends on the experience.
- **Double or halve** to find the edges, and reframe penalties as missing bonuses.
- Good experiences have a **hook, waves with rests, a late climax and a wind-down**, at every scale.
- **Projection**, making it personal, is the cheapest source of interest for a small team.
- Guide with **constraints, goals, interface, visuals, characters and music**.

**Source**: balance types, interest curves and indirect control from Jesse Schell, *The Art of Game
Design*. Examples and the sketchpad are this course's.
