# Progression & rewards

> After this lesson you can plan what players gain and when, and tune a curve by the time it takes and not by the
> numbers on it.

## Why it matters

Progression answers the question "why should I keep going?". It is also the easiest system to do badly: it looks
like content, spreadsheets make it feel like work, and a bigger number is always just one cell away.

## Four kinds of progress

| Kind | The player gains | Cost to you |
| --- | --- | --- |
| **Skill** | They really get better | Low: comes from a deep mechanic |
| **Power** | Higher stats, stronger tools | Medium: needs balancing |
| **Content** | New places, pieces, characters | High: someone has to make it |
| **Knowledge & story** | They understand more, find out what happened | Medium: writing, clues |

*Outer Wilds* is almost pure **knowledge** progression. You carry nothing between loops but what you have learned.
*Tetris* is almost pure **skill**. Most games mix them, and small teams should lean on the cheap ones: skill and
knowledge.

::: warning The power illusion
If enemies grow at the same rate as the player, nothing has really changed. A sword with +100 against an enemy with
+100 health is the same fight. Make sure the player sometimes returns to **old** challenges and crushes them, or
gains **new options** and not only higher numbers.
:::

## Design minutes, not points

Players do not experience "1,200 XP". They experience "that took twenty minutes". So:

> **time per step = cost of the step ÷ income at that point**

Decide the minutes first, then calculate the points. Change the curves and watch the time per level:

<ProgressionLab />

Three common cost curves:

- **Linear**: each step costs a fixed amount more. Steady and predictable.
- **Power** (level^1.5 or ^2): gentle at first, then a climb. A good default for finite games.
- **Exponential** (×1.15 per step): explodes. Suits idle games and builders in which income explodes too.
  Dangerous anywhere else.

### How long should it take?

There is no universal table, but as starting points for **testing**:

- First reward: within **one minute**.
- First meaningful upgrade: within **five**.
- Later: roughly one noticeable gain in every **five to fifteen** minutes, with a big one per session.

Then look at your *shortest typical session*. If people play for ten minutes, something should finish inside ten
minutes.

## When rewards arrive

| Schedule | Feels like | Use for |
| --- | --- | --- |
| **Fixed** (every tenth kill) | A wage | Things players plan for |
| **Variable** (a chance each time) | A lucky dip | Spice, never the only source of essentials |
| **Milestone** (finish this) | An achievement | The big moments |
| **Unannounced** | A gift | Delight. Use rarely |

Variable rewards are the strongest hook, and also the mechanism behind slot machines. Use them for variety in the
game, never to pull money or sleep out of people. See
[ethical design](/modules/04-players/04-accessibility-ethics).

## Horizontal instead of vertical

**Vertical** progress makes you stronger. **Horizontal** progress gives you *different* options at a similar
strength: a new character, another bow, a different starting deck. Horizontal progress:

- does not make old content worthless,
- does not split friends by level,
- turns ten items into many combinations.

For small games with repeated runs it is often the better choice. "Unlock a new way to play" beats "+5%".

::: tip 🎮 In the wild
*Slay the Spire* unlocks new cards and relics as you play, and they are *different* rather than simply better. Then
it offers Ascension levels, which make the game **harder** step by step. The long-term reward for good players is a
tougher challenge, and people play for hundreds of hours to get it.
:::

::: info 🔍 Through a lens: Reward
Schell reminds us that rewards tend to lose value as people get used to them, so games often raise them gradually or
vary their type. Before you raise the amount, try a different **kind** of reward: praise, points, a new place, a
resource, prolonged play, a gift that lets you express yourself.
:::

::: info 🤖 AI note
Assistants are excellent at spreadsheet work: "Write formulas for a 20-level curve, where level 1 takes 2 minutes,
level 20 takes 25, total 4 hours, income grows by 8% per level." Check the total yourself. They are poor at telling
you whether level 12 *deserves* twenty minutes. That depends on what is new in level 12.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Tuning a curve by minutes"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 's', label: 'Spreadsheet', icon: '📊' },
    { id: 'p', label: 'Testers', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 's', label: 'cost doubles every level', say: 'The first attempt doubles the cost at every level. One hundred, two hundred, four hundred. It looks neat.' },
    { from: 's', to: 'd', label: 'level 10 = 51,200 XP', kind: 'error', say: 'By level ten that is more than fifty thousand points. The number does not look alarming in a cell.' },
    { from: 'd', to: 's', label: 'add a column: minutes', say: 'So they add the column that matters. Cost divided by income. Minutes per level.' },
    { from: 's', to: 'd', label: 'level 9: 2 h, level 10: 3.5 h', kind: 'error', say: 'Level nine takes two hours, level ten three and a half. In a game that was meant to last four hours in total.' },
    { from: 'd', to: 'd', label: 'decide minutes first', kind: 'self', say: 'They turn it round. Two minutes for the first level, twenty for the last, about a hundred for all ten.' },
    { from: 'd', to: 's', label: 'cost = minutes x income', say: 'Now the spreadsheet calculates the points from the minutes, not the other way round.' },
    { from: 's', to: 'p', label: 'build with the new curve', say: 'The new curve goes into the build.' },
    { from: 'p', to: 'd', label: 'level 6 felt empty', kind: 'event', say: 'Testers say that level six felt empty. In minutes it is perfectly in line.' },
    { from: 'd', to: 'p', label: 'nothing new at level 6', kind: 'res', say: 'And there is the real lesson. Level six gave a statistic and nothing new to do. Time is only felt as long when nothing changes.' },
    { from: 'd', to: 's', label: 'move the grapple to level 6', say: 'They do not touch the curve. They move an unlock. Progression is about what arrives, and only then about when.' },
  ]"
/>

## Try it

Build a tool state you like in the lab above: 12 levels, **total 60–90 minutes**, last level at most eight times as
long as the first. Then write next to each level *what is new*. Levels with an empty line get cut or merged.

## Common pitfalls

::: warning Filling time
If the curve exists to make four hours of content last for ten, players notice. Shorter and dense gets better
reviews than long and thin.
:::

::: warning Unlocking the fun
Do not lock your best mechanic behind level eight. Give it early and unlock **variations**.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which number should you decide first when you design a level curve?', options: ['XP per level', 'Minutes per level', 'Maximum level'], answer: 1, explain: 'Players feel time. Points are only the unit you use to produce it.' },
  { q: 'What is horizontal progression?', options: ['Different options of similar strength', 'Slower levelling', 'Progress in a side-scrolling game'], answer: 0, explain: 'It widens the choice without making older content obsolete.' },
  { q: 'Player damage and enemy health both grow by ten percent per level. What have players gained?', options: ['A sense of steady growth', 'Practically nothing, unless something else changes', 'Ten percent more fun'], answer: 1, explain: 'The fight lasts as long as before. Give them new options, or let them return to old challenges.' },
]" />

## Key takeaways

- Progress can be **skill, power, content or knowledge**. The first and last are the best value for small teams.
- Plan **minutes per step**, then calculate points.
- Mix schedules, and keep luck for spice.
- Prefer **horizontal** progress: new ways to play over bigger numbers.
- A level needs something **new**. If there is nothing, cut the level.
