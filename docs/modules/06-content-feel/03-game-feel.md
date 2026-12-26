# Game feel & juice

> After this lesson you can describe what should happen in the split second after an input, and tell feel from
> decoration.

## Why it matters

Two platformers with the same jump height can feel like dancing or like moving a fridge. The difference is made of dozens of small
choices that no player will ever name. They just say "it feels good", and keep playing.

## Two layers

**Control** comes first: does the character do what I mean, when I mean it? **Juice** comes second: how does the world react?

If control is bad, juice is make-up. Always fix the first layer first.

## Layer 1: control

Things to define, with starting values to test (at 60 frames per second, one frame is about 17 ms):

| Element | Question | Starting point |
| --- | --- | --- |
| **Response time** | When do I see something after pressing? | Within 100 ms, better under 50 |
| **Acceleration** | How long until full speed? | 3–6 frames is crisp, 15+ is heavy |
| **Jump arc** | How high, how long, how hard is the fall? | Fall faster than you rise |
| **Variable height** | Short press, short jump? | Usually yes |
| **Cancelling** | Can I break off an action? | Allow it wherever it is not meant to cost something |

### Forgiveness

Good games interpret what the player **meant**:

- **Coyote time**: you may still jump for a few frames after leaving the edge.
- **Input buffer**: if you press jump just before landing, it still counts.
- **Generous hitboxes**: yours slightly smaller than the drawing, the enemies' slightly larger, coins much larger.
- **Corner correction**: if your head just touches a corner, you slide around it.

Nobody notices these aids. Without them people say "the controls are bad".

## Layer 2: juice

**Juice** means a lot of response for a little input. One hit can trigger:

- **Hitstop**: everything freezes for 2–6 frames. The cheapest way to create weight.
- **Squash and stretch**, a white flash on the thing that was hit
- **Particles** in the direction of the force
- **Sound**: with bass for weight, slightly different each time
- **Camera**: a tiny kick in the direction of the hit
- **Consequence**: the thing falls, slides, leaves a mark

Three phases, as in animation: **anticipation** (winding up), **impact**, **follow-through**. For the player's own actions keep
the anticipation short, because it feels like delay. For enemies make it long, because it is a warning.

## Sound is half of it

Sound is the most underestimated and best-value part of feel. Try it: play an action game without sound for a minute. For small teams
this means getting **placeholder sounds** in during the first week. A mouth sound recorded on a phone will do.

## Restraint

If everything explodes, nothing is important. Give responses **levels**:

| Event | Response |
| --- | --- |
| Collect a coin | A quiet, bright sound, a small hop |
| Normal hit | Flash, sound, 2 frames of stop |
| Heavy hit | Plus camera kick, particles, 5 frames of stop |
| Boss defeated | Everything, and then **silence** |

Match the response to your **experience statement** too. A quiet game about letters needs feel as well: the rustle of paper, a pen
with resistance, a soft click as the envelope closes. Juice does not have to be loud.

::: tip 🎮 In the wild
In *Unpacking* there is no combat, no score, no time limit, and still each object feels right in your hand. According to its makers,
the game contains thousands of recorded sounds, so that a mug sounds different on wood, on tile and on cloth. Feel is also
tenderness.
:::

::: warning Think of everyone
Screen shake, flashing and strong camera motion make some people ill, and flashing can trigger seizures. Give each its own switch. See
[accessibility](/modules/04-players/04-accessibility-ethics).
:::

::: info 🔍 Through a lens: Juiciness
Schell uses "juicy" for interfaces that respond to small actions with generous, continuous feedback, and compares it with a ripe peach.
He asks whether your interface rewards players in several ways at once, and whether they feel powerful. Try the question on a
**menu**, not on combat. Menus are usually the driest place in the game.
:::

