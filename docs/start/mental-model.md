# The designer's mental model

> You never design fun directly. You design rules, players bring them to life, and an experience
> happens in someone's head. Everything in this course follows from that gap.

## You make rules, players make experiences

A painter controls every brush stroke the viewer sees. A game designer does not have that luxury.
You write "enemies drop coins". A player decides whether to risk one more fight for those coins, and
feels greedy, clever or foolish. You did not write *greedy*. You built a situation where greed was
likely.

The **MDA framework** (Hunicke, LeBlanc and Zubek) gives this chain names:

| Layer | What it is | Example: poker |
| --- | --- | --- |
| **Mechanics** | The rules and pieces you write | Hidden cards, betting rounds, folding |
| **Dynamics** | The behaviour that appears when people play | Bluffing, reading faces, pot-building |
| **Aesthetics** | The feelings that behaviour produces | Tension, nerve, triumph |

Notice that *bluffing appears nowhere in the rules of poker*. It emerges from hidden information plus
betting.

**You read the chain left to right. The player reads it right to left.** They feel something first,
and may never think about the rules at all. So you must work from both ends: choose a feeling, guess
at rules, and watch whether the feeling turns up.

## Guess, build, watch, change

Nobody can predict dynamics reliably, including veterans. So design is not "think hard, then build".
It is a loop:

1. **Guess**: "If ammunition is scarce, players will feel tense and plan ahead."
2. **Build** the cheapest thing that could prove you wrong.
3. **Watch** someone play it. Say nothing.
4. **Change** one thing and go round again.

What did you see? Perhaps players with scarce ammunition do not feel tense. They hoard it, never
fire, and get bored. That is not a failure. You learned it in an evening instead of a year.

## ▶ Walkthrough

<SequencePlayer
  title="From a rule to a feeling, and back"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'g', label: 'Rules', icon: '📜' },
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'e', label: 'Experience', icon: '💭' },
  ]"
  :steps="[
    { from: 'd', to: 'd', label: 'aim: tense, careful play', say: 'The designer starts with a feeling: every shot should matter.' },
    { from: 'd', to: 'g', label: 'mechanic: only 6 bullets', say: 'They cannot write tension into a rulebook, so they guess at a rule that might cause it. Six bullets, rarely refilled.' },
    { from: 'g', to: 'p', label: 'offers a situation', say: 'The rules offer the player a situation. Now control passes to someone else.' },
    { from: 'p', to: 'g', label: 'hoards, never shoots', kind: 'event', say: 'The player does something nobody planned. Bullets are so precious that they never fire one.' },
    { from: 'p', to: 'e', label: 'feels: bored, anxious', kind: 'error', say: 'The experience is not tension. It is dull caution, and running past every enemy.' },
    { from: 'e', to: 'd', label: 'observed in a playtest', kind: 'res', say: 'The designer learns this only by watching. No amount of staring at the rule would have shown it.' },
    { from: 'd', to: 'g', label: 'change: enemies drop 1 bullet', say: 'One change: a defeated enemy usually drops a bullet. Shooting well now pays for itself.' },
    { from: 'g', to: 'p', label: 'offers a new situation', say: 'The situation is different now. Spending a bullet is an investment, not a loss.' },
    { from: 'p', to: 'e', label: 'feels: tense, then clever', kind: 'res', say: 'The player lines up a careful shot, holds their breath, and earns the bullet back. There is the feeling.' },
    { label: 'Repeat until the feeling is reliable', say: 'That was one trip around the loop. Finished games have been around it hundreds of times.' },
  ]"
/>

## Four beliefs to carry with you

- **The player is never wrong about how they feel.** They are often wrong about how to fix it. "Give
  me more ammo" is a request. "I felt helpless" is information.
- **Ideas are cheap and tested ideas are not.** Do not guard your idea. Show it and test it.
- **Every element must earn its place.** If nobody misses it when it is gone, it was a cost.
- **A finished small game teaches more than an unfinished large one.** Most lessons about pacing,
  onboarding and balance only appear at the end.

::: tip 🎮 In the wild
*Tetris* has no story, no characters and one kind of input. Its rules produce a feeling that nearly
everyone recognises: calm order, creeping panic, relief. Work out which *single* rule matters most to
that feeling. (Suggestion: imagine full lines not disappearing.)
:::

## Try it

Pick a game you know well. Write three rows in your journal: one **mechanic**, the **dynamic** it
causes, and the **feeling** that follows. Then change the mechanic on paper and predict the other
two. You have just done design.

## Quiz

<Quiz :questions="[
  { q: 'In MDA terms, bluffing in poker is…', options: ['A mechanic', 'A dynamic', 'An aesthetic'], answer: 1, explain: 'No rule mentions it. It is behaviour that appears when people play with hidden cards and betting.' },
  { q: 'A tester says: give me a bigger inventory. What is the most useful response?', options: ['Add ten slots', 'Ignore it, players do not understand design', 'Find out what they were trying to do when the inventory got in the way'], answer: 2, explain: 'Players report feelings accurately and solutions unreliably. The problem may be junk items, not slot count.' },
  { q: 'Why can designers not simply think harder instead of testing?', options: ['Dynamics emerge from players and rules together, and are hard to predict', 'Testing is a publisher requirement', 'Thinking is slower than coding'], answer: 0, explain: 'The behaviour between your rule and the feeling is produced by other people. You have to look.' },
]" />

## Key takeaways

- Designers control **mechanics** only. **Dynamics** and **feelings** emerge in play.
- Work from both ends: start with a feeling, guess at rules, then watch.
- Design is a loop: guess, build cheaply, watch, change one thing.
- Trust what players feel. Treat their proposed fixes as clues.

**Next:** [Module 01, Foundations](/modules/01-foundations/).
