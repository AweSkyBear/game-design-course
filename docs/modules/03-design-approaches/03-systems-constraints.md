# Systems-first & constraint-first

> After this lesson you can grow a game out of connected parts, or out of a limit you choose on purpose.

## Why it matters

Both approaches let something other than inspiration do the inventing. Systems generate situations you
did not write. Constraints delete the options you would have wasted a month on. For small teams, a good
system means less content to make, and a good constraint means less game to make.

## Systems-first

You start with **things that affect each other**: resources, creatures, people, weather. The appeal is
watching what happens.

### The recipe

1. **Choose 3–5 parts**, not fifteen. For example *villagers, food, mood, rumours*.
2. **Draw arrows** for what affects what, and mark each **+** (more leads to more) or **−** (more leads
   to less).
3. **Find the loops.**
   - A **reinforcing loop** (all plus, or an even number of minuses) runs away: more villagers → more
     food → more villagers.
   - A **balancing loop** (an odd number of minuses) settles: more villagers → less food each → worse mood
     → fewer villagers.
4. **Run it by hand** for ten turns with tokens. Does anything surprising happen?
5. **Choose where the player's hand goes in.** What can they push? What can they only watch?

```
        +            +
 villagers ───► food ───► mood
     ▲                      │
     └──────────────────────┘
                +
   (reinforcing: grows or collapses)
```

Interesting systems have **at least one of each kind of loop**, fighting each other. Only reinforcing
loops: the first five minutes decide everything. Only balancing loops: nothing ever happens.

### Readable beats realistic

A simulation that nobody understands looks random. Players enjoy a system when they can **explain** what
went wrong: "The harvest failed, so Ida got angry, so she told everyone about the affair." If your event
log reads like that, you have a story machine. If it reads "Morale −3", you have a spreadsheet.

::: tip 🎮 In the wild
*RimWorld* is often described by its developer as a story generator more than a strategy game. Colonists
have needs, moods and relationships that collide. Players retell disasters as stories, and the stories
bring in other players. *Mini Metro* shows the small version: shapes, lines, and one pressure that never
stops rising.
:::

## Constraint-first

You start with a limit and design your way out of it. Useful families:

| Constraint | Example | What it tends to produce |
| --- | --- | --- |
| **Input** | One button, one hand, no buttons | Timing and clarity |
| **Time** | Must end in 60 seconds | Tight loops, instant restarts |
| **Space** | One screen | Density, layered use of the same place |
| **Content** | One enemy type, ten sprites | Depth through combination |
| **Rules** | No text, no numbers, no violence | New ways to communicate |
| **Production** | Two weeks, no artist | Finished games |

Constraints work because creativity needs something to push against. "Make a game" is paralysing. "Make a
game with one button where you are the weather" gets ideas in a minute.

### Good constraints and bad ones

- **Good**: it removes a whole category of work or decisions, and players could notice it.
- **Bad**: it is only inconvenient for you ("write it in a language I do not know"), or it is so loose
  that nothing changes ("low-poly").

Pick **two**, from different families. One is often too little pressure, and four usually leave no game at
all.

### Game jams are constraint-first with a deadline

A jam gives you a theme, a time limit and an audience. The point is not the game. It is a complete trip
through design in a weekend, at a price you can afford to lose. Do several before you start a one-year
project. See [the 48-hour lab](/modules/07-small-games/lab).

::: info 🔍 Through a lens: Emergence
Schell offers practical ways to get more emergence: add verbs, let verbs act on more objects, allow more
than one way to reach a goal, have many subjects, and add side effects that change the constraints. Apply
that list to a system that feels dead and see which one costs least.
:::

## How these approaches fail

- **The aquarium.** The system is fascinating to its author, and the player has nothing to do. → Give them
  a goal the system resists.
- **The spreadsheet.** Everything is a number. → Give agents names, faces, and one visible habit each.
- **Endless parts.** "It will be fun once there is weather." → If five parts are dull, eight will be dull
  and slow.
