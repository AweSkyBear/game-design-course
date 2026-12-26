# Planning, teams & cutting

> After this lesson you can make a plan that survives surprises, divide up work sensibly, and cut in a way that makes the game better.

## Why it matters

Plans for games are always wrong. The point is not to be right, but to notice **early** that you are wrong, and to have a choice then. If you notice in the last month, the choice is only between bad, late and exhausted.

## A plan with three distances

- **Near (1–2 weeks)**: concrete tasks, each at most two days, each with a name.
- **Middle (1–3 months)**: the next milestone. What will be **playable** that is not now?
- **Far**: only gates and rough blocks. More precision here is invented.

### Good milestones

A milestone describes **an experience, not a list of tasks**.

| Weak | Strong |
| --- | --- |
| "Inventory finished" | "A stranger can carry three things, and has to leave one behind" |
| "Sound 50%" | "Level 1 is complete with sound, start to finish" |
| "Bug fixing" | "Ten strangers play it through without a crash" |

### Estimating

1. Break it down until a piece takes at most **two days**.
2. Ask the person who will **do** it.
3. Write down what it really took. After a month you will know your factor.
4. Plan with only **60–70%** of the time. The rest goes on bugs, questions, illness, life.

## Priorities: the order matters

Work through the list from top to bottom so that the game would be **complete** if you had to stop at any time:

1. Core loop
2. One complete path from beginning to end, however rough
3. What the pillars call for
4. What testers need
5. More content
6. Whatever is nice

The second is unfamiliar for many: **have an ending early**, even if it consists of one line of text. A game with an ending can be released. A game without one cannot.

## Cutting is design

Cutting does not mean making things worse. It means investing in what remains.

**How to decide.** For each candidate:

- Which pillar does it serve? None → out.
- Does anyone miss it when I disable it for a test? No → out.
- What does it cost *until it is finished*, tests and bugs included?
- What else could be built with that time?

**How to do it:**

- **All the way.** A half-removed system goes on costing. If you want to keep something, put it on the list for the next game.
- **Early.** The cut in month three costs a feeling. In month twelve it costs finished work.
- **Say thank you.** Somebody worked on it. Explain the reason, and show what the time is going into instead.

::: tip Kill your darlings, with a safety net
Move cut things into a folder called "later" instead of deleting them. You will hardly ever look inside. But it makes letting go possible.
:::

## Working together

Roles in small and medium teams. In small ones, one person has several:

| Role | Looks after | Needs from the designer |
| --- | --- | --- |
| **Direction / lead design** | The whole, the pillars | – |
| **Programming** | Making it run | Behaviour, edge cases, priorities, early |
| **Art** | Making it readable and beautiful | Purpose, what must stand out, limits |
| **Sound & music** | Half of the feel | Triggers and mood, *not only at the end* |
| **Writing** | Voice | State of the systems, space for text |
| **Production** | Making sure it gets finished | Honest estimates |
| **Quality assurance** | The truth | What is intended and what is not |

A designer's authority is borrowed: from good reasons, listening and being right more often than wrong. "Because I'm the designer" uses it up.

**Rituals that are enough**: a short round each week (What is playable? What is blocked?), playing *together* every two weeks, a retrospective every month (keep / change / try).

## Crunch is a planning error

Longer hours help for a week or two and then produce mistakes that cost more time than they gained. If you find you will not make it, you have four options: **less content, more time, more people (slow, and with a delay), lower quality**. "We'll work at weekends" is not a fifth, but postpones the choice.

Alone it applies even more. Burning out is the most common way in which hobby projects end. Plan free weeks as fixed dates.

::: info 🔍 Through a lens: Team
Schell treats love for the project as something practical and not sentimental. Teams without it do not notice small faults, or do not mention them. If energy drops, do not first ask about productivity. Ask when the team last *played its own game together* and laughed.
:::

::: info 🤖 AI note
Assistants help with breaking down tasks, noticing what was forgotten ("which steps are missing before release on this platform?"), and summarising the week. Their time estimates sound certain and have nothing to do with your team. Use your own log. And count reviewing generated work as work: whoever accepts everything unread is only moving the effort into the beta.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A cut that makes the game better"
  :actors="[
    { id: 'l', label: 'Plan', icon: '📅' },
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'g', label: 'Game', icon: '🎮' },
    { id: 'p', label: 'Testers', icon: '🧑' },
  ]"
  :steps="[
    { from: 'l', to: 't', label: '7 weeks left, work for 11', kind: 'error', say: 'Month eight. Seven weeks to alpha, and by their own figures eleven weeks of work. It is good that they know.' },
    { from: 't', to: 't', label: 'weekends? no. choose', kind: 'self', say: 'Someone suggests working weekends. The team decides against it and looks at the list instead.' },
    { from: 't', to: 'l', label: 'horse riding: 3.5 weeks', say: 'The largest item is riding. Animations, stables, bugs with bridges. Three and a half weeks.' },
    { from: 't', to: 'g', label: 'switch riding off for the test', say: 'They do not argue about it. They switch it off in the build and test.' },
    { from: 'p', to: 'g', label: 'walk. notice the bird cages', kind: 'event', say: 'Testers walk. And because they walk, they notice the little things along the way for the first time.' },
    { from: 'p', to: 't', label: 'nobody asks for a horse', kind: 'res', say: 'No one asks for a horse. Two mention how beautiful the path is.' },
    { from: 't', to: 't', label: 'Sam built it. that hurts', kind: 'self', say: 'Sam worked on the riding for a month. The team says so openly, and shows what the time is going into.' },
    { from: 't', to: 'g', label: 'horse stays: you can stroke it', say: 'The horse stays in the game. It stands in the meadow and you can stroke it. Half a day.' },
    { from: 'l', to: 't', label: '7 weeks, work for 7.5', kind: 'res', say: 'Now the plan is nearly right.' },
    { from: 'p', to: 't', label: 'favourite moment: the horse', kind: 'res', say: 'In the next test someone names their favourite moment. The horse in the meadow.' },
  ]"
/>

## Try it

Take your task list (or the one from [the scope lesson](/modules/07-small-games/01-scope)). Suppose you have to release **in half the time**. What stays? Look at the result calmly: isn't that perhaps the better game?

## Common pitfalls

::: warning The plan as a promise
If deviations are punished, you will find out about them last. Reward whoever says "I won't make it" early.
:::

::: warning 90% finished
Something is finished or it is not. "Nearly" is a colour and not a number.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which is a good milestone?', options: ['Combat system 80 percent', 'Ten strangers can finish level 1 without help', 'Work on art'], answer: 1, explain: 'It describes a playable experience and can be checked clearly.' },
  { q: 'Why should there be a rough ending early on?', options: ['It motivates the writers', 'Endings are the easiest part', 'Then the game could be released at any time, and you can see the whole'], answer: 2, explain: 'A complete, thin game can be extended or shipped. A thick beginning cannot.' },
  { q: 'You have work for eleven weeks and seven weeks left. What is the first sensible step?', options: ['Work weekends', 'Check which large item nobody would miss, and cut it completely', 'Do a bit less of everything'], answer: 1, explain: 'One clean cut frees more than many small economies, and often makes the game clearer.' },
]" />

## Key takeaways

- Plan **precisely up close, roughly far away**. Tasks of at most two days.
- Milestones describe **playable experiences**.
- Work so that the game is **complete at any time**. Have an ending early.
- **Cut all the way, early and with a reason.**
- Crunch postpones a decision. Choose between content, time, people and quality.
