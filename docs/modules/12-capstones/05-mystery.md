# Capstone 5: narrative mystery

> Design a case that the player solves, and not the protagonist. The only key is understanding.

<LabLink time="~15 hours" need="index cards, string or a diagram tool, four people who may each play it only once" :files="['capstone-checklist.md', 'gdd.md', 'pillars-and-slice.md', 'feature-spec.md', 'playtest-plan.md']" />

## The brief

> *Five people, eighteen months, PC and consoles. A mystery of 6–8 hours in one closed place. Progress comes from knowledge and not from items or levels. You design the system of investigation, the whole case in outline, and **one** part of it in full.*

## What makes this hard

Each tester can only discover your case **once**. You need a fresh one every time, so plan carefully. And there is a dilemma: if the game checks conclusions, it can be guessed. If it does not, it leaves people alone. Your main invention is **how a player shows that they have understood**.

## Constraints

- One place, eight people at most.
- No "correct" button after picking the only available option.
- Every necessary conclusion has **three** independent clues (*the rule of three*).
- No fight, no chase as filler.
- Solvable without having read *every* text.

## Study first (2 h)

*Return of the Obra Dinn*, *The Case of the Golden Idol*, *Outer Wilds*, *Her Story*, *Disco Elysium*. One question only: **how does the player tell the game what they are thinking, and how does it prevent guessing?**

## Deliverables

The usual nine, and as the **detailed piece**:

- **The truth**: two pages, chronological. What really happened, minute by minute
- **Clue graph**: clues → conclusions → insights → resolution. Three ways into each conclusion
- **Spec for the investigation system**, including how it handles guessing
- **One complete section** (45–60 min of play) with all texts, places, clues
- **Knowledge table**: who knows, thinks, conceals what?

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| The truth | 2.5 | You can answer any question about that night |
| System on paper | 3 | A tiny case with 6 clues works, and guessing does not pay |
| Test 1 (tiny case) | 1 | Someone says "wait a moment…" |
| Clue graph for the whole | 3 | No conclusion hangs by one thread |
| Section in full | 3.5 | Playable with cards and you as the narrator |
| Test 2, plan, one-pager | 2 | Checklist complete |

## Design questions

1. What does the player know at the end that would have changed **everything** at the start?
2. Which false theory should seem convincing at half-time? What contradicts it, *fairly*?
3. What does someone do who is stuck? Where does the game quietly send them?
4. What does the game acknowledge, and when? (*Obra Dinn* confirms in threes. Why?)
5. Is there something the player can understand but not *prove*?
6. Why do *I* care, and not just the detective?

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| Clues per conclusion | 3 | Which one is found first? Is one never found? |
| Conclusions open at once | 2–4 | One: a corridor. Six: overload |
| Time between insights | 8–12 min | Holes over 20 min |
| Length of a text | under 80 words | Do they read on? |
| Chance of guessing right | below 5% | Calculate it: options to the power of fields |

## Lenses

**Curiosity** · **Story Machine** · **Transparency** · **Judgment** (does the player want to be assessed?) · **Indirect Control**

## AI notes

- **Very good**: a contradiction check. Hand over "the truth", the knowledge table and all the texts: *who mentions something they can not know? Quote both places.*
- **Good**: a *slow reader* who records what they believe after every clue. It finds ambiguities, but it is no evidence of difficulty. It has read thousands of mysteries.
- **Think twice about**: suspects with free conversation. They may give away the solution, or invent clues. If you want it, [rules decide, AI phrases](/modules/11-ai/04-in-game-rules).
- **Poor**: having the case itself invented. You will get the heir.

## Risks

- **Read the designer's mind.** If testers say "I'd never have thought of that", a clue is missing.
- **A brilliant solution, dull people.** Motives carry a case longer than mechanics.
- **Writing without end.** Count the words in your section × number of sections. Who writes that, by when?
- **Out of testers.** Keep a list of who already knows what.

## Stretch goals

- A resolution that confirms the facts and leaves the *judgement* to the player.
- An epilogue that depends on what the player did **not** find out.
- A version for two players with different clues, who are not allowed to show them to each other.

## Done when

Two of three testers solved your section without help from you, at least one had a wrong theory first and rejected it **themselves**, and you can show for each conclusion three clues in the graph.

→ [Review & rubric](/modules/12-capstones/review)
