# Listening, ideas & the rule of the loop

> After this lesson you can state a design problem properly, filter ideas cheaply, and plan your work
> as a series of loops that each remove a risk.

## Why it matters

Beginners guard their idea and build it in secret for a year. Experienced designers treat the first
idea as raw material and rush it into contact with reality. Schell's book argues that this habit
matters more than talent, and it begins with a surprising skill.

## The most important skill is listening

Not hearing, but paying attention in order to find out what is really going on. Schell names five
things to listen to:

| Listen to | What you are trying to find out | On a team of one or two |
| --- | --- | --- |
| **Your team** | What do they see that you do not? What do they care about? | Also contractors, and the friend who does the music |
| **Your audience** | What do they do when nobody is explaining? | Watch, do not ask |
| **Your game** | Which parts are pulling in the wrong direction? | The prototype often wants to be a slightly different game |
| **Your client** | What do they want underneath what they say? | Publisher, platform, teacher, jam theme |
| **Yourself** | What do *you* really think? | If you avoid playing your own build, notice that |

The fourth is worth a closer look. A publisher who says "add multiplayer" may mean "I am worried
nobody will stream it". Solve the worry and you may not need multiplayer.

## State the problem before the solution

"I need to design a double jump" is a solution. The problem might be "players cannot recover from a
mistake, so they stop taking risks". Write the problem down and other answers appear: a wall grab, a
rope, checkpoints, slower falling.

A good **problem statement** includes the goal and the constraints:

> How can we make players feel safe enough to experiment, using only the two buttons we have, in a game
> that must run on a phone?

It gives you more room to be creative, a way to measure success, and a shared target for the team.

## Getting ideas, briefly

- **Look outside games.** Kitchens, train timetables, your grandmother's arguments. If your
  inspiration is only other games, your game will be about games.
- **Write everything down**, by hand if you can, and number the ideas. Aim for thirty. The first ten
  are what everyone thinks of.
- **Mix categories**: pick a verb, a place, a feeling and a constraint from separate lists.
- **Leave it alone for a night.** Schell gives real weight to the subconscious. Feed it a clear
  problem, then go for a walk.

## Eight filters

Your idea must eventually pass eight tests. You may change the idea *or* argue with the filter, but do
not ignore one:

1. **Artistic impulse**: does it feel right to you?
2. **Demographics**: will the intended audience like it?
3. **Experience**: is it a well-designed experience?
4. **Innovation**: is there something new enough to notice?
5. **Business and marketing**: can it earn back its cost, or meet your goal?
6. **Engineering**: can *you* build it?
7. **Social and community**: does it work for the groups who will play it?
8. **Playtesting**: do people enjoy it when they really play?

For a hobby project, "earn back its cost" may simply mean "worth four months of my evenings". Answer it
honestly anyway.

## The rule of the loop

The central rule, paraphrased: **the more times you test and improve a design, the better it gets.**
Schell calls it an absolute truth, with no exceptions. So two questions run your whole project:

1. **How do I make each loop count?** Aim it at your biggest risk.
2. **How do I make loops faster?** Use cheaper prototypes, tools you know, testers on call.

### A loop, step by step

1. State the problem.
2. Think of some solutions. Choose one.
3. List the **risks**: what could make this fail?
4. Build the smallest prototype that tests the biggest risk.
5. Test it with people.
6. Say what you learned. Write a new problem statement. Go again.

### Risk first, not fun first

The tempting order is to build the enjoyable parts first. The better order is to start with **whatever
could kill the project**.

| Risk | Cheap test |
| --- | --- |
| "The core action may not be satisfying" | Grey boxes, one evening |
| "Players may not understand the goal" | Paper version, one stranger, no explanation |
| "Forty characters are too many to draw" | Draw two at final quality and time it |
| "Nobody will care" | Show a one-line pitch and a mock screenshot to ten people |

