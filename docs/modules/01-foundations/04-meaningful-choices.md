# Meaningful choices

> After this lesson you can test whether a choice in your game is real, and repair the ones that are
> not.

## Why it matters

Sid Meier is often quoted as describing games as a series of interesting decisions. It is not true of
every good game (rhythm games and walking simulators have other pleasures), but where your game *does*
offer choices, fake ones are worse than none. They ask for attention and give nothing back.

## Four tests of a meaningful choice

A choice is meaningful when the player can say yes to all four:

1. **I noticed it was a choice.** I saw the options and knew I was picking.
2. **I had some idea what they meant.** Enough to form a plan, not enough to be certain.
3. **They were really different, and none was clearly best.**
4. **I saw what my choice did.** Soon enough, and clearly enough, to link cause and effect.

Fail any one and it collapses:

| Fails | What it feels like | Example |
| --- | --- | --- |
| Noticing | "Wait, that was a decision?" | Walking left locks you out of a side story |
| Understanding | Guessing | Two unlabelled doors |
| Real difference | Homework | Sword +5 or sword +7 |
| Visible effect | "Nothing I do matters" | Dialogue options with identical replies |

## The dominant option

The most common failure is number three. If one option is best in every situation, you have one option
and some decoration. Ways to break dominance:

- **Make value depend on the situation.** Fire is strong here and useless in the rain.
- **Trade different things.** Not 5 damage or 7 damage, but *damage now* or *information about the next
  room*. Values that cannot be compared directly are the richest source of decisions.
- **Make it cost the future.** Strong today, weaker for the rest of the run.
- **Let players value them differently.** A cautious player and a greedy one should each be right.

::: info 🔍 Through a lens: Triangularity
Schell uses the word for a choice between a **low risk with a low reward** and a **high risk with a
high reward**, with the player as the third corner. It is the easiest way to make a dull moment tense.
Think of a shortcut over lava, or doubling your stake. Check that the rewards are in proportion: if the
risky path pays only slightly more, nobody sensible takes it.
:::

## How many options?

- **Two** is often a dilemma: tense, quick to read.
- **Three** is the workhorse. It gives variety without a wall of text, which is why so many roguelites
  offer one of three.
- **Seven or more at once** slows people down, unless they can group or filter them.

The number *at one moment* matters more than the total. *Slay the Spire* has hundreds of cards, but
shows you three.

## Timing: when do they find out?

Let feedback arrive on several clocks. A build choice should give a small effect at once (a new
animation, a bigger number), and its full meaning later (the combination it makes possible). If
everything is instant, there is no strategy. If everything is delayed, nobody learns.

## Story choices

You cannot write a separate game for each answer, and you do not need to. Options that keep the cost
down:

- **Same place, different meaning.** The bridge falls either way. Whether you were brave or careless is
  what characters talk about later.
- **Remember small things.** One line that refers to a choice three hours ago is worth more than a
  branch that few people see.
- **Ask about values, not outcomes.** "Who gets the last medicine?" matters even if the plot continues.

Do not promise more than you deliver. If you tell players that everything they choose will matter,
they will check.

::: tip 🎮 In the wild
*FTL* asks questions like "A ship is on fire. Help them?" You know roughly what is at stake (crew,
time, scrap) and never the exact odds. There is no obviously right answer, and the result arrives
within seconds. It is only text and numbers, and it passes all four tests.
:::

::: info 🤖 AI note
Paste a list of options with their costs and effects, and ask: "For each pair, describe one realistic
situation where a good player would prefer A, and one where they would prefer B. If you cannot, say
so." Where it cannot, you have probably found a dominated option. Check with a spreadsheet or a test,
because the assistant will sometimes invent a situation that your rules do not allow.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Repairing a dead shop choice"
  :actors="[
    { id: 's', label: 'Shop', icon: '🏪' },
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'd', label: 'Designer', icon: '✏️' },
  ]"
  :steps="[
    { from: 's', to: 'p', label: 'Sword +5 (50g) / Sword +7 (55g)', say: 'Version one. The shop offers two swords. One is clearly better and costs almost the same.' },
    { from: 'p', to: 's', label: 'buys +7 without reading', kind: 'event', say: 'Every tester buys the same one in under a second. It looks like a choice, but it is an errand.' },
    { from: 'd', to: 's', label: 'make them different in kind', say: 'The designer stops comparing sizes and offers different kinds of value.' },
    { from: 's', to: 'p', label: 'Sword +7 / Lantern: see traps', say: 'Version two. More damage, or a lantern that shows traps in the next rooms.' },
    { from: 'p', to: 'p', label: 'how many traps are there?', kind: 'self', say: 'Better. The player pauses. But they have no idea how common traps are, so they are guessing.' },
    { from: 'd', to: 's', label: 'add a hint before the shop', say: 'The missing test is understanding. So the designer puts a map scrap before the shop that shows two trapped rooms ahead.' },
    { from: 'p', to: 's', label: 'low on health: takes lantern', say: 'Now a wounded player takes the lantern and a healthy one takes the sword. Both are right.' },
    { from: 's', to: 'p', label: 'next room: spikes glow', kind: 'res', say: 'Two minutes later the lantern lights up a spike pit. The player sees what the choice did.' },
    { from: 'p', to: 'd', label: 'tells a friend about it', kind: 'event', say: 'In the interview the player tells the story without being asked. That is what a meaningful choice sounds like.' },
    { label: 'Noticed, understood, balanced, visible', say: 'All four tests pass. Nothing was added except one item and one hint.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="45PdtGDGhac" title="The Illusion of Choice - How Games Balance Freedom and Scope - Extra Credits" author="Extra Credits" />

## Try it

List ten choices from the last hour you played of any game. Score each from 0 to 4 against the tests.
Pick the lowest and repair it *without adding a new system*.

## Common pitfalls

::: warning Hiding information to create difficulty
A choice with no information is a coin toss. Uncertainty is good when players can estimate, for
example "about one in three", and bad when they cannot.
:::

::: warning Punishing every option except one
If each wrong answer ends the run, players stop choosing and look up the answer. Let sub-optimal
choices lead to interesting trouble.
:::

## Quiz

<Quiz :questions="[
  { q: 'Two doors, no labels, one has treasure and one has a trap. Which test fails?', options: ['Noticing it is a choice', 'Having some idea what the options mean', 'Seeing the effect'], answer: 1, explain: 'Without information it is a coin toss. A smell of smoke behind one door would turn it into a decision.' },
  { q: 'Which pair gives the most interesting decision?', options: ['+5 damage or +7 damage', '+5 damage or 5 percent more damage', '+5 damage now or seeing what the next three rooms contain'], answer: 2, explain: 'The values are different in kind, so the right answer depends on the situation and the player.' },
  { q: 'A risky route pays 10 percent more than the safe one, and half of the players who try it die. What will happen?', options: ['Experienced players will ignore it', 'It will become the most popular route', 'It creates good triangularity'], answer: 0, explain: 'The reward is not in proportion to the risk. Triangularity only works if the high-risk option is truly tempting.' },
]" />

## Key takeaways

- A choice must be **noticed, understood, balanced and visible in its effect**.
- Break dominant options by offering value that differs **in kind** or depends on the situation.
- Use **risk versus reward**, and pay risk properly.
- Show a few options at a time, usually two or three.
- In stories, remembering a choice is often better, and cheaper, than branching on it.
