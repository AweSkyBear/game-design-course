# Scope: the skill that ships games

> After this lesson you can estimate what your idea costs in real calendar time, and cut it down to a version you will
> finish.

## Why it matters

Most unreleased indie games did not fail because of bad ideas. They were too big. The painful part is that this could have been
seen on day three, with a sheet of paper and four sums.

## The scope equation

> **Work = number of things × quality per thing × the ways they interact**

Each factor multiplies. Twice the levels at twice the detail is four times the work. And interactions grow faster still: 5 elements
have 10 pairs, 10 have 45, 20 have 190. Each pair is a possible bug and a possible imbalance.

### Hidden multipliers

These do not look like much in a list, and cost a great deal:

| Feature | Why it is expensive |
| --- | --- |
| **Online multiplayer** | Affects *every* system. Servers, delays, cheating, empty lobbies |
| **Open world** | Content everywhere, players in any order |
| **Real branching stories** | Exponential |
| **Player building** | Every system must cope with everything players build |
| **3D characters with faces** | Modelling, rigging, animation, lip sync |
| **Several platforms at launch** | Controls, sizes, certification, tests × N |
| **Many languages** | Text grows, fonts, layouts, each later change × N |

One of these can be your game. Two is a medium-sized project. Three is a different company.

## Do the sums

Replace the example rows with your own. Be honest about hours per week: 15 hours alongside a job is a lot.

<ScopeCalculator />

::: tip Where the buffer comes from
The default is 100%. That sounds extreme. But your list contains only the *first version* of each thing. Iterating after tests, bugs, menus,
settings, saving, sound, store page, trailer and launch are not in it. For a first game, 100% is modest. Track your real times and
you will soon know your personal factor.
:::

## Measure, do not guess

Your most reliable number comes from **one finished example**. Build *one* level or *one* enemy at final quality, with sound and
bug fixing, and stop the time. Then multiply. Nearly everyone underestimates by a factor of two to four here, and it is better to learn it
from one enemy than from twenty.

## Three ways to cut

1. **Fewer kinds.** Five enemies that combine instead of fifteen that differ in colour.
2. **Less quality where no one looks.** A clear style beats many details.
3. **Out with it.** Whole features. It hurts for a day and helps for a year.

What *not* to cut: the **core loop**, **feel**, and the **first five minutes**.

### The three lists

Divide everything, in writing, at the start:

- **Must**: without it, it is not this game.
- **Should**: makes it clearly better.
- **Not in this game**: with a date and your initials. Good ideas go here so that you can stop thinking about them.

A test for "must": *Would you delay the release by three weeks for it?*

## Set the finish line first

Write down **before you start** what "done" means:

> *Done = 20 levels, 3 enemy types, one ending, English only, Windows and Steam Deck. Playable from start to finish in 90 minutes by a
> stranger without help. Release: week 26.*

Without this sentence, a project grows for as long as you have ideas, and you will always have ideas.

### Fixed time, flexible content

Two of these can be fixed: time, content, quality. For small teams: **fix the time and the quality, and let the content float.** Plan so that the
game would be *complete* at two thirds of the content. Then a bad month costs you levels and not the release.

::: tip 🎮 In the wild
*A Short Hike* has its scope in the title. One small island, a couple of hours, one goal: reach the top. Its developer has described making
it in a matter of months, while taking a break from a bigger project. No one criticised it for lacking a second island. Players judge what is
there against the **promise** you made. So make a promise you can keep.
:::

::: info 🔍 Through a lens: Risk Mitigation
Schell's way of dealing with risk fits scope well: list what could sink the project, and tackle it before the rest. For small teams the top
entry is nearly always the same: *"We will not finish."* Treat it as a design problem and not as a matter of discipline.
:::

::: info 🤖 AI note
AI tools move costs around. Code, placeholder art and text get cheaper. Testing, deciding, fixing and giving everything one coherent style do not.
The typical trap: "that is only an hour with AI now", twelve times over. You then own twelve half-finished systems to understand, balance and
maintain. Put saved time into **iteration** and not into features.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A dream becomes a game that gets finished"
  :actors="[
    { id: 'd', label: 'Dream', icon: '💭' },
    { id: 'y', label: 'You', icon: '🧑‍💻' },
    { id: 'c', label: 'Calculator', icon: '🧮' },
    { id: 'g', label: 'Game', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'y', label: 'open-world fishing RPG', say: 'The dream is an open world with fishing, crafting, twenty villages and weather.' },
    { from: 'y', to: 'c', label: '20 villages, 60 fish, 40 quests', say: 'You enter it into the calculator. Twenty villages, sixty fish, forty quests, alone, at ten hours a week.' },
    { from: 'c', to: 'y', label: '9 years', kind: 'error', say: 'Nine years. This number is a gift, because it comes on day three and not in year four.' },
    { from: 'y', to: 'd', label: 'what do I really want?', say: 'You ask the dream what it is really about. Not villages. It is about the silence just before a fish bites.' },
    { from: 'd', to: 'y', label: 'one lake, one season', kind: 'res', say: 'One lake is enough for that. One season.' },
    { from: 'y', to: 'c', label: '1 lake, 12 fish, 1 neighbour', say: 'A new list. One lake, twelve fish with different habits, one neighbour who talks to you at the jetty.' },
    { from: 'c', to: 'y', label: '7 months', kind: 'res', say: 'Seven months. Still a lot, but it is within reach.' },
    { from: 'y', to: 'y', label: 'build 1 fish, measure', kind: 'self', say: 'Now they check it. One fish, complete with animation, sound and behaviour. It takes six days and not three.' },
    { from: 'y', to: 'c', label: '12 fish become 7', say: 'So twelve fish become seven. Each has more character for it.' },
    { from: 'y', to: 'g', label: 'done = one autumn on the lake', kind: 'res', say: 'And the finish line is written down. One autumn at the lake, two hours, one ending. Not a smaller dream. It is the core of it.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="UvCri1tqIxQ" title="Making Your First Game: Minimum Viable Product - Scope Small, Start Right - Extra Credits" author="Extra Credits" />

## Try it

Enter your idea in the calculator. Then cut until it says **six months** at your real number of hours. Look at what is left. Is it still the
same feeling? If not, you have cut the wrong thing.

## Common pitfalls

::: warning "I'll start with the engine"
Your own editor, a flexible quest system, a general inventory… Build only what *this* game needs.
:::

::: warning The last ten percent
Settings, saving, controller support, pause, credits, crash reports: together often a quarter of the work. Put them on the list from the start.
:::

## Quiz

<Quiz :questions="[
  { q: 'How do you get the most reliable estimate?', options: ['Ask other developers', 'Build one example at final quality, time it, multiply', 'Double your gut feeling'], answer: 1, explain: 'A measurement of your own work beats every opinion. It contains the parts you forget when you guess.' },
  { q: 'Ten elements that can all interact have how many pairs?', options: ['10', '20', '45'], answer: 2, explain: '10 times 9 divided by 2. That is why extra elements cost more than they seem to.' },
  { q: 'Which part should float for a small team?', options: ['Content', 'Quality', 'The release date'], answer: 0, explain: 'Plan so that the game is complete with two thirds of the content. Then problems cost levels and not the release.' },
]" />

## Key takeaways

- Work grows by **multiplication**: number × quality × interactions.
- Take at most **one** expensive multiplier.
- **Measure one finished example**, then calculate.
- Write down *must*, *should*, *not in this game*, and a definition of **done**.
- Fix time and quality, and let content float.
