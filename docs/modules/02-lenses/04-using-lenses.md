# Using lenses in real design reviews

> After this lesson you can pick the right few lenses, run a 45-minute review alone or with a team, and
> leave with decisions.

## Why it matters

More than a hundred lenses is a wonderful library and a terrible checklist. Try to answer them all and
you will spend a week writing essays about a prototype that needed a bigger jump. The skill is choosing
**three to six** that fit the moment and turning the answers into things you will change or test.

## Lenses by stage

This grouping is the course's suggestion, using lens names from the book:

| Stage | Reach for | Because you need to know |
| --- | --- | --- |
| **Idea** | Essential Experience, Resonance, Problem Statement, Curiosity | Is this worth starting? |
| **First prototype** | Toy, Action, Goals, Risk Mitigation | Is the core alive? |
| **Growing** | Emergence, Meaningful Choices, Elegance, Economy | Do the parts work together? |
| **Before a playtest** | Playtesting, Player, Flow | What are we trying to learn? |
| **After a playtest** | Fun, Judgment, Feedback, Transparency | What did we really see? |
| **Polish** | Juiciness, Interest Curve, Accessibility, Beauty | Does it feel finished? |
| **Before pitching** | Pitch, Unification, Responsibility | Can we stand behind it? |

## Lenses by symptom

| Testers say or do… | Try |
| --- | --- |
| "What am I supposed to do?" | Goals, Indirect Control, Feedback |
| "It's OK, I guess" | Toy, Surprise, Interest Curve |
| "That's unfair!" | Fairness, Punishment, Control |
| Always the same strategy | Meaningful Choices, Triangularity, Expected Value |
| Pressing wrong buttons | Transparency, Accessibility |
| Stopping and not returning | Curiosity, Needs, Reward |

## How to answer a lens

Weak answer: *"Lens of Surprise: yes, the game has surprises."*

Strong answers have three parts:

1. **Evidence.** What in the game, or in a playtest, makes you say that?
2. **Verdict.** Good, weak, missing on purpose, or unknown.
3. **Next step.** Change something, test something, or deliberately leave it alone.

*"Surprise: weak. In three tests nobody reacted visibly after minute four, and the room types repeat.
Next: put one room that breaks a rule at minute five, and test on Thursday."*

"**Missing on purpose**" is a proper answer. A meditative game may score low on Triangularity because it
should.

## A 45-minute review

| Minutes | Do |
| --- | --- |
| 0–5 | One person reads the **experience statement** and the current question aloud |
| 5–15 | **Play**, or watch a recording. Never review from memory |
| 15–25 | Everyone answers the chosen lenses **alone and in writing** |
| 25–38 | Compare. Spend the time on lenses where answers **differ** |
| 38–45 | Agree on at most **three** actions, each with an owner and a way to tell if it worked |

Silent writing first matters. Otherwise the most senior or the loudest person's lens becomes
everyone's.

### Working alone

Use distance in time instead of other people. Answer the lenses today, put them away, play again in two
days, and answer without looking. Where your two answers disagree, you have found something.

::: info 🤖 AI note
Lenses make excellent prompts, because each gives the assistant one narrow job:

*"Act as a critic using only this question: [paste one lens question]. Here is my one-pager and here are
my raw notes from two playtests. Give me the three strongest criticisms, each with the line of evidence
it is based on. If there is no evidence, say 'no evidence'. Do not suggest features."*

Ask for **evidence** and forbid **features**. Without those two limits you will get flattery and a
crafting system.
:::

## Write your own lenses

Once you have shipped or abandoned a game, you will have your own hard-won questions. Write them down in
the same form: a name, one thing to focus on, two or three questions. Some that small teams come up
with:

- **The Tuesday Lens**: could I explain what I am building this week, and why, to a tired teammate?
- **The GIF Lens**: is there a three-second moment that makes someone ask what it is?
- **The Subtraction Lens**: what would testers *not* notice if I removed it tonight?