- **The gimmick.** The constraint is the only interesting thing, and it wears off in five minutes. → Do the
  [twenty-situations test](/modules/03-design-approaches/01-mechanics-first).

::: info 🤖 AI note
Systems-first is a good match for an assistant that can run code. Describe the parts and arrows and ask for
a small script that simulates 1,000 runs and reports how they end. "What share of villages die before turn
20? What usually kills them?" You will find runaway loops before writing a line of the game. Read the
script, or at least run it with silly values, before you trust its numbers.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Two loops fight, and a story comes out"
  :actors="[
    { id: 'v', label: 'Villagers', icon: '🧑‍🌾' },
    { id: 'f', label: 'Food', icon: '🍞' },
    { id: 'm', label: 'Mood', icon: '🙂' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'v', to: 'f', label: '+ more hands, more food', say: 'Start with one loop. More villagers grow more food.' },
    { from: 'f', to: 'v', label: '+ more food, more villagers', kind: 'event', say: 'More food attracts more villagers. This loop reinforces itself. Left alone, it grows for ever.' },
    { from: 'v', to: 'm', label: '- crowding lowers mood', kind: 'error', say: 'So add a balancing loop. Crowding makes people irritable.' },
    { from: 'm', to: 'f', label: 'unhappy people work less', kind: 'error', say: 'Irritable people work less, and food production falls. Now two loops are fighting.' },
    { label: 'Turn 7: food peaks, mood sinks', say: 'Run it by hand with tokens. On turn seven, food looks excellent and mood is sinking. A crisis is on its way, and only an attentive player sees it.' },
    { from: 'p', to: 'v', label: 'hold a feast? costs food', say: 'Now decide where the player can reach in. They may spend food on a feast to raise the mood.' },
    { from: 'p', to: 'p', label: 'winter is close. risk it?', kind: 'self', say: 'That is a real decision. Food saved for winter, or a happier village now.' },
    { from: 'v', to: 'p', label: 'Ida leaves, takes her cousin', kind: 'event', say: 'The player waits too long. Ida leaves and takes her cousin with her. She has a name, so it is a story and not a number.' },
    { from: 'p', to: 'f', label: 'fewer hands: hungry spring', kind: 'res', say: 'The village enters spring with fewer hands. The player can explain exactly how it happened. That is a readable system.' },
  ]"
/>

## Try it

**Systems**: draw three parts of your street or workplace with arrows and signs. Find one reinforcing and
one balancing loop.
**Constraints**: roll a die twice on the table above, invent a limit for each result, and write three game
ideas in ten minutes. Keep the one that made you smile.

## Common pitfalls

::: warning Hiding the simulation
If a deep model changes nothing the player can see, they will assume it is random. Show causes, not only
results.
:::

::: warning Dropping the constraint halfway
"One button… and a pause menu, and a second button for the map." Break it only if you can say what the
game gains, and if the original limit has already done its work.
:::

## Quiz

<Quiz :questions="[
  { q: 'A system has only reinforcing loops. What will playtests show?', options: ['It settles into a stable state', 'Early luck or skill decides everything, then it runs away', 'Nothing ever changes'], answer: 1, explain: 'With no balancing loop, small early differences grow until the outcome is fixed.' },
  { q: 'What makes a simulation enjoyable to players?', options: ['High realism', 'A large number of variables', 'They can understand and explain why things happened'], answer: 2, explain: 'Readable cause and effect lets players plan, and lets them tell the story afterwards.' },
  { q: 'Which is the most useful constraint?', options: ['Everything happens on one screen', 'The art should look nice', 'Use an engine nobody on the team knows'], answer: 0, explain: 'It removes a large category of work, and it shapes the design in a way that players notice.' },
]" />

## Key takeaways

- **Systems-first**: 3–5 parts, signed arrows, and at least one **reinforcing** and one **balancing** loop.
- Run it by hand first, then decide where the player reaches in.
- **Readable** beats realistic. Give the parts names.
- **Constraint-first**: choose two limits from different families.
- Jams are cheap, complete practice. Do several.
