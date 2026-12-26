# What changes at medium size: pillars & systems

> After this lesson you can write design pillars that settle arguments, and connect several systems so that the game feels like one thing.

## Why it matters

Alone, you know what the game is. With twelve people there are twelve games, all slightly different, and each person works hard on their own.
Nobody notices until the parts are put together.

## What really changes

| | Small game | Medium game |
| --- | --- | --- |
| **Main risk** | Not finishing | Building the wrong thing for months |
| **Decisions** | In your head | In writing, and findable |
| **Systems** | One | Two to four that need each other |
| **Content** | You make it | A pipeline makes it |
| **Changing direction** | A lost weekend | Lost months of other people's work |
| **Design work** | Mostly inventing | Mostly clarifying, connecting, cutting |

## Design pillars

**Pillars** are three to five short statements about what the game must always be. They help people decide **without asking you**.

A pillar is only useful if a reasonable person could want the **opposite**.

| Weak | Why | Strong |
| --- | --- | --- |
| "Fun combat" | Nobody wants dull combat | "Fights are over in 20 seconds" |
| "Deep story" | Says nothing | "The story is told by things and never by cutscenes" |
| "Great graphics" | Not a decision | "Readable before beautiful" |
| "Player freedom" | Too vague | "Every problem has at least one peaceful solution" |

### Test your pillars

1. **Opposite test**: could another good game do the reverse?
2. **Knife test**: name one feature that you had to drop because of it. None? Then it does not cut.
3. **Stranger test**: give three new features to two colleagues. Do they reach the same verdict using the pillars, without talking?

**Order them.** If two conflict, the higher one wins. Decide that before you need it.

## Systems that need each other

Medium-sized games usually have two or three large activities. The question is whether they form a **game** or a **menu**.

Draw a **system map**: each activity is a box, and each arrow is something that one gives to another.

```
     fish, ingredients
  DIVE ───────────────► RESTAURANT
   ▲                        │
   └────────────────────────┘
      money → better equipment
```

Check:

- Does each box have at least **one arrow in and one arrow out**?
- Does each arrow change a **decision**, and not only a number? (*"Which* fish do I hunt, when a food critic is coming tonight?")
- What happens if you **remove a box**? If the rest gets along fine, it is a side dish. Cut it or connect it.
- Do they offer **contrast**? Exciting and calm, hands and head, alone and with others.

### The rhythm between systems

When does the game switch, and who decides? *Fixed* (day/night) gives rhythm and anticipation. *Free* gives control, and lets many players neglect one half.
*Compelled by need* ("we're out of food") connects the two most naturally.

::: tip 🎮 In the wild
*Dave the Diver* has two halves: diving for fish by day, running a sushi restaurant by night. Each is manageable on its own. Together they create
questions: do I take the rare fish, though it is heavy? Do I stay another minute, though my air is running out? The evening gives the day a purpose, and the
other way round.
:::

## Who decides?

At this size you need clear **ownership**: one person per system who has the final word, and one person who watches over the whole (often called director or
lead designer). Shared responsibility for everything means in practice that the most persistent person wins.

Good designers in teams do three things constantly: they **write things down**, they **explain the reason** and not only the result, and they **ask people who know more
than they do**.

::: info 🔍 Through a lens: Team
Schell stresses that teams who love the game (or its audience, or at least making it) do better work, and that much depends on communication: openness, trust,
unity, and simply being together often enough. A practical check: could everyone on the team tell you today *why* you are working on this feature?
:::

::: info 🤖 AI note
Pillars and an assistant go together well. Give it the pillars and a feature proposal, and let it argue as "defender of pillar 2". It does not know office politics
and does not spare anyone. It is also useful to have it compare the documents each week: "Where do these specs contradict the pillars or each other?" The
decision remains with the person who has the final word.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A pillar settles a dispute in four minutes"
  :actors="[
    { id: 'a', label: 'Artist', icon: '🎨' },
    { id: 'c', label: 'Coder', icon: '💻' },
    { id: 'd', label: 'Lead', icon: '🧭' },
    { id: 'p', label: 'Pillars', icon: '🏛️' },
  ]"
  :steps="[
    { from: 'c', to: 'd', label: 'long combos! I built 12', say: 'The programmer has built a combo system over the weekend. Twelve moves deep, and it feels good.' },
    { from: 'a', to: 'd', label: 'nobody will see my monsters', kind: 'error', say: 'The artist is unhappy. With so many effects, nobody can recognise the monsters.' },
    { from: 'c', to: 'a', label: 'but combos are fun!', kind: 'event', say: 'But they are fun. Both are right. Discussions like this can fill a week.' },
    { from: 'd', to: 'p', label: 'what did we agree?', say: 'The lead does not decide by taste. They look at the three sentences on the wall.' },
    { from: 'p', to: 'd', label: '1. fights end in 20 seconds', kind: 'res', say: 'Pillar one. Fights are over in twenty seconds. A combo of twelve moves does not fit into that.' },
    { from: 'p', to: 'd', label: '2. readable before beautiful', kind: 'res', say: 'Pillar two. Readable before beautiful. That supports the point about the monsters.' },
    { from: 'd', to: 'c', label: 'what is the best thing about it?', say: 'So the answer is clear, but the work was not for nothing. What is the best thing about the system?' },
    { from: 'c', to: 'd', label: 'the third hit: that crunch', kind: 'res', say: 'The third hit, says the programmer. That crunch.' },
    { from: 'd', to: 'c', label: '3 moves, not 12. crunch stays', say: 'Three moves instead of twelve. The crunch stays, fights remain short and the monsters visible.' },
    { from: 'd', to: 'p', label: 'reason goes in the log', kind: 'event', say: 'The reason is noted in the decision log. In March nobody will have to have this conversation again.' },
  ]"
/>

## Try it

Write three pillars for a medium-sized game that you know well. For each, name one feature it does *not* have because of it. Then draw its system map.

## Common pitfalls

::: warning Pillars as poetry
"Wonder. Courage. Home." looks good on a slide and has never decided an argument. Write whole sentences.
:::

::: warning Another system instead of a better one
At month five the game is dull, so fishing gets added. First ask whether the existing boxes have enough arrows.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which of these is a usable pillar?', options: ['Exciting gameplay', 'High quality', 'Every problem has a peaceful solution'], answer: 2, explain: 'Another good game could decide the opposite, and the sentence rules out features.' },
  { q: 'You remove one of three systems from your map and the others carry on as before. What does it mean?', options: ['The system was not really connected', 'The map is well designed', 'You need a fourth system'], answer: 0, explain: 'Connect it through real decisions, or save yourself the work.' },
  { q: 'Two pillars conflict. What should happen?', options: ['The team votes', 'The higher one in an order set beforehand wins', 'Both are deleted'], answer: 1, explain: 'An order set in advance turns an argument into a look at a list.' },
]" />

## Key takeaways

- At medium size, design means **making things clear** for others.
- Pillars are **whole, contestable sentences** in an order of priority.
- Draw a **system map**. Each box gives and takes, and each arrow changes a decision.
- Prefer deepening a connection to adding a system.
- One owner per system, one person for the whole, and reasons in writing.