::: info 🤖 AI note
Feel cannot be prompted, but the **workbench** for it can: "Build a small test room with a jumping character, and sliders for gravity up,
gravity down, coyote time, buffer, acceleration. Show the current values as text I can copy." Then turn the knobs for an hour yourself. No
model has thumbs.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One hammer blow in 300 milliseconds"
  :actors="[
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'h', label: 'Hero', icon: '🔨' },
    { id: 'w', label: 'World', icon: '🧱' },
    { id: 's', label: 'Sound', icon: '🔊' },
  ]"
  :steps="[
    { from: 'p', to: 'h', label: '0 ms: button', say: 'The button goes down. From here on every millisecond counts.' },
    { from: 'h', to: 'h', label: '16 ms: pose changes at once', kind: 'self', say: 'One frame later the hero is already in a new pose. The hammer has not moved much, but the player sees that they were heard.' },
    { from: 'h', to: 's', label: '30 ms: swoosh', kind: 'event', say: 'A short swoosh. The sound arrives before the hit and builds a little expectation.' },
    { from: 'h', to: 'w', label: '90 ms: impact', say: 'Ninety milliseconds in, the hammer lands.' },
    { label: '90-170 ms: everything freezes', say: 'Now the trick. Everything freezes for five frames. The pause reads as weight, though nothing is moving.' },
    { from: 'w', to: 's', label: 'thud with bass', kind: 'event', say: 'At the same time a deep thud, at a slightly different pitch each time so that it does not wear out.' },
    { from: 'w', to: 'w', label: '170 ms: flash, cracks, dust', kind: 'self', say: 'Time runs on. A white flash, cracks in the stone, dust in the direction of the blow.' },
    { from: 'w', to: 'p', label: 'camera kick: 3 pixels', kind: 'res', say: 'The camera moves by three pixels. Not twenty. Anyone who dislikes it can turn it off.' },
    { from: 'h', to: 'p', label: '250 ms: you may move again', kind: 'res', say: 'After a quarter of a second control returns, before the animation is quite finished. That is why it feels heavy and not sluggish.' },
    { label: 'One button. Eight responses', say: 'One input, eight responses, a third of a second. Players will say it feels good. They will not know why.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="Fy0aCDmgnxg" title="Juice it or lose it - a talk by Martin Jonasson & Petri Purho" author="grapefrukt" />

<VideoEmbed id="yorTG9at90g" title="Why Does Celeste Feel So Good to Play?" author="Game Maker's Toolkit" />

## Try it

Write a **feel sheet** for one action in your game: a line each for 0 ms, 50 ms, impact, the 200 ms after, sound, and camera. Then make the
sounds with your mouth while pushing an object across the table. It is silly, and it works.

## Common pitfalls

::: warning Juice as a cure
If the action is boring, screen shake makes it boring and loud. Try it without effects first.
:::

::: warning The same strength for everything
If each coin rings like a jackpot, you have nothing left for the jackpot.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does coyote time do?', options: ['The hero falls more slowly', 'You can still jump for a moment after leaving the edge', 'It pauses the game on impact'], answer: 1, explain: 'The game interprets the intention. Without it, a jump at the last moment feels swallowed.' },
  { q: 'What is the cheapest way to give a hit weight?', options: ['A longer animation', 'More damage', 'A few frames of hitstop with a deep sound'], answer: 2, explain: 'A tiny pause at the moment of impact reads as resistance.' },
  { q: 'Why should enemies have longer wind-ups than the player?', options: ['The long wind-up is a warning, while for the player it feels like delay', 'To save on animation', 'So that enemies look weaker'], answer: 0, explain: 'The same principle serves two goals: readable danger there, direct control here.' },
]" />

## Key takeaways

- Fix **control** first, and only then add **juice**.
- Build in **forgiveness**: coyote time, buffering, kind hitboxes.
- Small input, generous answer: hitstop, flash, sound, camera, consequence.
- Put sound in **early**. It is half of the feel.
- Give responses **levels**, match them to the experience, and make shaking and flashing optional.
