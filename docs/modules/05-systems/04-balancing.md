# Balancing in practice

> After this lesson you can set up a balance sheet, price things consistently, and know when to stop calculating and
> start watching.

## Why it matters

Perfect balance is not the aim. If everything is equally good, choices do not matter. The aim is that **every option is the
best one sometimes**, and that no option is the best one always. Getting there by feeling alone takes for ever. By spreadsheet
alone, it does not work at all.

## A five-step method

1. **Anchor.** Choose one plain element as the reference. "The basic sword is worth 10 points and costs 10 gold." Everything
   is compared with it. Do not change the anchor.
2. **Convert to one currency.** How much is 1 armour worth in damage? Estimate. Writing it down matters more than being right.
3. **Cost curve.** List all items with cost and total value. Those far above the line are too strong, those far below too weak.
4. **Play.** Watch what gets picked, what wins, and what nobody mentions.
5. **Change one thing, boldly.** Double it or halve it, then narrow it down.

## Expected value

The average result of an uncertain option:

> **EV = chance × result**, added up over all results

| Option | Calculation | EV |
| --- | --- | --- |
| Dagger: 100% for 6 | 1.0 × 6 | 6.0 |
| Axe: 60% for 11 | 0.6 × 11 | 6.6 |
| Bomb: 25% for 30 | 0.25 × 30 | 7.5 |

The bomb is best on paper. But when the enemy has 6 health left, the dagger is better: it **always** finishes the job. **The
value depends on the situation.** EV gives you a starting price and not the truth.

## A small balance sheet

| Item | Cost | Damage | Armour | Special | Value (dmg ×1, arm ×1.5) | Value ÷ cost |
| --- | --- | --- | --- | --- | --- | --- |
| Sword (anchor) | 10 | 10 | 0 | – | 10 | 1.00 |
| Shield | 10 | 2 | 5 | – | 9.5 | 0.95 |
| Spear | 14 | 12 | 0 | first strike (+3) | 15 | 1.07 |
| Plate armour | 20 | 0 | 18 | slow (−4) | 23 | **1.15** |

Plate armour stands out. Is it a problem? Only a test will tell. Maybe "slow" hurts more than your −4 suggests. The sheet tells
you **where to look**.

## Three ways to make options comparable

- **Numeric**: price and strength follow a curve. Precise, and a bit dull on its own.
- **Circular (rock–paper–scissors)**: A beats B, B beats C, C beats A. It balances itself, as long as players can **scout and
  react**. If they choose blindly, it is a guess.
- **Orthogonal**: options do *different* things: one is fast, one goes through walls, one heals. Hard to calculate and the
  richest for players. Balance these by **situations**: does each get its moment?

::: tip 🎮 In the wild
The team behind *Slay the Spire* collected data from many runs during early access: which cards were offered, picked, and
present in winning decks. A card that is often picked and seldom wins is a trap. One that is seldom picked and often wins is
underestimated, or only useful to experts. They tell the whole story in the talk below. Note that the data showed *where*, and
people decided *what*.
:::

## Pick rate and win rate

Two numbers for each option, and four conclusions:

| | Wins often | Wins rarely |
| --- | --- | --- |
| **Picked often** | Too strong. Weaken it, or strengthen its rivals | Attractive trap. Explain it better or make it better |
| **Picked rarely** | Hidden gem, or an expert tool. Often fine | Dead. Rework it or cut it |

With 20 test runs, treat this as a hint and not as proof. Small numbers fluctuate a lot.

## Buff or nerf?

- **Prefer to raise the weak** when several things lag behind. Players like it.
- **Lower the strong** when *one* thing pushes everything else aside. Buffing nine items to match a broken tenth raises the
  power of the whole game.
- In a **single-player** game, "too strong" may be a delight. Ask first if it *removes decisions*. An absurd combination that is
  hard to find is a gift.

