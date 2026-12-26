# Randomness

> After this lesson you can decide where luck belongs in your game, predict what it does to the unluckiest player,
> and make odds feel fair.

## Why it matters

Randomness makes a small amount of content last. It gives beginners a chance and forces experts to adapt. It is
also the fastest way to make somebody throw a controller. The difference is mostly **when** the dice are rolled.

## Before or after the decision

| | Input randomness | Output randomness |
| --- | --- | --- |
| **When** | Before you decide | After you decide |
| **Example** | You draw five cards, then plan | You attack with a 75% chance to hit |
| **Feels like** | "What do I make of this?" | "Please, please, please" |
| **Strength** | Variety, adaptation, skill | Drama, risk assessment |
| **Danger** | A hopeless start | "I did everything right and lost" |

Neither is bad. But if your players talk about *unfair luck*, look first at **output** randomness on important
actions, and see whether you can move the roll earlier. The GMTK video below explores this idea in detail.

**Softening output randomness:**

- Make rolls **frequent and small** instead of rare and huge. Luck averages out over a hundred small hits.
- Give players **tools to influence** the odds: reroll, aim longer, spend a token.
- Let failure **give** something: a miss builds up a guaranteed hit.
- **Narrow the range.** 9–11 damage is planning. 1–20 is a lottery.

## Shapes of luck

One die is **flat**: each result is equally likely. Add several and you get a **bell**: the middle becomes common,
the edges become rare.

| Roll | Range | Chance of the maximum | Character |
| --- | --- | --- | --- |
| 1d12 | 1–12 | 8.3% | Wild |
| 2d6 | 2–12 | 2.8% | Reliable, with rare extremes |
| 3d4 | 3–12 | 1.6% | Very reliable |

Drawing cards **without replacement** is another thing again. When four of the five bad cards are gone, you *know*
that the future is better. The deck has a memory, dice do not. That is why card counting is a skill and "I'm due a
six" is a mistake.

## The unluckiest player is a real person

A drop with a 5% chance takes twenty tries **on average**. But look at the ends:

<LootLab />

With 5% and no pity timer, half of all players have it by try 14, and **one in a hundred needs 90 or more**. With
10,000 players, that is a hundred people, and they write reviews. Averages hide them.

Protection methods:

- **Pity timer**: guaranteed after N tries.
- **Rising chance**: each miss increases the odds.
- **Bag** (shuffled deck): put 1 win and 19 blanks in a bag and draw without replacement. *Tetris* has long used a
  "7-bag" in its official guideline, so that you never wait endlessly for the long piece.
- **Choice**: every tenth token buys the item you want.

## People are bad at probability, including you

- 90% feels like "always". When it fails, players suspect cheating.
- Streaks feel suspicious. A truly random sequence contains far more of them than people expect.
- After three misses at 50%, players feel that they are "owed" a hit.

Many games quietly bend the odds **in the player's favour**: the displayed 80% may really be higher after a few misses.
This is common and debated. A reasonable line: never bend **against** the player, and never bend anything they have
**paid** for.

If you show odds, show them **clearly**: "1 in 4" is easier to understand than "25%", which is easier than "low
chance". Where money is involved, exact odds may be legally required.

::: tip 🎮 In the wild
*Into the Breach* removed nearly all output randomness from tactics. Attacks hit, always. The luck lies in which
enemies and maps you get (input). When you lose, it was your plan. *XCOM* goes the other way and makes the missed 95%
shot a part of its legend. Both are right for the experience they want.
:::

::: info 🔍 Through a lens: Chance
Schell suggests asking what in your game is truly random and what only feels random, whether the randomness gives
players a feeling of excitement or of helplessness, and whether they can take interesting risks. "Helplessness" is the
word to listen for in tests.
:::

::: info 🤖 AI note
Ask for a simulation and not for the answer: "Write a script: 100,000 players, 3% chance, pity at 60. Print the median, 95th
and 99th percentile." Language models make mistakes in mental arithmetic with probabilities and present them with
confidence. Code can be checked.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The same dice, before and after the decision"
  :actors="[
    { id: 'g', label: 'Game', icon: '🎲' },
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'm', label: 'Monster', icon: '👹' },
  ]"
  :steps="[
    { label: 'Version A: roll after deciding', say: 'Version A rolls the dice after the decision. Watch what happens to the feeling of the player.' },
    { from: 'p', to: 'm', label: 'best move: attack from behind', say: 'The player thinks for a minute and finds the best move, an attack from behind.' },
    { from: 'g', to: 'p', label: 'rolls a 1: miss', kind: 'error', say: 'The die shows a one. A miss. The good decision made no difference.' },
    { from: 'm', to: 'p', label: 'hits back, you die', kind: 'error', say: 'The monster hits back and the run is over. The player says it was unfair, and the feeling is understandable.' },
    { label: 'Version B: roll before deciding', say: 'Version B uses the same dice, but rolls them first and shows them.' },
    { from: 'g', to: 'p', label: 'your dice: 1, 4, 6', say: 'The game rolls three dice and puts them on the table. One, four, six. Now decide what to do with them.' },
    { from: 'p', to: 'p', label: 'the 1 opens doors...', kind: 'self', say: 'The bad result is now material. A one is useless for attacking, but in this game low numbers open doors.' },
    { from: 'p', to: 'm', label: '6: attack, 4: block', say: 'They attack with the six, block with the four.' },
    { from: 'p', to: 'g', label: '1: slip out of the door', kind: 'event', say: 'And with the one they slip out of the door.' },
    { from: 'p', to: 'g', label: 'I made something out of that', kind: 'res', say: 'The same luck, and another sentence at the end. Not that was unfair, but I made something out of that.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="dwI5b-wRLic" title="The Two Types of Random in Game Design" author="Game Maker's Toolkit" />

## Try it

In the tool above, set the chance to 2%. Read the 95% number. Now find a pity timer that brings the *average* down only
slightly but halves the pain for the unlucky. Write down both values. You have just designed a fairer drop.

## Common pitfalls

::: warning Essentials behind luck
If players need the key, do not make it a 10% drop. Luck may decide what is **extra**.
:::

::: warning Everything random
If maps, enemies, items and prices all roll, nothing can be learned. Keep some things fixed, so that players can build up
knowledge.
:::

## Quiz

<Quiz :questions="[
  { q: 'You draw five cards and then plan your turn. What kind of randomness is it?', options: ['Input randomness', 'Output randomness', 'No randomness'], answer: 0, explain: 'The luck comes before the decision, so you can respond to it with skill.' },
  { q: 'A drop has a 5 percent chance. About how many tries does the unluckiest 1 in 100 need?', options: ['20', '40', '90 or more'], answer: 2, explain: 'The average is 20, but the tail is long: 0.95 to the power of 90 is about 1 percent.' },
  { q: 'Players complain about unfair misses at 80 percent. Which change keeps some tension but removes helplessness?', options: ['Show 60 percent instead', 'Each miss raises the chance of the next hit', 'Make damage more random'], answer: 1, explain: 'Failure now gives something, and long streaks of bad luck disappear.' },
]" />

## Key takeaways

- Luck **before** the decision creates variety. Luck **after** it creates drama, and complaints.
- Several dice give a bell, a deck has a memory. Choose the shape on purpose.
- Design for the **99th percentile**, not only for the average.
- Use **pity, bags or rising chances** for anything players want badly.
- State odds clearly. Never bend them against the player.
