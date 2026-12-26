# Which document, when

> After this lesson you can choose the smallest document that solves your current problem, and leave all the others unwritten.

## Why it matters

Writing documents feels like working on the game. That is why it is so tempting, and dangerous. One hour of writing is worthwhile if it saves someone else three
hours, or saves you a wrong decision. Otherwise it is a hobby.

## Three good reasons to write

Schell names two purposes of design documents, **memory** and **communication**. This course adds a third:

1. **Memory.** Why did we remove the double jump? In six months nobody will know.
2. **Communication.** So that five people build the same game.
3. **Thinking.** Writing exposes gaps. "And then the enemy attacks" is easily said. Written down, the question is: *when? how often? what if the player is standing behind it?*

And one bad reason: **to feel safe.** A thick document proves nothing. Only a test does.

## The question before every document

> **Who will read this, and what will they do differently afterwards?**

If you cannot name a person, do not write it. If the answer is "me, next month", then write in note form.

## The map

| Document | Answers | Reader | Length | When |
| --- | --- | --- | --- | --- |
| **Concept note** | What is the idea? | You | 5 lines | Day 1 |
| **One-pager** | What is it and why is it good? | Team, friends, partners | 1 page | After the first fun prototype |
| **Pitch deck** | Why should you support it? | Publisher, funding body | 8–12 slides | When you need money or partners |
| **Pillars** | How do we decide? | Everyone on the team | 3 sentences | Before preproduction |
| **Living GDD** | How does the game work *now*? | Team | Grows with the game | From preproduction |
| **Feature spec** | How exactly does X behave? | Whoever builds it | 1–2 pages | Just before it gets built |
| **Balance sheet** | Which numbers apply? | Design, code | Spreadsheet | As soon as there are numbers |
| **Level sheet** | What happens in level 4? | Level design, art | 1 page | Per level |
| **Style guide** | How does it look and sound? | Art, sound, contractors | Pictures more than words | At the vertical slice |
| **Decision log** | Why is it the way it is? | All, later | 3 lines per entry | From day 1 |
| **Test notes** | What have we learned? | Design | 1 page per test | After each test |

### By team size

- **Alone, small game**: one-pager, decision log, spreadsheet. That is all. The build itself is the documentation.
- **2–3 people**: plus short specs for whatever crosses the boundary between two people.
- **4–30 people**: everything in the table that has a reader. One place for all of it, with search.

### When not to write

- When a **prototype** would answer the question faster.
- When the person sits next to you, and it concerns only the two of you. Talk, then make **one line** for the log.
- When it is likely to change tomorrow. Wait until it has been tested.

::: tip Stone Librande's one-page designs
In a well-known GDC talk from 2010, designer Stone Librande showed how he replaced long documents with **a single large page**: a picture in the middle, short notes
around it. People hung them on the wall. The idea is still one of the best in the field: what does not fit on one page is probably several topics. The
[recording is free in the GDC Vault](https://gdcvault.com/play/1012356).
:::

## Form follows reader

The same information, for four readers:

- **Programmer**: states, exceptions, numbers, "what if".
- **Artist**: mood, purpose, references, what must be *recognisable*.
- **Sound**: triggers, frequency, priority, emotion.
- **Publisher**: hook, market, plan, risk.

You do not need four documents. But put the paragraph for the reader you are asking something of at the **top**.

::: info 🔍 Through a lens: Documentation
Schell reminds designers that there is no magic template that fits every game. Documents should help you remember and tell others what they need to know. Before you copy a template (ours as well),
delete the sections that nobody on your team will read.
:::

::: info 🤖 AI note
An assistant can fill thirty pages with sentences that sound like a design document. That is the problem. Text that nobody thought through is worse than none, because it **looks** decided. Reverse the
direction: speak your notes, let it make a *shorter* version, and have it list **open questions**. One rule for the team: whoever publishes a document has read each sentence and stands behind it.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One idea and its documents, over a year"
  :actors="[
    { id: 'y', label: 'You', icon: '✏️' },
    { id: 'd', label: 'Documents', icon: '📄' },
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'g', label: 'Game', icon: '🎮' },
  ]"
  :steps="[
    { from: 'y', to: 'd', label: 'January: 5 lines', say: 'January. An idea for a game about a lighthouse. Five lines, no more. It might be worthless.' },
    { from: 'y', to: 'g', label: 'prototype before paper', say: 'Then a prototype and not a document. The question is whether it is fun, and paper cannot answer that.' },
    { from: 'g', to: 'd', label: 'March: one-pager', kind: 'res', say: 'March. It is fun. Now the one-pager is worth it, because it describes something that exists.' },
    { from: 'd', to: 't', label: 'two people join', kind: 'event', say: 'Two people read it and want to join. The document has done its job.' },
    { from: 't', to: 'd', label: 'April: 3 pillars', say: 'April. Together they write three pillars, so that not every question goes through you.' },
    { from: 'y', to: 'd', label: 'spec: the lamp, 1 page', say: 'Before the lamp gets built, there is one page about it. What it does, what it does not do, what if the oil runs out.' },
    { from: 'd', to: 't', label: 'builds it without asking', kind: 'res', say: 'The programmer builds it, and has only one question. That is the measure of a good spec.' },
    { from: 'g', to: 'd', label: 'test: lamp too strong, log it', kind: 'event', say: 'In the test the lamp is too strong. The change goes into the log, with the reason, in three lines.' },
    { from: 't', to: 'd', label: 'October: why no map?', say: 'October. A new colleague asks why there is no map. Everyone else has forgotten.' },
    { from: 'd', to: 't', label: 'log, 12 May: tension was gone', kind: 'res', say: 'The log knows. Twelfth of May, with a map the tension was gone in four out of five tests. A discussion that will not happen again.' },
  ]"
/>

## Try it

List all the documents you have on your current project (or have ever begun). Next to each: **who read it most recently?** Archive all those with an empty line. Which document in the table is
truly missing?

## Common pitfalls

::: warning The document before the prototype
Forty pages about an untested idea are forty pages you will later defend instead of dropping.
:::

::: warning Several truths
The jump height is in the GDD, in the spec, in the spreadsheet and in the code, with four values. Each fact has **one** home. Everything else links to it.
:::

## Quiz

<Quiz :questions="[
  { q: 'What question should you ask before writing any design document?', options: ['Which template do big studios use?', 'Who will read it, and what will they do differently afterwards?', 'How long should it be?'], answer: 1, explain: 'Without a reader and a purpose, the time is better spent on a prototype or a test.' },
  { q: 'You are making a small game alone. What is enough?', options: ['A full GDD of 50 pages', 'A one-pager, a decision log and a balance sheet', 'Nothing at all'], answer: 1, explain: 'The build shows how the game works. You need to record the aim, the numbers and the reasons.' },
  { q: 'When is a feature spec best written?', options: ['Right at the start, for all features', 'After it has been built', 'Shortly before the feature gets built'], answer: 2, explain: 'Then you know the most, and little can go out of date before it is used.' },
]" />

## Key takeaways

- Write for **memory, communication or thinking**, never for reassurance.
- Ask first: **who reads it, and what do they do with it?**
- Alone, a one-pager, a log and a spreadsheet are enough. Teams need more, but only what has a reader.
- **Prototype before paper** when the question is "is it fun?".
- Each fact has exactly **one** home.
