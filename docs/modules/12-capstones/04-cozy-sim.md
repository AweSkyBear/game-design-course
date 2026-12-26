# Capstone 4: cozy management sim

> Design a world to which people like to return in the evening, with a clean economy underneath and no whip on top.

<LabLink time="~15 hours" need="a spreadsheet, paper, three people who like this genre" :files="['capstone-checklist.md', 'gdd.md', 'balance-sheet.csv', 'pillars-and-slice.md', 'playtest-plan.md']" />

## The brief

> *Six people, two years, PC and Switch-type consoles. The player runs a small place (not a farm). 20–30 hours for the main arc, then open. No combat, no timer that punishes, no real money inside the game.*

## What makes this hard

Take away pressure and **tension** disappears with it, unless you replace it. Cozy does not mean without a challenge. It means that challenges are *accepted voluntarily* and that failure costs little. At the same time a simulation is a machine with dozens of cogs. If one runs too fast, after ten hours nothing is worth anything.

## Constraints

- **Not a farm, café or potion shop**, unless your angle is truly different.
- Playable in units of **20 minutes** with a natural point to stop.
- Nothing is lost when a player stays away for a month. No daily obligations.
- At most **four** resources in the first ten hours.
- At least **five** characters whose lives go on without the player.

## Study first (1.5 h)

*Stardew Valley*, *Spiritfarer*, *A Short Hike*, *Dorfromantik*, *Animal Crossing*. Note two things: **what would I miss if I stopped?** and **which moment annoyed me, although the game means well?**

## Deliverables

The usual nine, and as the **detailed piece**:

- **Economy map**: sources, stores, converters, sinks, with quantities per game day
- **The first week**, day by day: what is new, what do you choose, what do you look forward to tonight?
- **Progression table** for 25 hours, with prices, incomes and *time to the next purchase*
- **Pillars & slice plan**: which 30 minutes prove the game?
- **Two characters** with their arcs: what do they want, what changes, what triggers it?

## Milestones

| | Hours | Done when |
| --- | --- | --- |
| Place & feeling | 2 | Three pictures and a sentence that calm someone down |
| One day on paper | 3 | Two people play three days and want a fourth |
| Economy in a spreadsheet | 4 | 25 hours calculated, no resource above 5× of what is needed |
| First week + characters | 3 | Every day has *one* thing to look forward to |
| Slice, production, test 2, one-pager | 3 | Checklist complete |

## Design questions

1. What replaces pressure? (Curiosity, collecting, order, care, creating something?)
2. What does the player decide **every day** that is not simply "do everything"?
3. Which sink feels *nice*, rather than like tax?
4. What does the place look like after 20 hours, so that you can **see** what you have done?
5. When does automation arrive, and what do people do with the time gained?
6. What happens if someone does nothing at all for a week? (It should be a nice answer.)

## Starting numbers to break

| Value | Start | Test |
| --- | --- | --- |
| A game day | 12–18 min | Does anyone say "just one more"? Is that good or bad? |
| First upgrade | after 15–20 min | |
| Time between purchases | 20 → 60 min over the arc | Holes longer than 90 min? |
| Income growth | ×1.3–1.5 per stage | Test it in the [economy simulator](/modules/05-systems/01-economies) |
| New characters | one every 60–90 min | Can testers remember the names? |

## Lenses

**Economy** · **Pleasure** (which of them do you serve?) · **Needs** · **Character** · **Responsibility** (is anyone staying because they *want* to?)

## AI notes

- **Good**: simulating the economy over 100 days, with a hard-working, a leisurely and an erratic player. Looking for holes in the progression table.
- **Good**: checking consistency across many small texts ("who knows what on day 12?").
- **Careful**: dialogue. In this genre people come for the characters. If everyone is equally friendly and equally eloquent, the village is empty.

## Risks

- **A to-do list with music.** If players work through things, the choices are missing. See question 2.
- **Inflation from hour 10.** Calculate to the end and not only the beginning.
- **Content without end.** Determine the price per character *before* you promise twelve.
- **Too sweet.** One real loss, gently told, gives the rest its weight.

## Stretch goals

- One year with four seasons that change *rules* and not only colours.
- A system for returning after a break: what has happened, what was I doing?
- A co-op version. Which decisions become arguments? ([Co-op & multiplayer](/modules/08-medium-games/03-multiplayer))

## Done when

Two testers have played three days on paper and each did something *different*; your table holds up for 25 hours; and a six-person team would know from your slice plan what to do on Monday.

→ [Review & rubric](/modules/12-capstones/review)
