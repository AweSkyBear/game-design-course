# AI as a design partner: prompts that work

> After this lesson you can give an assistant a clear role, get criticism with evidence out of it, and recognise when it is only agreeing with you.

## Why it matters

"What do you think of my game idea?" gets you: "What a creative concept! Here are some ways to make it even better." That is pleasant and worthless. The assistant is not stupid. You gave it nothing to do.

## Anatomy of a useful prompt

| Part | Question | Example |
| --- | --- | --- |
| **Role** | From what angle? | "You are the programmer who has to build this" |
| **Material** | On what basis? | One-pager, pillars, spec, *raw* notes |
| **One task** | What exactly? | "List the questions the text does not answer" |
| **Limits** | What not? | "No feature suggestions. No praise" |
| **Evidence** | How do I check it? | "Quote the line each point refers to" |
| **Form** | How should it look? | "Table, ten rows at most, most serious first" |

**Limits** and **evidence** make the biggest difference. Without limits it adds features. Without evidence you cannot tell observation from invention.

## Six roles that pay off

### 1. The gap finder

> *You are the programmer who has to build this feature tomorrow. List all questions this spec does not answer, the most dangerous first. Do not answer them and do not suggest anything new.*
> *[spec]*

The most reliable use of all. Run it on every spec.

### 2. The opponent

> *Here are my one-pager and my pillars. Argue as well as you can that this game will fail. Give the three strongest reasons, and for each the part of the text you base it on and a cheap test that would show whether you are right. No consolation at the end.*

"And a cheap test" turns criticism into work you can do.

### 3. The defender of a pillar

> *You defend only this pillar: "Fights are over in 20 seconds." Here are five feature proposals. For each: does it support the pillar, is it neutral, or does it violate it? One sentence of reasoning.*

### 4. The multiplier

> *Here are eight of my cards, which show the style. Write 30 more. Conditions: one sentence, refers to at least one existing card, no plain number increase, no new terms. Mark the five you consider strangest.*

"Strangest" is on purpose. It leads away from the average. Expect to keep three of 30, and to rewrite those.

### 5. The slow reader

> *Read these rules as if you had never played a game like it. After each paragraph write down what you now believe you have to do. Point out each term that has not been explained.*

It finds ambiguities. It does **not** replace a new person, but it saves you from showing them something half-baked.

### 6. The archivist

> *Compare these four pages. List contradictions in the form: page A says…, page B says…. Then list pages that mention something that has been cut according to the log.*

## The order of things

1. **Alone**: your version, in writing, even if it is bad. Ten minutes are enough.
2. **Ask for criticism**, not for a solution.
3. **Decide yourself** which points are right. Usually about a third.
4. **Improve it yourself.** Or ask for *three different* directions, never for "the best".
5. **People.** What remains after that goes into a test.

::: tip Three answers instead of one
Always ask for several, and *different*, answers: "Three solutions that contradict one another." If you compare, you stay the judge. If you get one, you become the proofreader.
:::

## Noticing flattery

Assistants tend to agree. Tests:

- **Turn it round.** Claim the opposite tomorrow. Does it agree again? Then its agreement was worth nothing.
- **Hide yourself.** Not "my idea", but "a colleague suggested this, and I'm sceptical".
- **Compare.** Give it your version and a deliberately worse one, without saying which is which.
- **Ask for a choice.** "Which of these two would you drop?" forces a position.

## Checking facts

Anything that contains a number, name, date or rule about a **real** game is unchecked until you have seen it yourself. Ask for sources and **open them**. This applies to everything you would write in a pitch: a made-up sales figure can cost you the conversation.

::: info 🔍 Through a lens: one lens per prompt
The lenses in [module 02](/modules/02-lenses/04-using-lenses) are ready-made roles. One question, one angle, plus your material and "with evidence". Six short reviews with one lens each produce more than one long one that "looks at everything".
:::

::: warning Protect what is not yours
Do not paste in anything you are not permitted to pass on: a publisher's documents, contracts, recordings of testers, other people's unreleased work. Find out whether your inputs are used for training, and how to turn that off.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From flattery to usable criticism"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'a', label: 'Assistant', icon: '🤖' },
    { id: 'o', label: 'One-pager', icon: '📄' },
    { id: 'p', label: 'Testers', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 'a', label: 'what do you think of my idea?', say: 'First attempt. What do you think of my idea?' },
    { from: 'a', to: 'd', label: 'great! add crafting + pets', kind: 'error', say: 'Great concept. You could add crafting and pets. That is no criticism. It is a shopping list.' },
    { from: 'd', to: 'a', label: 'role + text + no features', say: 'Second attempt. You are a sceptical publisher. Here is the page. The three strongest objections, with evidence, no suggestions.' },
    { from: 'a', to: 'o', label: 'reads: calm AND time pressure', say: 'Now it has something to work on. It finds two lines that contradict each other. Calm, it says at the top. Three minutes per round, it says at the bottom.' },
    { from: 'a', to: 'd', label: '3 objections, each with a line', kind: 'res', say: 'Three objections, each with the line it refers to. The designer can check each one.' },
    { from: 'd', to: 'd', label: '1 wrong, 1 known, 1 hits', kind: 'self', say: 'One is wrong and one is known already. The third one hits. Calm and time pressure do not go together.' },
    { from: 'd', to: 'a', label: '3 ways out that contradict', say: 'They do not ask for the solution. They ask for three ways out that contradict one another.' },
    { from: 'a', to: 'd', label: 'no timer / slow timer / tide', kind: 'res', say: 'No timer. A very slow timer. Or a tide that comes and goes.' },
    { from: 'd', to: 'o', label: 'tide: time as a mood', say: 'The tide. Time as a mood and not as pressure. The designer writes the paragraph themselves.' },
    { from: 'o', to: 'p', label: 'paper test on Thursday', kind: 'event', say: 'On Thursday comes the only opinion that counts. The assistant has made sure that the question for it is a better one.' },
  ]"
/>

## Try it

Take your one-pager (or the one from [the worked capstone](/modules/12-capstones/00-worked-example)). Use role 2, once *with* and once *without* the lines on evidence and limits. Put the two answers next to each other. How many points could you check in each case?

## Common pitfalls

::: warning The endless conversation
After twenty rounds you are discussing details of a direction you never chose. Start again with a fresh summary **written by you**.
:::

::: warning Voting with yourself
"Three out of three models think it's good" is not evidence. They have read similar things.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which addition improves criticism from an assistant most?', options: ['Please be honest', 'Quote the line each point refers to, and make no feature suggestions', 'You are the best designer in the world'], answer: 1, explain: 'Evidence makes it checkable, and the limit stops it from drifting off into ideas.' },
  { q: 'How do you find out whether its agreement is worth anything?', options: ['Ask the same question again', 'Claim the opposite and see whether it agrees again', 'Thank it'], answer: 1, explain: 'If it agrees with both, it was politeness.' },
  { q: 'Why should you ask for three contradictory solutions?', options: ['You compare and stay the one who decides', 'It is cheaper', 'The third is always the best'], answer: 0, explain: 'With a single answer you turn into a proofreader of a decision you did not make.' },
]" />

## Key takeaways

- **Role, material, one task, limits, evidence, form.**
- Best roles: gap finder, opponent, pillar defender, multiplier, slow reader, archivist.
- **You first**, then criticism, then your own improvement, then people.
- Test agreement by claiming the opposite.
- Check any fact about the real world. Paste in nothing confidential.
