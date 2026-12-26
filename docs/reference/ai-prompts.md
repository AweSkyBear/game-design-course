# AI prompt library

> Starting points for copying, not tied to any product. Replace the `[brackets]`, think first, ask second, and adapt whatever does not work with your assistant.

Why they are built the way they are: [AI as a design partner](/modules/11-ai/02-design-partner).

## Before anything else: a briefing you can reuse

```text
I am designing a game. I decide; you criticise, count and find gaps.
Hook: [one sentence]
Experience: the player is __, doing __, and feels __ because __.
Pillars: [1] [2] [3]
Frame: [team, time, platform]
Rules for you:
- No praise and no summary of my text.
- Do not suggest features unless I ask.
- Refer every point to a passage in my text, quoted.
- If you state something about a real game or market, say whether you are sure and give a source.
- If something is missing, ask before you assume.
```

## Idea and direction

**Finding the obvious, so that you can avoid it**
```text
List the 15 most obvious ideas for "[theme]" that anyone would have.
Only the list. I will use it to know what to avoid.
```

**The opponent**
```text
Argue as well as you can that this game will fail.
The three strongest reasons, each with the passage you base it on
and a test costing less than two hours that would show whether you are right.
[one-pager]
```

**Theme check**
```text
My theme is "[theme]". Go through this list of mechanics.
For each: does it support the theme, contradict it, or is it neutral? One sentence of reasoning.
[list]
```

## Rules and specs

**The gap finder**
```text
You are the programmer who has to build this feature tomorrow.
List every question this spec does not answer. The most dangerous first.
Do not answer them. Suggest nothing new.
[spec]
```

**Edge cases**
```text
Here are my rules. For every rule, go through: twice at the same time, nothing there,
too much of it, interrupted, at the very start, never, with a second player.
Table: rule | case | what happens according to the text | "not stated" if it is missing.
[rules]
```

**The slow reader**
```text
Read these rules as if you had never played a game like this.
After each paragraph: what do you believe you have to do now?
Mark every term that is used before it is explained.
[rules]
```

## Numbers

**Simulation**
```text
Write a script that simulates this system. First:
1. Repeat the rules in your own words.
2. List every assumption you have to make. Wait for my answer.
Then: strategies random, greedy, patient. 10,000 runs, fixed random seed.
Output: table with mean, 10th and 90th percentile. In addition one complete run as a log,
so that I can check it by hand.
[rules + numbers]
```

**Checking the simulation**
```text
Add three checks: identical strategies against each other (expected: about 50%),
all effects set to 0, all effects set to 1000. Show the results before anything else.
```

**Holes in a progression**
```text
Here is a table with prices and incomes per hour.
Where is the wait for the next purchase longer than [60] minutes? Where is money left over?
Show the calculation. Do not change any numbers.
[table]
```

## Prototype

```text
Build a throwaway prototype as ONE HTML file with no external libraries.
Question it should answer: [one question]
Rules: [at most 6 sentences]
Look: grey shapes only. No menu, no sound, no effects.
Sliders at the side: [values]. Below them the current values as text for copying.
R restarts immediately.
```

## Text

**Checking voices**
```text
Here are lines by [three] characters without names. Assign them.
Where you are unsure, or two sound alike, say so and say why.
[lines]
```

**Contradictions**
```text
Compare these texts with the timeline. Who mentions something they can not know?
Which places contradict each other? Quote both passages.
[timeline] [texts]
```

## Playtest

**Notes → pattern** *(only anonymised, only with consent)*
```text
Here are my raw notes from [5] sessions.
Group by observation, not by suggestion. For each group:
how many people, the original quotations with timestamps, two possible explanations.
Mark whatever only one person mentioned. No recommended solutions.
[notes]
```

**Better questions**
```text
Here are my interview questions. Which of them lead, which can be answered with yes or no,
which ask about the future instead of what happened? Rephrase only those.
[questions]
```

## Pitch

```text
You are a publisher who has read forty pitches today. You have 60 seconds.
1. What do you do in this game? 2. Why this and not [similar game]?
3. At which sentence would you stop reading?
[one-pager]
```

## What not to ask

| Rather not | Because | Better |
| --- | --- | --- |
| "Give me a game idea" | Average | Your idea → "What is obvious about it?" |
| "Is this fun?" | It cannot know | Ask people |
| "Improve my GDD" | You lose your voice | "Where is it unclear?" |
| "What sells well right now?" | Out of date or invented | Look at the shops yourself |
| "Write 50 quests" | Fifty times the same one | Write 3, then have variants made and discard most |
