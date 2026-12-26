# Lab: write the spec

> Write one page. Hand it over. Say nothing. See what gets built.

<LabLink time="90 min" need="one person to build or act out your spec" :files="['feature-spec.md', 'one-pager.md', 'gdd.md', 'decision-log.md']" />

## Goal

A feature spec that works without you, and a one-pager that explains why the feature exists.

## Step 1: choose a feature (5 min)

From your own game, or one of these:

- **The umbrella**: protects from rain, slows falling, can break.
- **The dealer** who comes by once a day and lies sometimes.
- **The echo**: you shout, and hear what is around you.

## Step 2: one-pager for the game around it (20 min)

Use the template, one page, with a sketch. Stop after twenty minutes, finished or not. What is missing is what has not been decided.

## Step 3: write the spec (25 min)

<<< @/public/templates/feature-spec.md

Spend at least **ten** of those minutes on edge cases.

## Step 4: round of questions (10 min)

Give the spec to an AI assistant or another person: *"List every question this does not answer. Do not answer them."* Answer the important ones in the spec. Move the others to "open", with a name and date.

## Step 5: hand it over (20 min)

Your partner gets **only the page**. They either

- **build** it (paper, engine, however they like), or
- **act it out**: they play the computer, you play the player. They may only do what is written there.

You do not explain. Write down each time you want to say "no, I meant…".

## Step 6: log (10 min)

For each "no, I meant…": one change in the spec. For the most important decision, an entry in the log, including "would change our minds".

::: details Gaps that nearly everyone has
- What happens at the very **beginning**, before the player has ever done it?
- How does it **end**?
- What does the player see when it does **not** work?
- Does it work **again** straight away, or is there a wait?
:::

## Stretch goals

- Shorten the spec by a third without losing any information. (Tables, a diagram.)
- Have someone else write a spec that *you* have to act out. You will write differently afterwards.

## What you practised

- Describing behaviour so that others can build it
- Finding edge cases before they turn into bugs
- Being quiet, once again
