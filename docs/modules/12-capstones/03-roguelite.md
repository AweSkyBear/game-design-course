# Capstone 3: roguelite deckbuilder

> Design forty cards (or dice, tiles, tools) that make up a different game every time, and prove with numbers that no combination breaks all the others.

<LabLink time="~12 hours" need="index cards, dice, a spreadsheet, three people" :files="['capstone-checklist.md', 'one-pager.md', 'balance-sheet.csv', 'gdd.md', 'playtest-plan.md']" />

## The brief

> *Two to three people, twelve months, PC and handhelds. A run takes 30–45 minutes. The game needs an idea that is not "Slay the Spire, but with…". You design the core, a first set of 40 building blocks, one complete run and the balancing.*

## What makes this hard

The genre is full and good. Players know its rules, which helps you, and compare it with the best, which does not. In addition **combinations grow faster than you can test**: 40 cards already form 780 pairs.

## Constraints

- The central action is **not** "play cards for energy against an enemy with an announced attack". Change at least one of the three.
- 40 building blocks at most in the first set. Each fits into **one** sentence.
- Every run ends after 45 minutes, won or lost.
- Permanent progress between runs may bring **variety but not strength**.
- Randomness mostly comes *before* the decision.

## Study first (1.5 h)

*Slay the Spire*, *Balatro*, *Monster Train*, *Luck be a Landlord*, *Inscryption*. For two of them: **which one thing did it do differently from its predecessors, and what followed from that?** See the [case study on Balatro](/modules/07-small-games/03-case-studies).

## Deliverables

The usual nine, and as the **detailed piece**:

- **40 building blocks** in the balance sheet: cost, effect, value estimate, tags, rarity
- **Archetype matrix**: 4 directions × what each needs, what counters it, how you recognise it early
- **One complete run**, written out: every offer, every decision, why
- **Balance report**: what you worked out, what you tested, what is still a guess

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| Core with 12 cards | 2 | One fight / one round is exciting **without** any rewards |
| Test 1 | 1 | Two people argue about which card is better |
| 40 cards, 4 archetypes | 3.5 | Each card is wanted in at least one deck and unwanted in another |
| Run structure | 1.5 | An interest curve with at least one calm spot |
| Numbers / simulation | 2 | Three simple strategies compared |
| Test 2, plan, one-pager | 2 | Checklist complete |

## Design questions

1. What is the **smallest** exciting decision? One hand, one roll?
2. When does the player know *which* deck they are building? Too early is dull, too late is luck.
3. Which cards are **bridges** between two directions?
4. How does somebody lose, and do they know why?
5. When is it right **not** to take a reward?
6. What does the hundredth run show that the tenth did not?

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| Win rate, experienced players, normal level | 25–40% | Beginners below that are fine if runs are *interesting* |
| Offer after each fight | 1 of 3 | 1 of 2 and 1 of 4 for comparison |
| Rarity | 60 / 30 / 10% | Rare = stranger and not just stronger |
| Archetype cards per direction | 7–8 of 40, remainder neutral or a bridge | Does the deck come together by fight 4? |
| Strength over the run | ×8 to ×12 from beginning to end | Do opponents keep pace? |

Try the odds in the [randomness lab](/modules/05-systems/03-randomness).

## Lenses

**Emergence** · **Expected Value** · **Meaningful Choices** · **Surprise** · **Goals** (within the round, the run, over many runs)

## AI notes

This is the strongest case for **simulation**: 10,000 runs with three simple strategies show dominant cards and dead ones overnight. Do carry out the [three checks](/modules/11-ai/03-prototype-balance) beforehand. Assistants are also useful as a *multiplier* for card variants in **your** style. Of 30, keep 3. Combinations that only exist because they sound good make for a deck without a character.

## Risks

- **A numbers ladder instead of variety.** If the best card is always the one with more damage, you have one archetype.
- **Too many keywords.** Four new terms in the first set are plenty.
- **Balancing until everything is equal.** Players want to break the game. Make sure that it *takes some doing*.
- **Permanent strength as a crutch.** It hides whether the core is good.

## Stretch goals

- Ten difficulty levels, each of which changes *one rule* and not a number.
- A "daily run" with a shared random seed. What do people talk about afterwards?
- A second starting kit that turns three weak cards into strong ones.

## Done when

Two testers have won or lost with **different** decks and can explain their own; no strategy in your figures wins more than twice as often as another sensible one; and your hook does not contain the word "like" twice.

→ [Review & rubric](/modules/12-capstones/review)