::: info 🔍 Through a lens: Expected Value
Schell points out that the actual value and the value players *perceive* may be far apart. If something is balanced on paper and
nobody takes it, the presentation may be the problem: a dull name, a weak sound, a text that hides its best use. Change these
before you change the number.
:::

::: info 🤖 AI note
Good jobs for an assistant: building the sheet, writing formulas, simulating 10,000 fights between simple strategies, and
searching for a combination that beats everything. A bad job: deciding on the numbers. Its simulated players do not get bored, do not
fear loss and do not like the big hammer simply because it is big. Your players do.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From spreadsheet to table and back"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 's', label: 'Sheet', icon: '📊' },
    { id: 'p', label: 'Players', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 's', label: 'anchor: sword = 10 for 10 gold', say: 'Start with an anchor. The plain sword is worth ten and costs ten. It will not change.' },
    { from: 'd', to: 's', label: 'price the other items', say: 'All other items are converted into the same currency and priced against the sword.' },
    { from: 's', to: 'd', label: 'plate armour: 15% too good', kind: 'event', say: 'The sheet flags the plate armour. Fifteen percent too much value for its price.' },
    { from: 'd', to: 'd', label: 'note it, do not fix it yet', kind: 'self', say: 'The designer makes a note and changes nothing. The sheet is a guess and has not met a player yet.' },
    { from: 's', to: 'p', label: 'ten duels', say: 'Ten duels with real people.' },
    { from: 'p', to: 'd', label: 'plate: picked once, lost', kind: 'res', say: 'Surprise. Plate armour was picked once, and it lost. Being slow hurts far more than expected.' },
    { from: 'p', to: 'd', label: 'spear: 8 picks, 7 wins', kind: 'error', say: 'The real problem is the spear. Eight picks, seven wins. The sheet called it almost fine.' },
    { from: 'd', to: 's', label: 'first strike: +3 becomes +8', say: 'So the estimates in the sheet are corrected. First strike is worth eight points and not three, because it often ends the duel.' },
    { from: 'd', to: 'p', label: 'bold: spear 14 to 22 gold', say: 'Then one bold change. The spear goes from fourteen to twenty-two gold.' },
    { from: 'p', to: 'd', label: 'spear 3 of 10: feels special', kind: 'res', say: 'Now it is picked three times out of ten, and people say it feels special. The sheet knows more than before. That is one round of balancing.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="7rqfbvnO_H0" title="Slay the Spire: Metrics Driven Design and Balance" author="GDC Festival of Gaming" />

<VideoEmbed id="WXQzdXPTb2A" title="How Games Get Balanced" author="Game Maker's Toolkit" />

## Try it

Rock–paper–scissors with a price: winning with rock earns 1 point, with paper 2, with scissors 3. What will people play
most? Guess first, then play twenty rounds with someone and count.

## Common pitfalls

::: warning Balancing too early
As long as rules still change every week, every number is wasted. Aim for "roughly works" until the core is settled.
:::

::: warning Changing five things at once
You will not know what helped. One change per test, and keep a log.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the goal of balancing?', options: ['All options are equally strong everywhere', 'Every option is the best one sometimes, and none is best always', 'The strongest option costs the most'], answer: 1, explain: 'Total equality makes choices meaningless. Situational strength makes them interesting.' },
  { q: 'An option is often picked but seldom wins. What is it?', options: ['Too strong', 'An attractive trap', 'A hidden gem'], answer: 1, explain: 'It promises more than it delivers. Improve it or make clear what it is good for.' },
  { q: 'An option has a 25 percent chance of 30 damage. What is its expected value?', options: ['7.5', '30', '25'], answer: 0, explain: '0.25 times 30 is 7.5. Whether that is good depends on the situation.' },
]" />

## Key takeaways

- **Anchor, convert, curve, play, change boldly**, one thing at a time.
- **Expected value** gives a starting price. Situations give the true value.
- Combine numeric, circular and **orthogonal** balance.
- Read **pick rate and win rate** together, and be careful with small samples.
- Ask of every "too strong": does it **remove decisions**?
