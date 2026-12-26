# Level design & pacing

> After this lesson you can take a level from a one-sentence purpose to a grey box, and check its rhythm before
> anyone draws a texture.

## Why it matters

A mechanic is a promise, and levels keep it. They decide when players learn, when they are tested, when they rest
and what they remember. Beginners start by drawing a floor plan. Experienced designers start with a sentence.

## Start with purpose

> **After this level the player** has learned / felt / decided ______.

If you cannot complete the sentence, the level is filler. Examples:

- "…has learned that light attracts moths, and that moths can carry things."
- "…has felt for the first time that the forest is not hostile."
- "…has decided which of the two brothers they believe."

One main purpose per level. Everything in it helps or gets out of the way.

## Beats before walls

Write the level as a list of **beats**, short units with one activity each. Then alternate:

| Beat | Activity | Intensity |
| --- | --- | --- |
| 1 | Overlook: see the goal in the distance | 3 |
| 2 | Safe use of the new element | 4 |
| 3 | Same with danger | 6 |
| 4 | Quiet corridor, small story detail | 2 |
| 5 | Twist: the element combined with an old one | 7 |
| 6 | Choice: short and risky, or long and safe | 5 |
| 7 | Everything together, against pressure | 9 |
| 8 | Reward and a view back over the route | 3 |

Two neighbours with the same activity *and* the same intensity can be merged. Check the curve in the
[interest curve sketchpad](/modules/02-lenses/03-balance-interest-control).

## Tools for space

- **Landmarks.** Something tall or bright that is visible from many places. People navigate by it without a map.
- **Preview.** Show the goal before the way to it. "How do I get *there*?" is the best quest marker.
- **Gates.** A locked door, a gap, a guard. A gate asks for a key, a skill or knowledge. *Show the gate before the
  key*, so that finding the key feels like an answer.
- **Loops, not dead ends.** Let the path come back to a known place through a new door. It makes a small space feel
  large, and saves you the walk back.
- **Safe and unsafe ground.** Players need to see where they can breathe and plan.
- **Risk beside the road.** Optional rewards on a dangerous side path let players choose their own difficulty.

::: tip 🎮 In the wild
*Dark Souls* is famous for its shortcuts. After an hour of tension you open a door and stand at the fire where you
began. The space suddenly folds together in your head. For a small team it is also a bargain: one hub used three times
costs less than three areas.
:::

## Puzzle levels

A puzzle is a level whose enemy is an **assumption**. A useful structure:

1. **The goal is clear** from the first look.
2. The player makes a **reasonable assumption** and tries the obvious solution.
3. It **fails visibly**, in a way that shows why.
4. The failure points to the **insight**: "Oh, I can use the *other* side."
5. After the insight, carrying it out is **short**.

Build puzzles **backwards**: start with the insight, then create the wrong assumption that hides it. If the solution takes
two seconds to understand and two minutes to carry out, cut the carrying out.

## Grey box first

Build the level from plain blocks, without art, and playtest it. As long as it is grey, changes are free. Fix in this order:

1. **Do they find the way?**
2. **Is the rhythm right?** Where do they stop, where do they run?
3. **Is it too long?** (Nearly always. Cut the weakest beat.)
4. Only then: beauty.

::: info 🔍 Through a lens: Interest Curve
Schell's curve applies at every scale. The whole game has one, each level has one, and each fight has one. When a level
feels long, do not shorten all of it. Find the **flat** section and take that out.
:::

::: info 🤖 AI note
Assistants can turn a beat list into a rough tile map, or produce twenty variants of a small puzzle room in a text format.
Use them for *quantity to choose from*. For puzzles, have code check whether every one is solvable (a solver is an ordinary
search algorithm, no AI needed) and how many steps it takes. Whether the solution causes an "aha!" only a person can tell
you.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A level grows from one sentence"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'l', label: 'Level', icon: '🗺️' },
    { id: 'p', label: 'Tester', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'l', label: 'purpose: moths follow light', say: 'The purpose comes first. After this level, the player knows that moths follow light and can carry things.' },
    { from: 'd', to: 'l', label: 'beat 1: a key hangs too high', say: 'Beat one shows the gate and the goal. A key hangs high above a locked door, out of reach.' },
    { from: 'd', to: 'l', label: 'beat 2: lantern + one moth', say: 'Beat two is safe. A lantern on the ground, and one moth that follows it. Nothing can go wrong.' },
    { from: 'p', to: 'l', label: 'plays with the moth', kind: 'event', say: 'The tester swings the lantern and the moth follows. Without knowing it, they have learned rule one.' },
    { from: 'd', to: 'l', label: 'beat 3: moth lifts a leaf', say: 'Beat three. A moth flies through leaves, and one sticks to it. Moths can carry things. Nobody says so.' },
    { from: 'p', to: 'l', label: 'jumps at the key', kind: 'error', say: 'Now back to the key. The obvious assumption is that you have to jump. The tester tries it for a while, in vain.' },
    { from: 'p', to: 'p', label: 'wait... the moth!', kind: 'self', say: 'Then it clicks. That short silence before the laugh is what you are designing.' },
    { from: 'p', to: 'l', label: 'leads the moth to the key', kind: 'res', say: 'They lead the moth to the key, and it brings the key down. The insight took a minute, and carrying it out five seconds.' },
    { from: 'p', to: 'd', label: 'the corridor after it was long', kind: 'error', say: 'Afterwards they say that the corridor behind the door was too long. It is the flat section.' },
    { from: 'd', to: 'l', label: 'cut corridor, open a loop', say: 'It is only grey boxes, so the corridor goes in ten minutes. The door now leads back to the start through a new exit. The level is finished before anyone has drawn a moth.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="4RlpMhBKNr0" title="Level Design Workshop: Designing Celeste" author="GDC Festival of Gaming" />

<VideoEmbed id="zsjC6fa_YBg" title="What Makes a Good Puzzle?" author="Game Maker's Toolkit" />

## Try it

Write the purpose of a level in one sentence, then eight beats on eight sticky notes. Remove two. Is it better? Put one back only
if you miss it.

## Common pitfalls

::: warning Decorating too early
A beautiful room is hard to throw away. That is exactly why you should not have one yet.
:::

::: warning The designer's shortcut
You know where the door is, so you do not see that nobody else can. Watch where people **look** and not only where they go.
:::

## Quiz

<Quiz :questions="[
  { q: 'What should you write first for a new level?', options: ['A floor plan', 'What the player will have learned, felt or decided afterwards', 'The enemy list'], answer: 1, explain: 'The purpose tells you which beats belong in it and which do not.' },
  { q: 'Why show the locked door before the key?', options: ['The key then answers a question the player already has', 'It is easier to build', 'To frustrate the player'], answer: 0, explain: 'A key without a door is clutter. A key for a door you remember is a discovery.' },
  { q: 'What makes a good puzzle?', options: ['Many steps to carry out', 'A hidden button', 'A reasonable assumption that turns out to be wrong and leads to an insight'], answer: 2, explain: 'The insight is the reward. Long execution after it only delays the player.' },
]" />

## Key takeaways

- Begin with a **purpose sentence**, then beats, then space.
- Use landmarks, previews, gates and **loops**.
- Puzzles hide an **insight** behind a reasonable assumption. Design them backwards.
- Test in **grey**. Fix navigation, rhythm, length, then looks.
- If in doubt, shorten: remove the flat part.
