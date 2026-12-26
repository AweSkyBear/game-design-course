# Flow & difficulty

> After this lesson you can shape a difficulty curve, tell hard from unfair, and offer options that
> respect different players.

## Why it matters

"Too hard" and "too easy" are the two most common playtest comments, often about the same level. Neither
tells you what to do. Sometimes the numbers are off. More often, the player did not understand *why* they
failed.

## Flow, briefly

Psychologist Mihaly Csikszentmihalyi described **flow**: being so absorbed in an activity that you lose
track of time. The conditions are well known:

- **Clear goals**
- **Immediate feedback**
- **A challenge that matches your skill**, just at the edge of what you can do

Too much challenge brings anxiety, too little brings boredom. Since skill grows, the challenge must grow
too.

It is a helpful picture with two limits. First, not every game wants flow. Horror wants anxiety, and a
story may want you to stop and think. Second, a perfectly even ramp is dull.

## Use a sawtooth, not a ramp

Good difficulty goes **up in teeth**: rising tension, a peak, then a clear drop where the player gets to
feel powerful, then a new rise from a slightly higher base.

```
difficulty
   │                         /|
   │              /|       /  |  /
   │      /|    /  |     /    |/
   │    /  |  /    |  /
   │  /    |/      |/
   └──────────────────────────────► time
       new idea   new tool   new idea
```

The drop is where players *notice* they have improved. Without it they only ever feel behind.

## Three kinds of hard

| Kind | Example | Usually |
| --- | --- | --- |
| **Execution** | Do this jump precisely | Fine if retries are fast |
| **Understanding** | Work out how this lock works | Fine if clues are fair |
| **Endurance** | Do it all again from the start | Use with care: it tests patience |

Before you lower a number, find out **which kind** is hurting. A boss may be easy to beat and hard to
reach again because of a two-minute walk back. Shorten the walk.

## Hard but fair

Players accept a great deal of failure if they think it was **their** failure. A fair death passes three
tests:

1. **I could have seen it coming.** There was a tell, even if I missed it.
2. **I know what I did wrong.** Within a second.
3. **I want to try again right now.** Restarting is quick, and I lost little.

::: tip 🎮 In the wild
*Celeste* and *Super Meat Boy* are both very hard and not very frustrating. A death costs less than two
seconds, you restart on the same screen, and you always know which button you pressed too late. If they
had long loading screens, most people would stop at the first hard room.
:::

## Options without shame

Players differ by a factor of a hundred in skill, time and physical ability. Three ways to handle that:

1. **Choice inside the game.** A safe path and a risky one, an optional strawberry, a summon you may use.
   The most elegant way, because players adjust difficulty while playing.
2. **Settings.** Describe them by **experience**, not by rank. "Story: fights are forgiving" says more
   than "Easy", and does not insult anyone.
3. **Granular assists.** Game speed, extra health, aim help, skipping a puzzle. *Celeste*'s Assist Mode
   and *Hades*' God Mode (which makes you a little tougher each time you die) are much-admired examples.

Allow changes **at any time**. Nobody can choose the right difficulty before they have played.

### What about dynamic difficulty?

The game can also adjust itself quietly. *Resident Evil 4* is well known for doing this. It keeps people in
the game, with two risks. If players notice, their victories lose value. And if they can exploit it, they
will play badly on purpose. A gentle version for small games: adjust **help** (more health pickups, better
checkpoints) and not the **rules**.

::: info 🔍 Through a lens: Challenge
Schell asks whether your challenges are too easy, too hard or just right, whether they vary enough, and
how they keep up as the player improves. Try asking it about *one minute* and not the whole game. It is
much easier to answer.
:::

::: info 🤖 AI note
Bots, scripted or learned, can tell you whether a level is *possible* and how often a random player
survives it. They do not get annoyed. A useful arrangement: let bots find impossible and trivial levels
overnight, and spend your precious human testers on the rest. See
[Prototyping & balancing with AI](/modules/11-ai/03-prototype-balance).
:::

## ▶ Walkthrough

<SequencePlayer
  title="One tooth of the sawtooth"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'l', label: 'Level', icon: '🗺️' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'l', to: 'p', label: 'spinning blade, over solid floor', say: 'The tooth starts low. A spinning blade appears above solid ground. If you misjudge it, almost nothing happens.' },
    { from: 'p', to: 'l', label: 'learns the rhythm', say: 'The player learns the rhythm. This is challenge below their skill, on purpose.' },
    { from: 'l', to: 'p', label: 'blade over a pit', say: 'Now the same blade is over a pit. Same skill, higher stakes.' },
    { from: 'p', to: 'l', label: 'dies twice, laughs, passes', kind: 'event', say: 'They die twice. Each death is instant to retry and clearly their own mistake. They pass on the third try.' },
    { from: 'l', to: 'p', label: 'two blades, out of step', kind: 'error', say: 'The peak. Two blades, out of step with each other. This sits at the edge of their ability.' },
    { from: 'p', to: 'l', label: 'fails 9 times', kind: 'error', say: 'Nine failures. In the test, the designer watches the face and not the counter. Focused, or fed up?' },
    { from: 'd', to: 'l', label: 'fed up: long run back', say: 'Fed up. And the reason is not the blades. It is the fifteen-second run back to them.' },
    { from: 'd', to: 'l', label: 'checkpoint right before', say: 'The designer leaves the blades alone and moves the checkpoint. Endurance goes away, execution stays.' },
    { from: 'p', to: 'l', label: 'passes, fist in the air', kind: 'res', say: 'Now the ninth failure leads straight to a tenth try, and to a victory.' },
    { from: 'l', to: 'p', label: 'corridor with single, slow blades', kind: 'res', say: 'And here is the drop. An easy corridor with the blades from the beginning. The player runs through it and notices how good they have become.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="zFv6KAdQ5SE" title="What Capcom Didn't Tell You About Resident Evil 4" author="Game Maker's Toolkit" />

## Try it

Remember the last time you stopped playing because of difficulty. Which kind was it: execution,
understanding or endurance? Which of the three fairness tests failed? Write the smallest change that would
have kept you in.

## Common pitfalls

::: warning Tuning to yourself
You have played this level 400 times. If it is "about right" for you, it is brutal for everyone else. As a
rule of thumb, aim for *slightly boring for the developer*, and then test.
:::

::: warning Difficulty as more health
Enemies with triple health take longer and are not harder. Change behaviour, timing or combinations.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why do good difficulty curves drop after a peak?', options: ['To save on level design', 'So players notice that they have improved, and recover', 'By mistake'], answer: 1, explain: 'If challenge always rises exactly with skill, progress is invisible. The drop makes it visible.' },
  { q: 'Testers give up at a boss. They say it is not hard, but the walk back is tedious. What should you change?', options: ['The health of the boss', 'The checkpoint', 'Add a difficulty menu'], answer: 1, explain: 'This is endurance difficulty. Remove the walk and keep the fight.' },
  { q: 'Which label for an easier mode is best?', options: ['Easy', 'For beginners', 'Story: forgiving fights, focus on the tale'], answer: 2, explain: 'It describes the experience and not the person, so players can choose without feeling judged.' },
]" />

## Key takeaways

- Flow needs **clear goals, quick feedback and matched challenge**. Not every game wants it all the time.
- Shape difficulty as a **sawtooth**, with drops where players feel strong.
- Separate **execution, understanding and endurance**, and fix the one that hurts.
- Fair failure is **foreseeable, understandable and quickly retried**.
- Offer options in terms of **experience**, changeable at any time.
