# Capstone 2: puzzle game

> Design one rule, and fifteen levels that let a person discover all that lies within it.

<LabLink time="~8 hours" need="squared paper, counters or coins, three people" :files="['capstone-checklist.md', 'one-pager.md', 'level-sheet.md', 'playtest-plan.md']" />

## The brief

> *Two people, six months, PC and tablet. A puzzle game without a time limit, with about 60 levels in the final version. You design the central rule, the first 15 levels and the plan for the remaining 45.*

## What makes this hard

You know the solution. From that moment on you are the worst judge of your levels. Everything depends on watching other people think, and **not helping**.

## Constraints

- Can be played on a grid, with counters. If it does not work on paper, choose another rule.
- **One** central rule, plus three elements at most that react to it.
- No text instructions.
- Undo is always available, and unlimited.
- No level may be solvable merely by trying everything out.

## Study first (1 h)

*Baba Is You*, *Stephen's Sausage Roll*, *A Monster's Expedition*, *Patrick's Parabox*, *The Witness*. Take five levels in a row from one of them and write down for each: **what new thought does this level require?** Not: what is new in it.

## Deliverables

The usual nine, and as the **detailed piece**:

- **Rule sheet**: one page, with all interactions between elements as a matrix
- **15 levels**, each with a sketch, solution, *insight* and the most likely wrong path
- **Insight map**: which insight builds on which? Including where the other 45 levels are to come from

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| Five rules on paper | 1.5 | One of them surprised **you** |
| Exploring the rule | 1.5 | A list of at least 12 consequences you had not planned |
| Levels 1–8 + test 1 | 2 | Two people played it in silence |
| Levels 9–15, reordering | 1.5 | Each level has *one* sentence for its insight |
| Test 2, plan, one-pager | 1.5 | Checklist complete |

## Design questions

1. What is the **smallest** level in which the rule surprises?
2. Which false assumption do you want to encourage, so that dropping it is fun?
3. Where can you **take something away** from a level? (Nearly always somewhere.)
4. How does a player notice that they are on the wrong path, *before* ten moves have gone by?
5. What does someone who is stuck do? Several levels open at once? Hints in stages?
6. Which two elements do **not** yet react to one another, and why not?

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| Solving time, levels 1–5 | 20–60 s | Longer? The introduction is too steep |
| Solving time, levels 10–15 | 3–8 min | Look at *how* they get stuck |
| Levels open at once | 3–5 | One: frustration. Ten: arbitrariness |
| New element | every 8–12 levels | Was the old one exhausted? |
| Moves per solution | under 25 | Longer is often only bookkeeping |

## Lenses

**Problem Solving** · **Elegance** · **Curiosity** · **Transparency** (is it clear what is possible?) · **Fun**, in the sense of surprise: is there an "oh!" in each level?

## AI notes

- **Very good**: have a *solver* written that finds all solutions to a level. It uncovers shortcuts you missed. Check it on three levels you have solved by hand.
- **Good**: gap finding in the interaction matrix.
- **Poor**: having levels generated. You get solvable levels without a thought behind them. Generated ones can serve as quarries: look through a hundred, find one interesting position and build a level around it yourself.

## Risks

- **Difficulty from size.** Large and complicated is not deep. Set a limit of 8 × 8.
- **The only solution is your solution.** Alternative solutions are lovely, as long as they need the insight.
- **Level 1 is level 5.** Whoever designs it always underestimates the start. Build three easier ones *afterwards*.

## Stretch goals

- A level in which the *earlier* solution is the trap.
- A hint system with three stages: where to look, what to think of, the first step.
- A last level that combines all insights and is **smaller** than all those before.

## Done when

Three people have solved the first eight levels without help, at least one of them said "oh!" out loud, and you can name for each of the 15 levels the thought it teaches.

→ [Review & rubric](/modules/12-capstones/review)