::: info 🤖 AI note
AI shortens step 4 a great deal, and that is its best contribution to the rule of the loop. But faster
building only helps if **testing** keeps up. Ten prototypes and no testers is zero loops. Spend some of
the time you save on finding people.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Three loops, each aimed at the biggest risk"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'pr', label: 'Prototype', icon: '🧪' },
    { id: 'p', label: 'Testers', icon: '👥' },
    { id: 'l', label: 'Risk list', icon: '⚠️' },
  ]"
  :steps="[
    { from: 'd', to: 'd', label: 'problem statement', say: 'The idea is a calm game about steering a ferry through fog. The problem statement: how can we make players feel responsible for passengers, in five-minute sessions?' },
    { from: 'd', to: 'l', label: 'is steering a slow boat dull?', say: 'List the risks. The biggest is obvious. A slow boat might simply be boring to steer.' },
    { from: 'd', to: 'pr', label: 'loop 1: triangle on blue, 1 night', say: 'Loop one takes one evening. A triangle on a blue square, with some drift. No fog, no passengers.' },
    { from: 'pr', to: 'p', label: 'three people try it', say: 'Three people try it. You are testing one question only.' },
    { from: 'p', to: 'd', label: 'drifting is nice, docking is great', kind: 'res', say: 'Answer: the drifting is pleasant, and docking is unexpectedly satisfying. The risk is gone, and the game has pointed at its own best part.' },
    { from: 'l', to: 'd', label: 'next: do passengers matter?', kind: 'error', say: 'The next risk rises to the top. Will anyone care about the passengers?' },
    { from: 'd', to: 'pr', label: 'loop 2: names + one line each', say: 'Loop two. Each passenger gets a name, a destination and one line of text. Two hours of work.' },
    { from: 'p', to: 'd', label: 'who was the lady with the dog?', kind: 'res', say: 'Testers ask about a passenger who did not come back. That is caring, and it cost one sentence.' },
    { from: 'd', to: 'pr', label: 'loop 3: fog hides the rocks', say: 'Loop three tests the danger. Is fog tense, or just irritating?' },
    { from: 'p', to: 'd', label: 'irritating; I could not know', kind: 'error', say: 'Irritating. They hit rocks they could not have seen. A failure, found in week two and not in month ten.' },
    { from: 'd', to: 'l', label: 'new problem: fair warning in fog', say: 'And that gives a better problem statement. How can fog warn you fairly? Bells on the rocks, perhaps. The next loop begins.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="rDjrOaoHz9s" title="Fail Faster - A Mantra for Creative Thinkers - Extra Credits" author="Extra Credits" />

## Try it

Write the problem statement for your current idea. List five risks and sort them by *how badly would
this hurt* and *how unsure am I*. For the top one, describe a test you could run in **two evenings or
less**.

## Common pitfalls

::: warning Loops without an exit
Iterating forever is also a failure. Decide beforehand what "good enough" looks like, for example "four
of five testers start a second game without being asked".
:::

::: warning Listening only to praise
Notice which feedback you wanted to argue with. That is usually the part to look at first.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which of these is a problem statement?', options: ['Add a grappling hook', 'How can players recover from a missed jump without slowing the pace?', 'Make the levels better'], answer: 1, explain: 'It names a goal and a constraint, and leaves the solution open. A grappling hook might be one answer among many.' },
  { q: 'What should your first prototype test?', options: ['The part you are looking forward to', 'The menu flow', 'The risk most likely to kill the project'], answer: 2, explain: 'If the riskiest assumption is wrong, you want to know before you build anything on top of it.' },
  { q: 'AI lets you build prototypes five times faster, but you test as rarely as before. How does the rule of the loop see it?', options: ['Little gained: a loop only counts when it includes testing and learning', 'Five times as many loops', 'Playtests are no longer needed'], answer: 0, explain: 'Building without testing is not iteration. The slow step is now finding players.' },
]" />

## Key takeaways

- Listen to your **team, audience, game, client and self**.
- Write the **problem**, not the solution.
- Run ideas past the **eight filters** early, when changing them is free.
- More **good loops** make a better game. Make each one count, and make them fast.
- Order the work by **risk**, not by what is fun to build.

**Source**: listening, problem statement, eight filters and the rule of the loop from Jesse Schell, *The
Art of Game Design*. The advice for small teams and the examples are this course's.
