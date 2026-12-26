# The living GDD & feature specs

> After this lesson you can set up a design document that stays short, and write a feature spec from which someone can build without
> asking you.

## Why it matters

Programmers cannot build "enemies should be smart". They will build *something*, and each open question will be answered by whoever happens to hold the keyboard. That can
work well. But then the design was made by chance.

## The living GDD

A modern **game design document** is not a book but a small **wiki**: one start page and a page for each system. It describes how the game works **now**, plus what
has been decided for the near future.

### Structure

1. **Start page**: one-pager, pillars, links. New people read this first.
2. **Core**: loops, controls, goal, victory and defeat.
3. **Systems**: one page each (economy, progression, combat, dialogue…).
4. **Content**: tables of enemies, items, levels, with their status.
5. **World & story**: tone, characters, rules of the world.
6. **Interface**: list of screens, flowchart.
7. **Sound & look**: link to the style guide.
8. **Technical limits**: target devices, frame rate, memory, languages.
9. **Glossary**: one name per thing. If it says "energy" in the game, it does not say "stamina" in the code.
10. **Open questions**: visible, with an owner.

<<< @/public/templates/gdd.md

### Rules of the house

- **One page, one topic, one owner.** The name is at the top.
- **A status on each page**: idea → in test → decided → built → cut.
- **Lead with a picture or a diagram.** Then lists, and long prose last.
- **No numbers in prose.** They live in the balance sheet. Link to them.
- **Link, do not copy.**

## The feature spec

One or two pages, written **just before building**. It answers these questions:

| Section | The question |
| --- | --- |
| **Purpose** | Why does this exist? Which pillar does it serve? |
| **In short** | Two sentences for everybody |
| **Behaviour** | What happens, step by step, from the player's point of view? |
| **States** | Which states are there, and what leads from one to another? |
| **Rules & numbers** | Values, or a link to them |
| **Edge cases** | What if…? |
| **Feedback** | What do I see, hear, feel? |
| **Not included** | Where does it end? |
| **How we know it works** | What do we test? |
| **Open** | What do we not know yet? |

**Purpose comes first** for a good reason. If the programmer knows *why*, they can suggest something simpler that achieves the same.

### Edge cases: where specs earn their keep

Ask these for every feature:

- What if it happens **twice at once**?
- What if there is **nothing** there, or **too much**?
- What if the player **interrupts** it: pauses, dies, leaves the room, closes the game?
- What if they do it **straight away** at the start, or never?
- What if they have already **beaten** it?
- In co-op: what does the **other** person see?

## An example, in short form

> **Lamp oil** · Owner: Ada · Status: in test
>
> **Purpose**: light should be a decision (pillar 2: "Every light costs something").
> **In short**: the lamp uses up oil. When it is empty it is dark, but you do not lose at once.
>
> **Behaviour**: 1. The lamp starts with 60 s of oil. 2. It burns only while it is raised. 3. Under 15 s it flickers. 4. At 0 it goes out. You see only
> 1 m, and the creature can hear you. 5. Barrels refill it to 60 s.
>
> **States**: off ⇄ raised → flickering → empty → (barrel) → off
>
> **Edge cases**: a barrel with a full lamp: does nothing, stays there, makes a dull sound. · Pause menu: consumption stops. · Death: restart with at least 30 s,
> otherwise players are stuck. · Two barrels: they do not add up.
>
> **Feedback**: the flicker is visible *and* audible. The oil level shows on the lamp itself, with no bar on the screen.
>
> **Not included**: different kinds of oil. Upgrades.
>
> **How we know it works**: 4 of 5 testers lower the lamp deliberately at least once. No one gets stuck.
>
> **Open**: do we show the seconds in the accessibility settings? (Ada, by Friday)

That is half a page, and it prevents about a dozen questions. The line about death would otherwise have been a bug report in month nine.

## Diagrams instead of paragraphs

- **Flowchart** for processes: "How does buying work?"
- **State diagram** for characters and objects
- **Loop with arrows** for economies
- **Annotated screenshot** for interfaces
- **Table** for anything with more than two properties

If a paragraph contains "if", "unless" and "or", turn it into a diagram.