## ▶ Walkthrough

<SequencePlayer
  title="A 45-minute lens review"
  :actors="[
    { id: 'h', label: 'Host', icon: '🧑' },
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'l', label: 'Lens cards', icon: '🔍' },
    { id: 'a', label: 'Action list', icon: '✅' },
  ]"
  :steps="[
    { from: 'h', to: 't', label: 'statement + this week: too dull?', say: 'The host reads the experience statement, then the question for today. Testers say the middle of the run is dull.' },
    { from: 't', to: 't', label: 'play 10 minutes', kind: 'self', say: 'Everyone plays for ten minutes. Reviews from memory describe the game you wish you had.' },
    { from: 'h', to: 'l', label: 'pick by symptom', say: 'The host picks three lenses that fit the symptom. Interest Curve, Surprise, and Meaningful Choices.' },
    { from: 'l', to: 't', label: 'answer alone, in writing', say: 'Ten silent minutes. Each person writes evidence, a verdict and a next step for each lens.' },
    { from: 't', to: 'h', label: 'curve: all agree, flat', kind: 'res', say: 'On the interest curve, everyone agrees that it is flat from minute six to minute twelve. No need to discuss it further.' },
    { from: 't', to: 'h', label: 'choices: we disagree', kind: 'event', say: 'On choices they disagree. The programmer says the shop is a real decision. The artist always buys the same thing.' },
    { from: 'h', to: 't', label: 'what is the evidence?', say: 'The host asks for evidence, not opinions. They look at the notes from the last five tests.' },
    { from: 't', to: 'h', label: '5 of 5 bought the shield', kind: 'error', say: 'Five out of five testers bought the shield. The disagreement is over in a minute.' },
    { from: 'h', to: 'a', label: '1. shield costs double', say: 'Action one. Double the price of the shield. Owner and test date are written next to it.' },
    { from: 'h', to: 'a', label: '2. rule-breaking room at minute 7', say: 'Action two. One room that breaks a rule, placed in the flat stretch.' },
    { from: 'a', to: 't', label: 'check both on Thursday', kind: 'res', say: 'Both will be checked in the test on Thursday. Two actions, not twelve. The meeting ends on time.' },
  ]"
/>

## Try it

Draw three lenses and answer them for any game you know well, in the evidence–verdict–next-step form.
Allow three minutes for each.

<LensDeck />

## Common pitfalls

::: warning Lenses as decoration
If a review does not change what anyone does tomorrow, it was a conversation. End with owners and dates.
:::

::: warning Choosing the comfortable lens
You will be drawn to the ones your game passes. Let someone else pick one, or draw one at random.
:::

## Quiz

<Quiz :questions="[
  { q: 'How many lenses should a typical review use?', options: ['All of them, to be thorough', 'Three to six that fit the current question', 'Always the same one'], answer: 1, explain: 'A few well-chosen lenses give depth and leave time to decide. Change the selection as the project moves.' },
  { q: 'Which answer to a lens is strongest?', options: ['Yes, we have that', 'It needs work', 'Weak: nobody reacted after minute four; we will add a rule-breaking room and test it on Thursday'], answer: 2, explain: 'It has evidence, a verdict and a next step that can be checked.' },
  { q: 'Why write answers alone before talking?', options: ['It keeps the first or loudest voice from becoming the group view', 'It is faster', 'It produces documentation'], answer: 0, explain: 'Independent answers reveal the disagreements, and those are the valuable part of the meeting.' },
]" />

## Key takeaways

- Pick **three to six** lenses by stage or by symptom.
- Answer with **evidence, verdict, next step**. "Missing on purpose" is allowed.
- Play first, write alone, discuss **differences**, leave with at most three actions.
- One lens per prompt makes AI criticism sharper. Ask for evidence and forbid features.
- Collect your own lenses as you go.
