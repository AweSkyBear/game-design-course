# Playtesting

> After this lesson you can run a playtest that shows you the truth, and translate what people say into what you should change.

## Why it matters

Everything else in this course is preparation for this moment. Somebody who does not know you plays your game, and you see what it is **really** like. It is uncomfortable. It is also the fastest way of
becoming a better designer.

## Which kind of test?

| Kind | Question | Who | When |
| --- | --- | --- | --- |
| **Self-test** | Does it work at all? | You | Constantly |
| **Colleagues** | Is it clear? Does it break? | Team, designer friends | Weekly |
| **New players** ("fresh eyes") | Do they understand it? What do they feel? | Strangers from the target group | Every two to four weeks |
| **Long-term** | Does it last? | The same people over days | From production onwards |
| **Balance** | What dominates? | Good players, bots, data | When the rules are settled |

**Fresh eyes are a resource that gets used up.** Each person can be new to your game only once. Do not waste your best testers on a version of which you already know what is wrong.

## How many people?

For questions such as *"where do they get stuck?"* **five** are often enough. The same problems repeat themselves from the third person onwards. Better five, fix, five more, than fifteen in one go. For questions such as *"which card is too strong?"* or *"do 40% or 50% come back?"*, five are worthless. For that you need hundreds,
or data from the running game.

## The session

### Before

1. **Write down 1–3 questions** you want answered.
2. Decide what you will **observe** in order to do so (actions, not opinions).
3. Test the build yourself, on *that* device.
4. Get permission for recordings, and in writing for minors from a parent.

### During

Say something like this at the start:

> "We're testing the game, not you. If something is confusing, that's our mistake. Please think aloud. I'll say very little, even if you ask. You can stop at any time."

And then **be silent**. When they ask "what do I do here?", answer: *"What would you try?"*. Only help when they have been stuck so long that you will learn nothing more, and note that you helped.

What you write down: **time · what happened · what they said (word for word) · face and body**. Leaning forward, sighing, laughing, looking at the phone. These signals are more honest than any questionnaire.

### Afterwards

Ask openly, from broad to narrow:

1. "What was that like?"
2. "Tell me what happened." (Do they tell it as *I*?)
3. "Was there a moment you'd have stopped at home?"
4. "What was most annoying? What did you like best?"
5. "What did you think X was?" (check understanding)
6. "What would you tell a friend about it?"

**Do not ask**: "Did you like it?" (politeness), "Would you buy it?" (nobody knows that), "Wouldn't it be better if…?" (leading).

::: tip The most honest measure
Not what they say, but whether they **carry on playing** when the test is over. Say "Thank you, that was it" and keep an eye on their hands.
:::

## From observation to change

This is where most mistakes are made. Keep four things apart:

| | Example |
| --- | --- |
| **Observation** | 4 out of 5 did not see the lever |
| **Statement** | "You should add a map" |
| **Interpretation** | The lever does not stand out from the background |
| **Change** | Lighter lever, light from above |

Players are excellent at noticing **that** something is wrong, usable on **where**, and rarely right about **what would help**. A map would have cost weeks here. A lamp did it.

Then sort by **frequency × severity**. A single person gets a wish, four out of five get a change. An exception: if one person finds something that makes the game unplayable for *them* (colours, motor control), it counts fully, however few were there.

## Numbers from the game

With a digital build you can record where people die, stop, how long they need, what they choose. Numbers say **what** and never **why**. Together they are strong: the data shows that 60% stop at level 4, and the recording shows the sigh. Collect only what you need, say so openly, and observe data protection rules (in the EU:
the GDPR).

::: info 🔍 Through a lens: Playtesting
Schell structures planning with a few simple questions: why, who, when, where, what and how. The first one matters most. "We are testing on Thursday because it is always Thursday" is not a reason. Do you have a question whose answer would change something? Then test. If not, first look for the question.
:::

