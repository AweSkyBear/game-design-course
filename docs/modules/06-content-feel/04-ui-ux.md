# Interfaces & information

> After this lesson you can decide what players need to see, when and where, and test it in five seconds.

## Why it matters

Every decision in your game depends on information. If players do not see that the bridge is about to break, your clever risk is plain
bad luck. If they see fourteen numbers, they see none. An interface is not decoration on top of the design. It **is** the part of the
design that reaches the eye.

## Start with decisions, not with elements

Do not ask "what belongs on the HUD?". Ask for each moment:

1. Which **decision** is the player making?
2. What do they need to **know** for it?
3. How **quickly**?

| Moment | Decision | Needed | Where |
| --- | --- | --- | --- |
| Combat | Attack or retreat? | Own health, enemy's intention | On the figures, in peripheral vision |
| Shop | Buy or save? | Price, effect, own money | Side by side on one card |
| Map | Where next? | Danger, reward, distance | Symbols, details on selection |

Whatever serves no decision goes to a submenu, or goes.

## Three places for information

- **In the world**: the character limps, the lantern dims, the bag looks full. Immersive, and not always precise.
- **On the world**: a health bar above the enemy, a marked tile. Fast to read, close to the action.
- **On the screen**: numbers in the corner. Precise and far away.

The faster the decision, the closer the information should be to where the eyes already are. Nobody looks in the corner in the middle of
a dodge.

## Hierarchy

At any moment **one** thing should be most important. Tools: size, contrast, movement, position, sound. Movement beats everything, so use it
only for what is urgent. If three things blink, nothing blinks.

**The five-second test:** show someone a screenshot for five seconds, cover it, and ask: "What was going on? What would you do?" The answer is
your current hierarchy, whatever you intended.

## Rules that nearly always apply

- **Show consequences before the click.** "Attack: 6 damage, enemy will have 2 left."
- **Same meaning, same look.** If red means danger, it does not mean "buy".
- **Answer every input**, including invalid ones. A short shake with "not enough gold" beats silence.
- **Make undo possible** or ask, but only ask for things that hurt.
- **Fewer screens.** Each screen must be built, tested, translated and explained. Count them in your
  [scope](/modules/07-small-games/01-scope).
- **Plan for text growth**: many translations are about a third longer than English.

::: tip 🎮 In the wild
*Slay the Spire* and *Into the Breach* show enemies' intentions as symbols right above their heads. This is a piece of interface **and** the
central game design idea: the whole strategy rests on knowing what is coming. *Dead Space* puts health on the back of the suit as a glowing
strip. You always see it, and never look away from the danger.
:::

## Platform changes everything

| | Keep in mind |
| --- | --- |
| **Phone** | Thumbs cover the lower corners. Large targets (roughly 9 mm or more). Portrait suits one hand. Interruptible at any time |
| **Handheld** | Small screen at arm's length. Text larger than you think |
| **TV** | Three metres away, a controller instead of a mouse. No hovering |
| **PC** | Hover is available. Resizable windows. Someone will play with only a keyboard |

Decide early on the **smallest** device. Going from small to large is easy, the other way round is a redesign.

## The menu is part of the game

The first thing players touch is "Start". A button that feels good and a menu that breathes the mood of the game cost a day, and set
expectations for everything after. And one more thing: from launching to playing in **as few clicks as possible**.

::: info 🔍 Through a lens: Transparency
Schell's ideal interface becomes invisible: players do not think "I press X", but "I jump". To check, ask testers after ten minutes what they
have just **done**. "I pushed the stick" means the interface is still in the way. "I crept past" means it has disappeared.
:::

::: info 🤖 AI note
Image-reading models are handy for the five-second test as a **first** check: upload a screenshot and ask "What is the most important thing in this
picture? What can be clicked?" If the answer is wrong, people will probably struggle too. If it is right, that proves little: the model
examines the whole picture patiently, and your player is just being shot at.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Fourteen elements become four"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'h', label: 'Screen', icon: '🖥️' },
    { id: 'p', label: 'Tester', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'h', label: '14 elements on the HUD', say: 'The screen shows fourteen elements. Each was added for a good reason, and never questioned again.' },
    { from: 'h', to: 'p', label: '5 seconds, then covered', say: 'The five-second test. Look at it, then it gets covered. What was going on?' },
    { from: 'p', to: 'd', label: 'lots of gold, I think?', kind: 'error', say: 'The tester remembers the gold. In truth the hero was almost dead.' },
    { from: 'd', to: 'd', label: 'which decision is due here?', kind: 'self', say: 'The designer asks which decision is due at this moment. Fight on, or flee. Gold has nothing to do with it.' },
    { from: 'd', to: 'h', label: 'gold only at the shop', say: 'Gold now appears only at the shop, and briefly when you pick some up.' },
    { from: 'd', to: 'h', label: 'map, quest, level: on a button', say: 'Map, quest and level move to a button. They are needed between fights and not in them.' },
    { from: 'd', to: 'h', label: 'health: hero limps, edge darkens', say: 'Health moves into the world. The hero limps and the edge of the picture darkens. The small bar stays, for precision.' },
    { from: 'd', to: 'h', label: 'enemy intention above its head', say: 'The most important information was missing altogether. What is the enemy about to do? A symbol above its head now shows it.' },
    { from: 'h', to: 'p', label: '5 seconds, again', say: 'The same test, with a new person.' },
    { from: 'p', to: 'd', label: 'nearly dead, run!', kind: 'res', say: 'Nearly dead, run! Four elements instead of fourteen, and the right answer in five seconds.' },
  ]"
/>

## Try it

Take a screenshot from any game. List all interface elements, and next to each the decision it serves at that moment. How many have an empty
line?

## Common pitfalls

::: warning The interface as an afterthought
In many strategy and management games the interface *is* the game. Prototype it from week one.
:::

::: warning Icons without words
Your own symbols are clear to you. Add a word until testers no longer need it.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the best first question when designing a HUD?', options: ['What do similar games show?', 'What decision is the player making now, and what do they need to know for it?', 'How much space is there?'], answer: 1, explain: 'Information is there to serve decisions. Everything else can move or go.' },
  { q: 'Where should information for split-second decisions be?', options: ['In the corner of the screen', 'In a menu', 'Close to where the player is already looking'], answer: 2, explain: 'In fast moments the eyes stay on the action. The corner is effectively invisible.' },
  { q: 'What does the five-second test show?', options: ['What your screen really emphasises', 'How fast the game loads', 'Whether the art is good'], answer: 0, explain: 'What people remember is your actual visual hierarchy.' },
]" />

## Key takeaways

- Start with **decisions**, then ask what information they need and how fast.
- Place information **in, on or in front of** the world, close to the eyes when it is urgent.
- One most important thing at a time. Movement is the strongest signal.
- Test with **five seconds** and a cover.
- Design for the smallest device first, and count your screens.
