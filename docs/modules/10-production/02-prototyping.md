# Prototyping

> After this lesson you can turn a design question into the cheapest object that answers it, and then throw it away with a light heart.

## Why it matters

A prototype is not an early version of the game. It is a **question made into an object**. If you mix these up, you build menus for something whose core has not been
tested.

## First the question

Write above every prototype:

> **Question**: ______ · **I believe**: ______ · **I would change my mind if**: ______ · **Time at most**: ______

| Poor question | Good question |
| --- | --- |
| "Is my game fun?" | "Do players take the risky route, if it pays double?" |
| "How does the combat system work?" | "Is dodging alone exciting enough, without attacking?" |
| "Does the story work?" | "Does anyone ask about the sister after the first scene?" |

**One** question for each prototype. Two questions need two prototypes, which together are often quicker than one that can do everything.

## Choosing the material

| Question about… | Best material | Because |
| --- | --- | --- |
| Rules, decisions, economy | **Paper, cards, dice** | Change them in seconds |
| Feel, controls, timing | **Grey-box digital** | Paper has no milliseconds |
| Dialogue, branching | **Twine, or reading aloud** | Text is quickly rewritten |
| Mood | **A picture + music + 20 seconds** | No code needed |
| Clarity of an interface | **Paper screens, clickable mock-ups** | You are the computer |
| Behaviour of a clever character | **"Wizard of Oz"** | A person plays it in secret |
| Balance over many rounds | **Spreadsheet or simulation** | Ten thousand rounds overnight |
| Is anyone interested? | **A fake screenshot + one sentence** | Show it to twenty people |

**Wizard of Oz** deserves more fame: if you want to know whether a talking companion is a good idea, sit in the next room and type the answers yourself. If it is boring with a human mind behind it, no technology will save it.

## Rules for building

These lean on Schell's advice for productive prototyping, with additions:

1. **Forget quality.** Ugly is an advantage. Testers criticise ugly things more honestly.
2. **Everything that is not the question gets faked or left out.**
3. **Set a time limit.** A day or two, for big questions a week. When the time is up you test what is there.
4. **Make numbers adjustable while it runs.** Half of the design happens at the sliders.
5. **Several at once**, if you can. Three variants compared teach more than one alone.
6. **Do not grow fond of it.** Plan to throw it away.

### Throw it away, really

Prototype code is hastily written, and that is right. If you build the game on top of it, you pay for years. What you **keep** is the insight, the numbers and a video. *One exception*: you started out with the intention of building something permanent. Then say so at the beginning, and allow more time.

## Reading the result

After the test there are four outcomes:

- **Clear yes** → next risk.
- **Clear no** → good. What replaces it?
- **Unclear** → usually the question was too big. Halve it.
- **Something else was more interesting** → take it seriously. See
  [following the fun](/modules/03-design-approaches/01-mechanics-first).

Write three lines in the decision log. A prototype whose result nobody recorded will be built again in a year.

::: tip 🎮 In the wild
Many successful small games started as jam entries: *Baba Is You*, *Superhot*, *Celeste* (as a small version made in a few days). Jams are prototype machines: one question, a tight limit, honest players. Only what survived became a big project.
:::

::: info 🔍 Through a lens: Toy, again
Schell advises building the **toy** first, meaning the thing that is fun to play with, and only then the game around it. As a prototype rule: before you test goals, points and enemies, test whether people like to fiddle with the bare thing.
:::

::: info 🤖 AI note
Digital prototypes that used to take three days are now often possible in an evening. That is wonderful, and has two side effects. First, they look too **finished**, and testers comment on colours instead of the idea. Ask for grey boxes expressly. Second, the temptation to keep the code grows, because it "already works". The
rule remains: throw it away, or decide deliberately. More in [module 11](/modules/11-ai/03-prototype-balance).
:::

## ▶ Walkthrough

<SequencePlayer
  title="A talking parrot, tested for free"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'pr', label: 'Prototype', icon: '🧪' },
    { id: 'p', label: 'Tester', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'd', label: 'question: does the parrot help?', kind: 'self', say: 'The idea is a parrot on the shoulder that repeats what others have said. The question: do players use it on purpose?' },
    { from: 'd', to: 'pr', label: 'version 1: speech recognition?', kind: 'error', say: 'The first thought is speech recognition, animation, a memory system. That is six weeks for a question that needs one afternoon.' },
    { from: 'd', to: 'pr', label: 'version 2: a person plays it', say: 'So Wizard of Oz. A friend sits next to it with a list of sentences and squawks. Cost: a biscuit.' },
    { from: 'p', to: 'pr', label: 'laughs, talks to it', kind: 'event', say: 'The tester laughs and talks to it at once. But that is not the question.' },
    { from: 'p', to: 'pr', label: 'makes it repeat the password', kind: 'res', say: 'Then, after eight minutes, they let the parrot repeat a password to the guard. On purpose. The answer is yes.' },
    { from: 'p', to: 'd', label: 'can it say things in order?', kind: 'event', say: 'And there is a gift on top. Can I make it say several things in order? Nobody had thought of that.' },
    { from: 'd', to: 'd', label: 'new question: 1 or 3 sentences?', kind: 'self', say: 'That gives the next question. Should the parrot remember one sentence or three?' },
    { from: 'd', to: 'pr', label: 'two variants, paper cards', say: 'Two variants with paper cards. One card, or three.' },
    { from: 'p', to: 'd', label: '3 = homework, 1 = funny', kind: 'res', say: 'With three, players begin to manage. With one, they begin to play. One sentence it is.' },
    { from: 'd', to: 'pr', label: 'bin it. 3 lines in the log', kind: 'res', say: 'The cards go in the bin, three lines go in the log. Two evenings, no code, and the most important rule of the game is settled.' },
  ]"
/>

## Try it

Write down the biggest open question in your project. Now find **three** ways of answering it: in a week, in a day, in an **hour**. Do the one that takes an hour today.

## Common pitfalls

::: warning The prototype that can do everything
If it has a start menu, it is not a prototype any more.
:::

::: warning Proof instead of a question
Anyone who builds in order to be right will find something to confirm it. That is why the line "I would change my mind if" has to be written **before** the test.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is a prototype first and foremost?', options: ['An early version of the game', 'A question made into an object', 'A demo for publishers'], answer: 1, explain: 'It exists in order to give an answer. Afterwards it may go.' },
  { q: 'You want to know whether an AI companion makes the game better. What is the cheapest test?', options: ['Train a model', 'A detailed spec', 'A person secretly plays the companion'], answer: 2, explain: 'Wizard of Oz. If it is boring even with a human behind it, you have saved months.' },
  { q: 'Which material suits questions about jump feel?', options: ['Index cards', 'A digital grey box with sliders', 'A spreadsheet'], answer: 1, explain: 'Feel happens in milliseconds. Paper cannot show that.' },
]" />

## Key takeaways

- Write **question, assumption, turning point and time limit** first.
- **One** question per prototype, and choose the material to match.
- Ugly, quick, adjustable, several at once.
- **Wizard of Oz** for anything "intelligent".
- Keep the insight and throw away the object.
