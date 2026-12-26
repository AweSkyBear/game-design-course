# Mechanics, dynamics & emergence

> After this lesson you can list a game's mechanics by family, and create depth by making a few of
> them interact instead of adding more.

## Why it matters

Depth is what players still discover after ten hours. Complexity is what they must learn in the first
ten minutes. You want a lot of the first for a little of the second. It is the best bargain in game
design, and small teams need it most, because every extra mechanic must be built, taught, balanced and
debugged.

## Families of mechanics

Schell sorts mechanics into seven families. Treat them as a checklist: when a design is stuck, look at
the family you have not touched.

| Family | Ask yourself | Twist it |
| --- | --- | --- |
| **Space** | Is it a grid, a line, a network, an open field? How many dimensions matter? | What if the board shrinks? |
| **Time** | Turns, real time, a clock, a race? | What if time moves only when you do? (*Superhot*) |
| **Objects & states** | What things exist, what can change about them, who can see it? | What if the enemy's intention is visible? (*Slay the Spire*) |
| **Actions** | Which verbs does the player have? | What if you remove "jump" from a platformer? |
| **Rules & goals** | What is allowed, what wins? | What if you win by losing slowly? |
| **Skill** | Is it testing hands, head, or people? | What if a reflex game became turn-based? |
| **Chance** | What is random, when, and can players respond? | What if you see the dice before you choose? |

::: tip 🎮 In the wild
*Into the Breach* takes a tactics game and changes one state from hidden to visible: you see exactly
what every enemy will do next turn. Combat stops being about guessing and becomes a puzzle about
redirecting harm. One changed rule, a new kind of game.
:::

## Verbs and what they touch

Emergence comes from **verbs that work on many things**. Count the interesting pairs:

- Ten verbs that each work on one object: **10** situations to learn, and no surprises.
- Four verbs that each work on six objects: **24** situations, from a simpler game.

"Push" is a weak verb if it only works on crates. If it works on crates, enemies, lamps, bombs and
your friend, it is a game.

### The interaction table

Make a grid with every element along both sides, and fill in what happens when each pair meets.

| | Fire | Water | Oil | Enemy |
| --- | --- | --- | --- | --- |
| **Fire** | – | goes out, steam blocks view | spreads fast | panics, runs |
| **Water** | | – | oil floats, moves | slows down |
| **Oil** | | | – | slips |
| **Enemy** | | | | they collide |

Empty cells are free design space. Fill the interesting ones before you invent a new element.

## Depth versus complexity

- **Complexity** is the number of rules you must hold in your head.
- **Depth** is the number of meaningfully different situations those rules produce.

Go has a handful of rules and centuries of depth. Many crafting systems have hundreds of recipes and
one sensible answer. Before adding a rule, ask what it buys: *how many new decisions does this create,
and how many words does it take to explain?*

::: info 🔍 Through a lens: Elegance
Schell counts the purposes each element serves. An element with four jobs is elegant. An element with
one is suspicious. In *Pac-Man*, dots are a goal, a score and a trail that shows where you have been,
and eating them slows you slightly, which matters when a ghost is behind you. Go through your design
and look for single-job elements. Merge them or remove them.
:::

## Emergence cuts both ways

You will also get behaviour you did not want: players who stand on a safe rock for ten minutes and
throw stones, because it works. When you find a **degenerate strategy** like this:

1. **Ask if it is fun.** Rocket-jumping began as a side effect of explosion physics, and became a
   skill people loved.
2. **If it is dull but effective, remove the reason**, not the action. Make stones scarce, or let
   enemies climb.
3. **Avoid a special rule** that forbids it. Exceptions add complexity and feel arbitrary.

Given the chance, many players will optimise the fun out of a game. It is your job to make the best
way to play also the most enjoyable way.

