# One-pagers & pitches

> After this lesson you can put your game on one page, say it in ten seconds, and answer the questions that come next.

## Why it matters

If you cannot explain your game on one page, the problem is rarely the page. Usually a decision has not been made. That makes the one-pager the best
**thinking tool** among design documents. The pitch then uses it to win other people over: colleagues, players, partners, money.

## The one-pager

These parts, on **one** page, and with **a picture**:

| Part | Contents | Limit |
| --- | --- | --- |
| **Title & hook** | What is it, and what is strange about it? | 1 sentence |
| **Experience** | What does it feel like, and why? | 1–2 sentences |
| **Core loop** | What do I do again and again? | A small drawing |
| **Three pillars** | What will it always be? | 3 lines |
| **What sets it apart** | Compared with X and Y | 2 lines |
| **Audience & moment** | Who plays, where, for how long? | 1 line |
| **Frame** | Platform, team, time, price | 1 line |
| **Not in this game** | What you deliberately leave out | 1–2 lines |
| **Biggest risk** | And how you are testing it | 1 line |

The last two are unusual, and make the best impression. They show that you have thought about it.

<<< @/public/templates/one-pager.md

## The pitch in ten seconds

Anchor plus hook ([see module 03](/modules/03-design-approaches/04-player-market-first)):

> "It's a **[familiar thing]** in which **[strange thing]**."

- "A tower defence game in which **you** build the maze, and your *friend* is running through it."
- "A cooking game in which the recipes are in a language you do not speak."

**The test**: does the other person ask a question? "Aha, nice" is a no. "Wait, how does that work?" is a yes.

Helpful: "X meets Y" comparisons, as long as both are well known and you say **what** you are taking from each. Not helpful: "like *Zelda*, but better".

## The pitch in two minutes

Follow the curiosity you have just created:

1. **Hook** (10 s)
2. **What you do** (30 s): a specific scene. "You are standing at the stove, an order arrives, you can read two words…"
3. **Why it carries on being interesting** (30 s): how does it develop?
4. **For whom, and where is the evidence?** (20 s): tests, wishlists, a jam ranking
5. **Where you are and what you need** (20 s): one specific request
6. Then **be quiet**.

Show, do not describe: thirty seconds of real play beat every slide. A bare grey prototype that is fun is more convincing than a beautiful picture that does not move.

## The pitch deck

For publishers and funding, 8–12 slides:

1. Title, hook, one strong image
2. Video or GIFs of the game
3. The core loop
4. What makes it special
5. Audience and comparable games, **including modest and unsuccessful ones**
6. State of development, and a link to a playable build
7. Team: who has done what?
8. Plan with milestones
9. Budget: how much, for what, what is already covered
10. Risks and how you handle them
11. What you want, and contact details

Publishers look mainly for four things: *Do I get it immediately? Is it playable? Can these people finish it? Do the numbers add up?* In the talk below someone who has seen a great many
pitches lists thirty things that annoy them. It saves you most beginner's mistakes.

::: warning Never pitch what you have not tested
"Players will love…" is a claim. "Eleven of fourteen testers started a second round without being asked" is a sentence that opens doors. Do not embellish such numbers: small and honest is more convincing than big and
vague, and publishers ask.
:::

::: info 🔍 Through a lens: Pitch
Schell's advice for pitches includes knowing who is sitting in front of you, being well organised, showing passion, taking the other side's perspective, and preparing for the questions. The change of perspective is what people
most often leave out. The person opposite has to defend your project **within their own company** tomorrow. Give them the sentences to do it.
:::

::: info 🤖 AI note
Use an assistant as an opponent: "You are a publisher with twelve pitches today. Read my one-pager, and name the moment where you would stop reading." Then the hard questions round: "Ask me five questions about budget and risk, one after another." Practise
the answers **aloud**. Do not have the text itself written for you: pitches from a language model can be recognised by the adjectives, and "an immersive journey" is what the other eleven said.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Repairing a pitch in three attempts"
  :actors="[
    { id: 'y', label: 'You', icon: '🙋' },
    { id: 'l', label: 'Listener', icon: '👂' },
  ]"
  :steps="[
    { from: 'y', to: 'l', label: 'epic adventure, rich world...', say: 'First attempt. An epic adventure in a rich world with deep mechanics and an exciting story.' },
    { from: 'l', to: 'y', label: 'sounds good', kind: 'error', say: 'Sounds good, says the listener, and looks at their phone. They have not understood anything, because nothing was said.' },
    { from: 'y', to: 'y', label: 'what is familiar? strange?', kind: 'self', say: 'What is familiar about the game, and what is strange?' },
    { from: 'y', to: 'l', label: 'adventure about lost letters', say: 'Second attempt. An adventure in which you deliver lost letters.' },
    { from: 'l', to: 'y', label: 'ah, like a postman', kind: 'event', say: 'Ah, like a postman. They understand it now. But there is no question. The anchor is there and the hook is missing.' },
    { from: 'y', to: 'y', label: 'what is really odd about it?', kind: 'self', say: 'What is really odd about it? The addresses are smudged. You have to open the letter to know whose it is.' },
    { from: 'y', to: 'l', label: 'you must read them to deliver', say: 'Third attempt. You are a postman for lost letters. The addresses are gone, so you have to read them to find out who they belong to.' },
    { from: 'l', to: 'y', label: 'wait. am I allowed to?', kind: 'res', say: 'Wait. Am I allowed to do that? There is the question, and it is at the same time the theme of the game.' },
    { from: 'y', to: 'l', label: 'shows 30 seconds of play', say: 'Now, and not before, you show thirty seconds of it.' },
    { from: 'l', to: 'y', label: 'when can I play it?', kind: 'res', say: 'When can I play that? The game has not changed between attempts one and three. Only the clarity has.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="4LTtr45y7P0" title="30 Things I Hate About Your Game Pitch" author="GDC Festival of Gaming" />

## Try it

Write **ten** versions of your ten-second sentence. Say the best three to three people each. Note only the **first sentence** of their reply. Take the version with the most questions.

## Common pitfalls

::: warning Starting with the backstory
"In the year 2387, after the third war…" The listener has no anchor yet. Begin with what I **do**.
:::

::: warning Small print
A one-pager in 7-point type is a three-pager in disguise. If it does not fit, decide what matters.
:::

## Quiz

<Quiz :questions="[
  { q: 'How do you recognise a good ten-second pitch?', options: ['The listener says it sounds good', 'The listener asks a question about how it works', 'It contains all the features'], answer: 1, explain: 'Politeness is not interest. A question shows that there was a hook.' },
  { q: 'Which two parts of a one-pager are often left out but show good thinking?', options: ['The backstory and character names', 'What is not in the game, and the biggest risk', 'The engine and file format'], answer: 1, explain: 'They show that you have set limits and know where it could go wrong.' },
  { q: 'What does a publisher most want to see?', options: ['A playable piece of the game and evidence that you can finish it', 'A long design document', 'Promises about sales'], answer: 0, explain: 'A build answers at once whether it is good. The team and the plan answer whether it will be finished.' },
]" />

## Key takeaways

- One page with a picture: hook, experience, loop, pillars, difference, audience, frame, **omissions and risk**.
- Ten seconds: **anchor + hook**. The measure is a question in reply.
- Two minutes: a specific scene, evidence, a request, then silence.
- **Show** playable material, and give real, small numbers.
- Give your counterpart sentences with which to defend you.
