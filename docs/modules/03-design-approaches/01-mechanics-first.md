# Mechanics-first & toy-first

> After this lesson you can start from an action that feels good, find out what it wants to become, and
> avoid the "clever but cold" trap.

## Why it matters

For small teams this is often the safest way to begin. If the basic action is enjoyable in grey boxes on
day three, you have something no later mistake can fully take away. It is also the cheapest approach to
test: you need a prototype, not a world.

## Mechanics-first

You start with a rule or an action and ask: **what is the most interesting thing this can do?**

### The recipe

1. **State it in one sentence.** "Time moves only when you move." "You can swap places with any object."
2. **Build only that.** One room, boxes, no menu.
3. **Hunt for interactions.** Try it against walls, enemies, water, another copy of itself. Use the
   [interaction table](/modules/01-foundations/03-mechanics-dynamics).
4. **List what is surprising.** The surprises are your content. Each one can become a level or a level's
   twist.
5. **Ask what it feels like.** Now, late and on purpose, choose a theme that explains the feeling.

### When is a mechanic rich enough?

Try to write down **twenty different situations** that use it. If you run dry at six, you have an
excellent jam game or one good level inside something else. If you are still going at thirty, you may
have a full game.

::: tip 🎮 In the wild
*Baba Is You* starts from one idea: the rules of the level are blocks you can push. "Wall is stop" is a
sentence on the floor. Break the sentence and you can walk through walls. The concept fits in a line,
and it carries hundreds of puzzles, because every new noun or verb multiplies with all the others.
:::

## Toy-first

A **toy** has no goal. It is just nice to play with. A ball is a toy, football is a game. In toy-first
design you build the ball first.

Ask: *if I hand this to someone and say nothing, do they keep playing with it?* If so, you can add goals
later, and they will feel like excuses to do something already enjoyable.

Toy-first is strongest when the pleasure is **physical**: movement, throwing, building, squashing,
stacking. Here grey-box digital prototypes beat paper.

### Turning a toy into a game

Watch what people do with it **without instructions**. They set their own goals: "I bet I can get it on
the roof." Write those down and make them official. You are not inventing goals, you are noticing them.

::: info 🔍 Through a lens: Toy
Schell suggests asking whether your game would be fun without any goal, and if not, how to change that.
Try it on your current prototype. Turn off score, enemies and win conditions and hand it over. If people
put it down in thirty seconds, the goals are carrying more weight than they should.
:::

## Following the fun

In both approaches the plan is allowed to lose. If testers ignore your carefully planned puzzle and spend
ten minutes launching themselves off the ramp, **the ramp may be the game**. Many well-known mechanics
began as accidents or side features.

To follow the fun without drifting forever:

- Say out loud what you are giving up: "We are no longer making a puzzle game."
- Rewrite the experience statement.
- Allow it **twice**. A third change of direction is often a way to avoid finishing.

## How this approach fails

**Clever but cold.** The mechanic is admirable and nobody cares. It happens when step 5 never came. A
remedy is to interview testers for metaphors ("it's like herding cats", "I felt like a thief"), and take
the theme from there.

**Every level is a lecture.** The designer shows off each interaction in turn. Players feel they are
sitting an exam. Let some levels simply be enjoyable uses of what they already know.

**Refined for experts.** After six months you are extremely good at your own mechanic, and it is now far
too hard. Keep finding people who have never seen it.

::: info 🤖 AI note
This is the approach where AI coding tools help most. One sentence of mechanic plus "single HTML file,
grey boxes, sliders for every number" can give you something playable in minutes. Always ask for the
**sliders**: feel is found by turning knobs, not by prompting. Then use the assistant for the
twenty-situations list, after you have written your own first ten.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Following the fun: a bug becomes the game"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'b', label: 'Prototype', icon: '🧪' },
    { id: 'p', label: 'Testers', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 'b', label: 'plan: courier delivers parcels', say: 'The plan is a delivery game. Carry a parcel across the rooftops before time runs out.' },
    { from: 'b', to: 'b', label: 'bug: parcel is bouncy', kind: 'self', say: 'There is a bug. The parcel has far too much bounce. Nobody has fixed it yet.' },
    { from: 'p', to: 'b', label: 'ignore timer, throw the parcel', kind: 'event', say: 'Testers ignore the timer. They throw the parcel at a wall, chase it, and laugh.' },
    { from: 'd', to: 'd', label: 'fix it, or follow it?', kind: 'self', say: 'The designer has a choice. Fix the bug, or admit that it is the most interesting thing in the game.' },
    { from: 'd', to: 'b', label: 'remove timer and enemies', say: 'They test it as a toy. Everything goes except the player, the parcel and the roofs.' },
    { from: 'p', to: 'b', label: 'still playing after 10 minutes', kind: 'res', say: 'Ten minutes later people are still playing, with no goal at all. That is a toy worth building on.' },
    { from: 'p', to: 'p', label: 'bet you can not hit the chimney', kind: 'self', say: 'Better still, they invent goals. They bet each other that they cannot land it in the chimney.' },
    { from: 'd', to: 'b', label: 'make their goals official', say: 'The designer writes these down and makes them the levels. Chimneys, bank shots, moving targets.' },
    { from: 'd', to: 'b', label: '20 situations? yes: wind, glass, dogs', say: 'Is it rich enough? The list reaches twenty without strain. Wind, glass, a dog that steals the parcel.' },
    { from: 'p', to: 'd', label: 'it is like being a naughty postman', kind: 'res', say: 'Finally a theme arrives, from a tester. A naughty postman. The mechanic is no longer cold.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="o5K0uqhxgsE" title="This Problem Changes Your Perspective On Game Dev" author="Jonas Tyroller" />

## Try it

Take any object on your desk. Find a **toy** in it: something enjoyable to do with it in the next minute.
Now write one goal, then one obstacle. Then list ten situations. Where did you start to repeat yourself?

## Common pitfalls

::: warning Polishing before proving
Particles and screenshake make almost anything feel good for five minutes. Test the grey version first.
Add [juice](/modules/06-content-feel/03-game-feel) to something that already works.
:::

::: warning Two new mechanics at once
You will not know which one people like. Put them in separate prototypes.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does the twenty-situations exercise tell you?', options: ['How long the game will take to build', 'Whether a mechanic has enough variety for a full game', 'Whether players will like the theme'], answer: 1, explain: 'If you run out quickly, the mechanic may suit a jam game or a single level and not a long one.' },
  { q: 'What defines a toy, in this sense?', options: ['It is for children', 'It is pleasant to play with even without a goal', 'It has simple graphics'], answer: 1, explain: 'Goals added to a good toy feel like invitations. Goals added to a dull one feel like chores.' },
  { q: 'What is the typical failure of mechanics-first design?', options: ['Clever but cold: nobody cares why', 'Too much story', 'It cannot be prototyped'], answer: 0, explain: 'The cure is to ask testers for metaphors and pick a theme that fits the feeling they already have.' },
]" />

## Key takeaways

- Start with one sentence of mechanic or one satisfying toy, in **grey boxes**.
- Hunt interactions. **Twenty situations** suggest a full game, six suggest a jam game.
- Watch what people do without instructions and **make their goals official**.
- Follow the fun at most twice, and rewrite the statement each time.
- Add meaning on purpose, or the result is clever but cold.