::: info 🤖 AI note
Give an assistant your interaction table with blank cells and ask for three options for each, with the
constraint "no new elements, one sentence each". Expect about one good idea in ten. Then ask: "Which
of these creates a strategy that beats everything else?" It is good at finding obvious exploits, and
poor at judging whether they are fun.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Two plain rules, one unplanned strategy"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'o', label: 'Oil', icon: '🛢️' },
    { id: 'e', label: 'Enemies', icon: '👹' },
  ]"
  :steps="[
    { from: 'd', to: 'o', label: 'rule 1: oil makes things slip', say: 'Rule one. Anything that steps in oil slides until it hits something. It was meant as a hazard for the player.' },
    { from: 'd', to: 'e', label: 'rule 2: collisions hurt both', say: 'Rule two. When two things collide, both take damage. It was meant to punish careless running.' },
    { label: 'Two rules, both easy to explain', say: 'Neither rule mentions strategy. Each takes one sentence to teach.' },
    { from: 'p', to: 'o', label: 'spills oil in a doorway', say: 'A player does something the designer never planned. They pour oil in a doorway and stand behind it.' },
    { from: 'e', to: 'o', label: 'charge in, slide', kind: 'event', say: 'The enemies charge, step in the oil and start to slide.' },
    { from: 'e', to: 'e', label: 'crash into each other', kind: 'error', say: 'They collide, and rule two hurts both. The rules have combined into a trap.' },
    { from: 'p', to: 'p', label: 'feels clever', kind: 'self', say: 'The player invented this, so it feels like their own idea. That is the reward of emergence.' },
    { from: 'p', to: 'd', label: 'does this in every room', kind: 'error', say: 'Then comes the other side of emergence. It works so well that they do it in every room, and it gets dull.' },
    { from: 'd', to: 'e', label: 'some enemies fly', say: 'The designer does not ban oil. They add a situation where it fails, so the player has to choose again.' },
    { from: 'd', to: 'o', label: 'fire lights oil: risk to you', say: 'And they let fire touch oil. The trap is now stronger, and dangerous for the person who set it. Depth, with no new verb.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="jVL4st0blGU" title="Depth vs Complexity - Why More Features Don't Make a Better Game - Extra Credits" author="Extra Credits" />

## Try it

Draw a 5×5 interaction table for noughts and crosses with three additions of your choice (a bomb, a
wall, wind…). Fill every cell in one sentence. Then cross out any addition that has fewer than two
interesting cells.

## Common pitfalls

::: warning Adding a mechanic to fix a mechanic
If combat is dull, a stealth system gives you two half-built things. Try first to change a number, a
state or an interaction in what you already have.
:::

::: warning Systems in separate boxes
Fishing, crafting and combat that never affect each other are three small games sharing a menu.
Connect them, or cut down to the best one.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which design is likely to have more depth for less learning?', options: ['Twelve verbs, each for one kind of object', 'Four verbs that all affect six kinds of object', 'One verb and forty kinds of object that all react the same way'], answer: 1, explain: 'Interactions multiply. Four by six gives 24 situations from ten things to learn. In the third option every object reacts the same way, so nothing new happens.' },
  { q: 'Players use a dull but unbeatable tactic all the time. What is the best first response?', options: ['Forbid it with a special rule', 'Remove the reason it always works', 'Accept it, players chose it'], answer: 1, explain: 'Change the situation or the payoff so that other options compete. Special bans add complexity and feel unfair.' },
  { q: 'What is the difference between complexity and depth?', options: ['Complexity is what you must learn, depth is the variety of situations it produces', 'They are the same', 'Depth is for strategy games only'], answer: 0, explain: 'Good design buys a lot of depth with little complexity.' },
]" />

## Key takeaways

- Seven families: **space, time, objects & states, actions, rules & goals, skill, chance**. When
  stuck, change the one you have ignored.
- Depth comes from **interactions**. Draw the table and fill the empty cells before adding elements.
- Prefer elements that do several jobs.
- Emergence produces both delight and exploits. Fix exploits by changing the **reason**, not by banning.
