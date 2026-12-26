# Lab: balance a tiny shop

> Six items, one spreadsheet, ten duels. You will be wrong on paper, and learn exactly where.

<LabLink time="90 min" need="a spreadsheet, two six-sided dice, tokens, one opponent" :files="['balance-sheet.csv']" />

## The game

A two-player duel. Learn it in two minutes.

- Each player has **20 health** and **20 gold**. Buy **secretly**, then reveal together. You may buy several items, and each only
  once.
- Every round, both roll **one die** and add their **attack**. Each takes damage equal to the opponent's total **minus their own
  armour** (at least 0).
- Damage happens at the same time. First at 0 loses. If both fall in the same round, it is a draw.

| Item | Cost | Effect |
| --- | --- | --- |
| Sword | 8 | +3 attack |
| Shield | 8 | +2 armour |
| Dagger | 4 | +1 attack |
| Potion | 5 | Once: heal 6 at the start of a round |
| Bow | 10 | +2 attack, and in round 1 you take no damage |
| Lucky coin | 6 | Once per round you may reroll your die, and must keep the second result |

## Step 1: predict (10 min)

Without calculating: which purchase will win? Which item will nobody buy? Write it down.

## Step 2: build the sheet (25 min)

Open the CSV in a spreadsheet. The **sword is the anchor**. For each item estimate its value in "damage over a whole duel" and
calculate value ÷ cost. Assume a duel of about four rounds, and check that assumption later.

::: details Hints for the estimates
- **+1 attack**, 4 rounds: about 4 damage dealt.
- **+1 armour**, 4 rounds: about 4 damage prevented. So armour and attack are worth about the same here. Is that also true if duels
  become *longer*? (Think about what armour does to the length.)
- **Potion**: 6 health, regardless of length. So it is relatively better in **short** duels.
- **Lucky coin**: a die averages 3.5. Reroll 1, 2 and 3, and the average rises to 4.25. That is +0.75 per round, so about 3 over
  four rounds.
- **Bow**: +2 attack, plus one round without damage.
:::

## Step 3: ten duels (30 min)

Play ten, and write down purchases, rounds and the winner. Then calculate **pick rate** and **win rate** for each item.

## Step 4: one bold change (15 min)

Choose the most disturbing item. Double or halve **one** number. Five more duels.

## Step 5: compare (10 min)

- How long did duels really last? Correct your sheet.
- Which estimate was furthest off, and what does that say about the item?
- Did your change create a new problem?

<<< @/public/templates/balance-sheet.csv

::: details Optional: check with a simulation
Give an AI assistant the exact rules above, and ask for a script that lets every affordable purchase fight every other one
5,000 times and prints a table of win rates. **First test the script** with two identical purchases: wins should be equal. Compare
its favourite with yours. Then ask yourself: is that purchase also *fun* to play?
:::

## Stretch goals

- Add a seventh item that beats the currently strongest purchase and is bad against everything else.
- Change **one rule** and not a number (for example "reveal one item before buying the second"). Which had more effect?

## What you practised

- Turning effects into a common currency
- Learning from the difference between sheet and play
- Changing one thing, boldly
