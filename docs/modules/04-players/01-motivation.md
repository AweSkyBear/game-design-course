# Why people play

> After this lesson you can say which needs your game serves, and design rewards that do not destroy the
> enjoyment they were meant to support.

## Why it matters

"Players like progression" and "players like freedom" are both true and equally useless. To make
decisions you need to know *which* wants your game satisfies, for whom, and what happens to those wants
when you add coins to them.

## Three needs behind most enjoyment

**Self-determination theory** (Deci and Ryan) is one of the best-supported models of motivation, and it
has been applied to games in particular. It names three basic needs:

| Need | The player feels | Games feed it with | Games starve it with |
| --- | --- | --- | --- |
| **Competence** | "I'm getting better at this" | Clear feedback, a rising challenge, visible mastery | Random outcomes, unclear failure |
| **Autonomy** | "I chose this" | Several valid approaches, optional goals, self-expression | One right answer, forced chores |
| **Relatedness** | "I matter to someone here" | Co-op, characters who remember, shared discoveries | Anonymous lobbies, empty worlds |

It works as a diagnostic. When a prototype feels flat, ask which of the three is weakest, and whether
that is on purpose. *Tetris* gives almost no relatedness, and does not need it.

## Player types: good questions, bad boxes

You will meet several models:

- **Bartle's four types** (achievers, explorers, socialisers, killers) came from text-based multiplayer
  worlds in the 1990s. A handy vocabulary for online games, and often stretched too far beyond them.
- **Quantic Foundry's motivation model** is based on large surveys and groups motivations such as
  action, mastery, achievement, creativity, immersion and social play. People have a *profile* and not a
  type.

Use them like this: "What does this level offer someone who loves *exploring*? And is it all right if we
offer them nothing?" Do not use them like this: "Our player is a Killer."

The same person plays differently on Friday night with friends and on Tuesday on the train. **Design for
moments and moods** as well as for people.

## Rewards can backfire

A reward can add motivation, or replace it. This is the **overjustification effect**: when people are
paid for something they already enjoyed, they may start to see it as work, and stop when the pay stops.

Rewards that tend to **support** interest:

- **Information**: "you did that without being seen" tells me I am improving.
- **New possibilities**: a tool that lets me play in a new way.
- **Surprises**: an unexpected gift rather than a contract.
- **Expression**: something I can show or arrange.

Rewards that tend to **replace** it:

- Pay for every small action ("+5 for opening the map").
- Streaks that punish absence.
- Checklists that turn a place into a to-do list.

::: tip 🎮 In the wild
*Breath of the Wild* puts something small on nearly every hill. The seeds you find are worth little, and
finding one mostly says "yes, someone thought you might look here". The curiosity is the reward, and the
seed is the nod. Compare that with a map covered in 200 icons. The content may be identical, and the
feeling is not.
:::

::: info 🔍 Through a lens: Pleasure
Schell encourages designers to go through a list of pleasures (surprise, delight in others' misfortune,
giving gifts, tidying up, anticipation, and many more) and to ask which ones the game offers.
"Completion" and "tidying" explain more hit games than designers usually admit.
:::

## Turning motivation into decisions

Write a short **motivation profile** for your game:

> **Main**: competence, through learning to read the wind.
> **Second**: autonomy, through choosing your own route.
> **Not offered**: competition. No leaderboards, no ranks.

Then check each reward you have planned: does it feed the main need, or is it there because other games
have it?

::: info 🤖 AI note
Asking a chatbot to "act as an explorer-type player" gives you a neat paragraph of stereotypes. It is
helpful for finding *questions* ("What would someone who only cares about the story do here?") and
useless as evidence. Never report simulated reactions as player research.
:::

## ▶ Walkthrough

<SequencePlayer
  title="How a reward killed curiosity, and a fix"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'g', label: 'Island', icon: '🏝️' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'p', to: 'g', label: 'wanders to a strange tree', say: 'In the first build there are no rewards for exploring. Testers wander off anyway, because the tree looks odd.' },
    { from: 'g', to: 'p', label: 'a bird sings; nothing else', kind: 'res', say: 'A bird sings. That is all. They smile and look for another odd thing.' },
    { from: 'd', to: 'g', label: 'reward it! +10 coins per find', say: 'The designer sees people enjoying this and wants more of it. So each discovery now pays ten coins.' },
    { from: 'g', to: 'p', label: '+10 coins, 14 of 60 found', kind: 'event', say: 'A counter appears. Fourteen of sixty found.' },
    { from: 'p', to: 'g', label: 'runs from marker to marker', kind: 'error', say: 'Behaviour changes at once. Players run from one spot to the next and no longer look at the trees.' },
    { from: 'p', to: 'd', label: 'it got a bit grindy', kind: 'error', say: 'They call it grindy. The island is the same. The reason for being there is not.' },
    { from: 'd', to: 'd', label: 'which need was it feeding?', kind: 'self', say: 'The designer asks which need was being met. It was autonomy. I went there because I wanted to.' },
    { from: 'd', to: 'g', label: 'no counter; a bird follows you', say: 'The counter goes. Now some birds you have found start to follow you around, and nobody announces it.' },
    { from: 'p', to: 'g', label: 'wait, are those MY birds?', kind: 'event', say: 'Players notice after a while and are delighted. The reward confirms their curiosity and does not pay for it.' },
    { from: 'p', to: 'p', label: 'goes looking, slowly', kind: 'self', say: 'They look around again. Same content, another message. Rewards tell players what the game is about, so choose what you say.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="tWtvrPTbQ_c" title="The Skinner Box - How Games Condition People to Play More - Extra Credits" author="Extra Credits" />

## Try it

Write the motivation profile of a game you have dropped. Which need did it stop feeding, and when? Then
write one for your own idea, including the line **not offered**.

## Common pitfalls

::: warning Designing for the type you are
If you love optimising, you will assume that everybody opens the statistics screen. Look for testers who
want something else.
:::

::: warning Points as a bandage
If an activity needs points to be bearable, improve the activity.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which three needs does self-determination theory name?', options: ['Competence, autonomy, relatedness', 'Achievement, exploration, competition', 'Flow, fun, fellowship'], answer: 0, explain: 'I am getting better, I chose this, and I matter to someone here.' },
  { q: 'Players enjoy exploring. You start paying coins for each discovery, and they enjoy it less. Why?', options: ['Too few coins', 'The reward replaced their own reason for exploring', 'Exploring was never fun'], answer: 1, explain: 'This is overjustification. The activity turns from something chosen into something paid.' },
  { q: 'What is a sensible use of player-type models?', options: ['Assigning each player a type at registration', 'Replacing playtests', 'Asking what a feature offers people with different motivations'], answer: 2, explain: 'They are prompts for your own thinking. Real people mix motivations, and change with mood and company.' },
]" />

## Key takeaways

- Check **competence, autonomy and relatedness**. Know which one is your main engine.
- Player types are **questions, not boxes**. Design for moments too.
- Rewards say what matters. Prefer **information, possibilities and surprises** over wages.
- Write down what you deliberately do **not** offer.
