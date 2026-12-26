# Vertical slices & content pipelines

> After this lesson you can plan a vertical slice that answers the expensive questions, and a pipeline that produces content predictably.

## Why it matters

There is a moment in each medium-sized project in which money starts to flow quickly: when content production begins. Before that, changing direction is cheap.
Afterwards every change to the core invalidates finished levels, animations and texts. The **vertical slice** is the gate in front of that moment.

## Two ways to cut a cake

- **Horizontal slice**: *one layer* across the entire game. All levels in grey, no sound, no art. Answers: *does the structure hold? Is it the right length?*
- **Vertical slice**: *a small piece through all layers*, at final quality. Gameplay, art, sound, interface. Answers: *Is it good? Can we do it? What does it cost?*

You need both, and usually a prototype before them. Order: **prototype** (is the core fun?) → **vertical slice** (can we make it at this quality?) → **horizontal**
(does the whole hold up?) → **production**.

## What belongs in the slice

Pick about 10–20 minutes of play that contain:

- the **core loop**, at least twice around,
- **each pillar**, noticeably,
- the **riskiest** element, not the prettiest,
- one complete example of each **content type**: one level, one enemy, one character with dialogue,
- final quality in **look, sound and feel**.

Not in it: a tutorial, a main menu, story background, anything already known to work.

### What should come out

1. **A verdict.** Do strangers want to continue? Would the team want to play it?
2. **A price list.** Real hours per level, per enemy, per minute of dialogue.
3. **A reference.** From now on "done" means "like in the slice".

If the verdict is "not yet", make another slice. If it is "no", you have saved a year. **Stopping is a legitimate result**, and easier if you agreed the criteria
beforehand.

## From price list to plan

Now you can calculate rather than hope:

| Content | Hours each (measured) | Planned | Total |
| --- | --- | --- | --- |
| Level | 70 | 18 | 1,260 |
| Enemy | 45 | 14 | 630 |
| Boss | 160 | 4 | 640 |
| Dialogue scene | 12 | 60 | 720 |
| **Total** | | | **3,250** |

With three content people at 30 productive hours a week, that is about 36 weeks, without a buffer. If you have 30, something must go. You find that out *now*.

## The content pipeline

A **pipeline** describes the stations each piece of content passes through, who does what, and when it moves on:

> Idea (1 paragraph) → **paper** → grey box → *test* → fun? → **art** → sound → *test* → bug fixing → **done**

Rules that help:

- **Nothing gets art before the grey version is fun.** The most profitable rule in this course.
- **A definition of "done"** for each station, in writing.
- **Limit work in progress.** Three finished levels beat nine half-finished ones.
- **Begin with the middle.** The first levels you build are the weakest. If you start with level 1, all players see your weakest work first. Build the opening last.

## Building kits and metrics

Set measurements early, and write them down: how high can you jump, how wide is a door, how far can enemies see. Then everyone can build without asking, and nothing
breaks when somebody shifts a number.

**Kits** of modular parts (wall, corner, window, stairs) bring speed. Spend saved time on **one unique thing per place**. Players remember that, and not the
walls.

::: tip 🎮 In the wild
Mark Cerny's 2002 talk, below, is where many of today's ideas on preproduction come from. It argues that you should first make a *publishable* piece of the game before
you plan the rest, and that you cannot put preproduction on a schedule, since you do not know when you will find the answer. More than twenty years later it is still
strikingly up to date.
:::

::: info 🔍 Through a lens: Technology
Schell distinguishes foundational technologies, which make a new kind of experience possible, from decorative ones, which make existing experiences nicer. In your
slice, test the foundational first. If your game rests on hundreds of simultaneous characters, that is your risk, and not the water reflections.
:::

::: info 🤖 AI note
AI can shift the price list, especially for placeholders, variations, tools and tests. But **measure** the effect in your slice, including reworking to match your style,
checking rights and labelling on store pages (see [module 11](/modules/11-ai/04-in-game-rules)). A model that was generated in five minutes and corrected for six hours cost
six hours.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A slice that saved a year"
  :actors="[
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'v', label: 'Slice', icon: '🍰' },
    { id: 'x', label: 'Strangers', icon: '🎮' },
    { id: 'pl', label: 'Plan', icon: '📅' },
  ]"
  :steps="[
    { from: 't', to: 'pl', label: '40 rooms, 20 months', say: 'A team of eight plans a puzzle adventure. Forty rooms in twenty months. The estimate is a guess.' },
    { from: 't', to: 'v', label: '2 rooms, completely finished', say: 'Before anyone builds rooms in series, they finish two. Completely, with light, sound and dialogue.' },
    { from: 't', to: 't', label: 'agree: what counts as yes?', kind: 'self', say: 'They set the criteria beforehand. Four out of six strangers should ask for the third room.' },
    { from: 'x', to: 'v', label: 'play 25 minutes', kind: 'event', say: 'Six strangers play it.' },
    { from: 'x', to: 't', label: '5 of 6 want room 3', kind: 'res', say: 'Five of six want the next room. The first question is answered. The game is good.' },
    { from: 'v', to: 't', label: 'cost: 11 weeks per room', kind: 'error', say: 'But the slice answers the second question as well. Each room took eleven weeks, not three.' },
    { from: 't', to: 'pl', label: '40 rooms = impossible', kind: 'error', say: 'Forty rooms are impossible. That is a hard afternoon. In month sixteen it would have been the end.' },
    { from: 't', to: 'v', label: 'where did the time go?', say: 'They ask where the time went. Seven of the eleven weeks went into unique furniture.' },
    { from: 't', to: 'pl', label: 'kit + 1 unique piece per room', say: 'So they build a kit of parts, and give each room a single unique piece. Four weeks per room.' },
    { from: 'pl', to: 't', label: '14 rooms, each one used twice', kind: 'res', say: 'And fourteen rooms instead of forty, each used twice in a different way. The new plan is not a wish any more. It is a calculation.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="QOAW9ioWAvE" title="D.I.C.E. Summit 2002 - Mark Cerny" author="Academy of Interactive Arts & Sciences" />

## Try it

Describe a vertical slice for your idea (or for a game you know) in five lines: what is included, which risk it tests, what counts as a yes, what counts as a no,
and which three prices you would measure.

## Common pitfalls

::: warning The slice as a show
A slice built for a publisher or a trade fair, with everything held together by tape, produces no reliable prices. Track the improvised parts separately.
:::

::: warning Production begins by itself
Nobody decides it, but suddenly three people are building levels. Give the transition a date, criteria, and a deliberate "yes".
:::

## Quiz

<Quiz :questions="[
  { q: 'What question does a vertical slice answer that a prototype does not?', options: ['Is the core mechanic fun?', 'Can we make it at this quality, and what does each piece cost?', 'What is the story?'], answer: 1, explain: 'The prototype tests the idea. The slice tests your ability to produce it, and gives you real prices.' },
  { q: 'When does a level get final art?', options: ['As early as possible, for motivation', 'When the grey version works in tests', 'Shortly before release'], answer: 1, explain: 'Until then changes are nearly free. Afterwards each one costs finished work.' },
  { q: 'Why should you build the opening late?', options: ['You are better at it by then and know what the game needs to teach', 'It is the easiest part', 'Players skip it'], answer: 0, explain: 'The opening decides whether people stay, so it deserves your most experienced work.' },
]" />

## Key takeaways

- **Prototype → vertical slice → horizontal → production.** Do not skip a step.
- The slice gives you a **verdict, a price list and a reference**.
- Set the criteria for yes and no **beforehand**.
- Grey first. **No art before fun.**
- Kits for speed, one unique thing per place for memory.