::: info 🤖 AI note
Very useful: transcribing recordings, bringing together notes from ten sessions, clustering comments by theme, *with evidence and timestamps*, so that you can check. Useless as a replacement: "simulated players", who dutifully find your game interesting. A language model has read the genre and your intentions. It cannot be tired, cannot misunderstand your icon because their tram
app uses it differently, and cannot put the phone away. And do not upload recordings of people to a service without having obtained their consent.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One playtest, from question to change"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'p', label: 'Tester', icon: '🎮' },
    { id: 'g', label: 'Game', icon: '🧩' },
    { id: 'n', label: 'Notes', icon: '📝' },
  ]"
  :steps="[
    { from: 'd', to: 'n', label: 'question: do they find the lever?', say: 'Before the test there is one question on the page. Do players find the lever in room two without help?' },
    { from: 'd', to: 'p', label: 'we test the game, not you', say: 'The introduction is short. We are testing the game, not you. Please think aloud. I will say very little.' },
    { from: 'p', to: 'g', label: 'room 1: no problem', kind: 'event', say: 'Room one goes smoothly.' },
    { from: 'p', to: 'd', label: 'what do I have to do here?', kind: 'error', say: 'Room two. What do I have to do here? They look at the designer.' },
    { from: 'd', to: 'p', label: 'what would you try?', kind: 'res', say: 'What would you try? That is the hardest sentence of the day. The lever is right in the picture.' },
    { from: 'd', to: 'n', label: '3:10 walks past it, twice', say: 'The designer writes: three minutes ten, walks past it twice. Not: does not pay attention.' },
    { from: 'p', to: 'g', label: 'finds it at 5:40, by chance', kind: 'event', say: 'At five minutes forty they find it, by chance.' },
    { from: 'p', to: 'd', label: 'you should add a map', kind: 'event', say: 'Afterwards they suggest a map. A good observation, a poor remedy.' },
    { from: 'n', to: 'd', label: '4 of 5 looked at the window', kind: 'res', say: 'After five sessions a pattern shows. Four of five looked at the bright window first, and never into the dark corner.' },
    { from: 'd', to: 'g', label: 'light on the lever, dim window', say: 'So no map. Light on the lever, a darker window. Twenty minutes of work.' },
    { from: 'g', to: 'n', label: 'next 5: found in 20 seconds', kind: 'res', say: 'The next five find it within twenty seconds, and feel clever. Nobody will ever mention the light.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="on7endO4lPY" title="Playtesting - How to Get Good Feedback on Your Game - Extra Credits" author="Extra Credits" />

## Try it

Watch someone play **any** game they do not know for ten minutes, and do not say a word. Take notes in four columns. Count how often you wanted to help. It is a good exercise with no risk to your own pride.

## Common pitfalls

::: warning Defending yourself
"Yes, but that's because…" At this point the test is over. From now on the tester will be polite to you.
:::

::: warning Changing everything after one person
One session gives you hypotheses. Wait for the pattern, except with bugs and barriers.
:::

## Quiz

<Quiz :questions="[
  { q: 'A tester asks: what do I have to do here? What do you say?', options: ['You explain it briefly', 'What would you try?', 'You say nothing and look away'], answer: 1, explain: 'That way you learn what they assume, and it stays a test. Only help when you will learn nothing more.' },
  { q: 'Four of five testers suggest a map. What does that tell you with certainty?', options: ['That the game needs a map', 'That they have no idea', 'That they had trouble finding their way'], answer: 2, explain: 'The problem is real. The solution is your task, and may be much smaller than a map.' },
  { q: 'What are five testers good for?', options: ['For finding out where people get stuck', 'For precise win rates', 'For sales forecasts'], answer: 0, explain: 'The most common comprehension problems show up quickly. Percentages need far larger numbers.' },
]" />

## Key takeaways

- Begin with **1–3 questions** and decide what you will observe.
- **Be silent.** "What would you try?"
- Separate **observation, statement, interpretation and change**.
- Five people for understanding, hundreds for percentages. Use fresh eyes sparingly.
- Believe the feeling and check the suggestion. And watch their hands when it is over.
