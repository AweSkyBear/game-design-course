# Capstone 1: one-button arcade

> Design a game with a single input that a stranger understands in five seconds and that still has something to discover after an hour.

<LabLink time="~6 hours" need="paper, a phone stopwatch, two people" :files="['capstone-checklist.md', 'one-pager.md', 'feature-spec.md', 'playtest-plan.md']" />

## The brief

> *A small studio (one person, eight weeks) wants a game for phone and browser. One input: press, hold, release. A round takes 30 to 90 seconds. It has to be fun without sound on a bus and better with sound at home.*

## What makes this hard

There is nowhere to hide. With one button every weakness of the core is visible at once. All the depth has to come from **timing, state and situation**: *when* you press, *what* is happening then, and *what it costs*.

## Constraints

- Exactly **one** button. No swiping, no tilting.
- No text during the game.
- Game over → playing again: **less than one second**.
- At most **five** kinds of object on screen.
- Everything must fit into eight weeks for one person. Do the sum.

## Study first (45 min)

Play two and take them apart using the [teardown sheet](/modules/01-foundations/lab): *Canabalt*, *Flappy Bird*-likes, *Downwell* (three inputs, but a lesson in double meanings), *One Finger Death Punch* (two buttons), *Super Hexagon* (two directions). Question: **how many meanings does one press have?**

## Deliverables

The [usual nine](/modules/12-capstones/#deliverables-the-same-for-all), and as the **detailed piece**:

- A **meaning table** for the button: situation × press / hold / release → effect
- A **feel spec** for the main action: timeline in milliseconds, with anticipation, action, reaction, sound, picture
- A **sketch of the first 60 seconds**, as a strip of eight pictures

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| Three toys | 1 | Three verbs, each with a sentence on why pressing alone is nice |
| Paper test | 1.5 | Someone taps on the table while you move a coin, and wants to go again |
| Meaning table + objects | 1.5 | Every object changes *when* you want to press |
| Feel spec + first minute | 1 | Someone else can explain the strip to you |
| Second test, plan, one-pager | 1 | Checklist complete |

## Design questions

1. Is **not pressing** a decision too? If not, half your game is missing.
2. What does holding cost? Without a price everyone always holds.
3. Where is the **risk players take voluntarily** (a near miss, a longer hold)?
4. What does a beginner see after three seconds, and an expert only after an hour?
5. What makes someone say "my own fault" after losing?
6. What is different in round 50, although nothing new gets unlocked?

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| Round, beginner | 20–40 s | Under 10 s feels unfair |
| Round, after 20 tries | 60–90 s | Growing? |
| Speed increase | +5% every 10 s | When does it become hopeless? |
| Decisions per second | 0.5–1.5 | Above 2 it becomes pure reflex |
| Lenient window | 80–120 ms | Leave it out for comparison |

## Lenses

**Toy** (is pressing fun without points?) · **Skill** · **Triangularity** (small and safe or large and risky) · **Juiciness** · **Elegance** (how many purposes does each part have?)

## AI notes

This is the capstone in which a **grey-box prototype** pays off most: one file, sliders for all the values above, restart with one key. [How to brief it](/modules/11-ai/03-prototype-balance). Do **not** ask for ideas for the verb. "One-button game" is so common that you will get the average straight away.

## Risks

- **It turns into a reflex test.** Remedy: more prediction, less speed.
- **Fair, but dull.** There is no voluntary risk. See question 3.
- **Growing by unlocking.** If only new skins keep people playing, the core is not carrying it.

## Stretch goals

- An **accessible version** with slower speed, for people who react more slowly, that still has a complete arc of its own.
- A second mode using the same objects but the opposite aim.
- Two players, one device, one button each.

## Done when

Two strangers understood the game without a word from you, at least one of them wanted another go without being asked, and you can say **what the button means in five situations**.

→ [Review & rubric](/modules/12-capstones/review)
