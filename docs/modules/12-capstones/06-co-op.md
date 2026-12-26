# Capstone 6: co-op chaos

> Design a game for two to four people who shout, laugh and need each other, without anyone being left on the sofa as an audience.

<LabLink time="~15 hours" need="a table, everyday objects, a timer, at least two groups of three" :files="['capstone-checklist.md', 'gdd.md', 'pillars-and-slice.md', 'level-sheet.md', 'playtest-plan.md']" />

## The brief

> *Seven people, twenty months, PC and consoles. For 2–4 players on one screen or online. Rounds of 5–8 minutes, a campaign of about 8 hours. Friends with very different experience should be able to play together.*

## What makes this hard

Your most important mechanic is called **people**, and you cannot patch them. Chaos is only funny when everyone can see *what* went wrong. And one good player quickly turns the others into their assistants (*quarterbacking*).

## Constraints

- No role can win alone, no role can be **unnecessary**.
- Understandable for someone who does not normally play, within two minutes.
- Nobody gets eliminated and has to watch.
- Works with 2, 3 and 4 people, by means of *rules* and not only more health.
- Works online **without voice chat**. How do people communicate then?

## Study first (1.5 h, with others!)

*Overcooked*, *Lovers in a Dangerous Spacetime*, *Keep Talking and Nobody Explodes*, *Deep Rock Galactic*, *Unrailed!*. Record a round, sound only. **Transcribe two minutes**: who says what? The sentences people shout are the real mechanic.

## Deliverables

The usual nine, and as the **detailed piece**:

- **Dependency matrix**: who needs what from whom, how often, how urgently?
- **Two levels** in full: plan from above, routes, bottlenecks, timeline of events
- **Spec for communication**: markers, gestures, what the picture says without words
- **Scaling** for 2 / 3 / 4 players: what exactly changes?
- **Sentence list**: ten sentences you want to hear, and which rule produces each of them

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| Three party games on the table | 2.5 | One group asks for revenge |
| Core + matrix | 3 | Every row and every column has at least one entry |
| Test 1, group A | 1.5 | Recorded; sentences counted |
| Two levels | 3 | You can play them on a floor with adhesive tape |
| Test 2, group B, with 2 *and* 4 | 2 | No one was without a task for longer than 15 s |
| Slice, network risks, plan, one-pager | 3 | Checklist complete |

**A tip for testing**: this capstone is made for the living room. Boxes are ingredients, tape is a wall, and you are the clock.

## Design questions

1. Which information does only **one** person have?
2. What can people do for each other that is *not necessary* but kind?
3. What happens in the ten seconds after a mistake? Can it be saved, together?
4. How does the game make sure the best player cannot do everything?
5. What does the weakest player do that everyone is grateful for?
6. What do people tell each other the next day?

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| Round | 5–8 min | |
| Tasks at once | players + 1 | + 2 for chaos, + 0 for calm |
| Time without a task | under 15 s | Watch the quietest person |
| Handovers per minute and person | 2–4 | Under 1, everyone is playing alone |
| Success rate, first try | 50–70% | Failure should make people laugh |

## Lenses

**Community** · **Action** · **Balance / Fairness** (between people of different skill) · **Feedback** · **Fun**: where does the laughter come from?

## AI notes

- **Good**: transcribing recordings of your tests (with consent!) and sorting by type: *request, warning, blame, laughter, silence*.
- **Good**: simulating bottlenecks. How long are the waits with 2, 3, 4 simple bots?
- **Good**: gap finding for network cases: *what if someone drops out while two are carrying the same object?*
- **Useless**: assessing whether it is funny.

## Risks

- **Online as an afterthought.** Networking belongs in preproduction. If you want to know what lies ahead technically, there is a separate course on that subject: *Netcode Patterns for Multiplayer Games*.
- **Blame.** If the picture shows *who* was at fault, friends argue. Show *what* happened.
- **Two players as the poor relation.** Many will be playing as a pair. Test it first and not last.
- **Tuned to your own group.** You know each other. Test strangers.

## Stretch goals

- One level in which *silence* is necessary.
- A role for someone who joins in with only a phone.
- An assist mode for **individual** players in the same round, without the others having to notice.

## Done when

Two groups have played it; each person in both groups was needed at some time; you heard at least five of your ten sentences word for word or nearly so; and it works for two.

→ [Review & rubric](/modules/12-capstones/review)