::: info 🔍 Through a lens: Problem Statement
Schell's advice to start with the problem applies to every single spec. If "purpose" says "so that there is a crafting system", you have described a solution. Ask on until a player appears: "Players carry a lot of driftwood
and have no use for it".
:::

::: info 🤖 AI note
This is one of the best uses in the whole course. Write the spec yourself, then: *"You are the programmer who has to build this. List all questions that the text does not answer, most dangerous first. Do not answer them."* You will get twenty.
Five are important, three embarrassing. The other way round, an assistant with access to the code can check whether the GDD **still matches**: "Which rules in this page does the build not follow?"
:::

## ▶ Walkthrough

<SequencePlayer
  title="A spec gets questioned before it gets built"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 's', label: 'Spec', icon: '📄' },
    { id: 'c', label: 'Coder', icon: '💻' },
    { id: 'g', label: 'Game', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 's', label: 'v1: the dog finds things', say: 'Version one of the spec is one sentence. The dog finds hidden things.' },
    { from: 'c', to: 's', label: 'which things? how far? when?', kind: 'error', say: 'The programmer has questions. Which things, from how far away, and does he do it by himself?' },
    { from: 'd', to: 's', label: 'purpose: the player feels company', say: 'The designer goes back and starts with the purpose. The dog is not a metal detector. He should give a feeling of company.' },
    { from: 'c', to: 'd', label: 'then he may be wrong sometimes', kind: 'event', say: 'With that the programmer has an idea. If it is about company, he may be wrong sometimes. Dogs are.' },
    { from: 'd', to: 's', label: 'v2: 1 in 5: just a stick', say: 'It goes into the spec. One time in five it is only a stick, and he is very proud of it.' },
    { from: 'd', to: 's', label: 'states: beside, sniffs, runs, digs', say: 'Now the states. Beside you, sniffs, runs off, digs, waits.' },
    { from: 'c', to: 's', label: 'if I leave while he digs?', kind: 'error', say: 'And the edge cases. What if I leave while he is digging?' },
    { from: 'd', to: 's', label: 'he looks up, whines, follows', say: 'He looks up, whines briefly and comes after you. The question has become the best moment of the feature.' },
    { from: 's', to: 'c', label: '1.5 pages, no open questions', kind: 'res', say: 'One and a half pages, no open questions. Forty minutes of work for two people.' },
    { from: 'c', to: 'g', label: 'builds it in 2 days', say: 'It is built in two days, without a meeting.' },
    { from: 'g', to: 'd', label: 'testers praise the stick', kind: 'res', say: 'In the test, people talk mostly about the stick. It came from a question about the spec.' },
  ]"
/>

## Try it

Write a spec for something ridiculously simple: **a door**. Can it be locked? Do enemies open it? What if someone is standing in it? What if two people push? Does it stay open? After twenty minutes you will know why games have so few doors.

## Common pitfalls

::: warning Describing instead of deciding
"The player *could possibly* have several weapons." Either it is decided, or it belongs under "open" with a name and a date.
:::

::: warning Writing the solution for programmers
Describe the **behaviour** and not the implementation. "Uses an array of 16" is not your job, "at most 16 at the same time" is.
:::

## Quiz

<Quiz :questions="[
  { q: 'What should come first in a feature spec?', options: ['The numbers', 'The purpose', 'The technical implementation'], answer: 1, explain: 'Whoever knows the purpose can fill gaps sensibly and suggest simpler solutions.' },
  { q: 'Where do concrete balance numbers belong?', options: ['In one balance sheet that others link to', 'In the text of every relevant page', 'Only in the code'], answer: 0, explain: 'One home for each fact. Copies go out of date separately.' },
  { q: 'Which is a typical edge case that a spec should answer?', options: ['Which font the document uses', 'Who had the idea', 'What happens if the player closes the game during the action'], answer: 2, explain: 'Interruptions, duplicates, zero and too much: these are the situations that otherwise get decided by accident.' },
]" />

## Key takeaways

- A GDD is a small **wiki** on how the game works *now*: one topic, one owner, one status per page.
- Write feature specs **just before building**: purpose, behaviour, states, **edge cases**, feedback, limits, test.
- Diagrams and tables before prose. Numbers live in the spreadsheet.
- Describe **behaviour**, not implementation.
- Let someone, or an assistant, ask **questions** before anything gets built.
