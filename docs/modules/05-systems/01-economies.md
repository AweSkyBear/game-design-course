# Game economies

> After this lesson you can draw any game's economy, spot a runaway or a dead end, and fix it with the
> smallest possible change.

## Why it matters

Every game with a resource has an economy, even if the resource is only health, time or cards in hand. If it
is healthy, players keep asking "can I afford that?". If it is sick, they are either rich and bored or poor and
stuck. In both cases there is **nothing left to decide**.

## Four building blocks

These terms come from work on game economy modelling (Joris Dormans, Ernest Adams, and the tool
[Machinations](https://machinations.io)):

| Block | Does | Examples |
| --- | --- | --- |
| **Faucet** (source) | Creates resources from nothing | Monsters drop gold, a new hand each turn |
| **Sink** (drain) | Removes them | Repairs, ammunition, tolls, upkeep |
| **Converter** | Turns one into another | 3 wood → 1 arrow |
| **Trader** | Moves them between owners | Auction, bartering |

Draw yours on a card. Boxes for resources, arrows for flows, numbers per minute or per turn. If a box has only
arrows coming **in**, you have found your future problem.

## Watch the balance over time

Play with the simulator. Try these three:

1. Faucet 20, sink 15, growth 0%. A gentle surplus. Fine for an hour, dull after ten.
2. Same, with growth at 5%. Reinvestment compounds.
3. Faucet 20, sink 25, growth 2%. A tense beginning that turns into comfort.

<EconomySim />

## Feedback loops

**Positive feedback**: success makes the next success easier. *Buy a mine → more gold → buy another mine.* It
creates momentum and brings games to an end. Too much of it and the first five minutes decide everything
("snowballing").

**Negative feedback**: success makes the next success harder, or failure makes it easier. *The leader in a
kart race gets weaker items.* It keeps things close. Too much of it and early effort is pointless.

Useful combinations:

- **Positive with a cost curve**: each mine costs more than the last. The classic builder.
- **Negative early, positive late**: close for a while, then the end comes quickly.
- **Catch-up**, not punishment: help those behind (cheaper upgrades, more frequent offers) and do not take from
  those ahead. It feels far better.

## Inflation: the slow killer

In long games, wealth grows faster than things to buy. Remedies:

- **Sinks that scale**: repairs cost a share of an item's value.
- **Sinks people want**: decoration, naming a ship, rerolling a shop. The best sink feels like a treat.
- **Several currencies**, each with its own job. Add a second one only when it creates a decision ("spend
  *now* or *permanently*?"), not to make things look rich.
- **Reset**: many small games solve inflation by ending. Each run starts from zero. It is the cheapest solution
  there is, and a major reason roguelites suit small teams.

::: tip 🎮 In the wild
In *Balatro* you earn interest on money you do not spend: $1 for each $5 held, up to a limit. One rule makes every
purchase a double decision: *is this joker worth its price **and** the interest I lose?* The cap keeps saving from
becoming the only strategy. Few games get this much tension from one line of rules.
:::

## The unspent potion

If testers finish with twelve unused potions, the economy is telling you something. Players hoard when they do
**not know whether there will be more**. Solutions: show the supply, let supplies refill at rest points, cap how
many can be carried, or let them expire. Scarcity should create decisions. Uncertain scarcity creates fear.

::: info 🔍 Through a lens: Economy
Schell asks how money is earned, what it can buy and why players want it, whether it is too easy or too hard to
get, and whether the choices around it are meaningful. Ask that for **every** resource, including time and
attention. They often turn out to be the scarcest.
:::

::: info 🤖 AI note
Describe your economy as a list of flows and ask for a small simulation script with three simple players: one
who spends everything at once, one who saves, one who buys at random. Compare their wealth after 30 minutes. If
the random player does as well as the saver, your choices do not matter. Check the script with a case you can
work out by hand.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A lemonade stand runs away, and is brought back"
  :actors="[
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 's', label: 'Stands', icon: '🍋' },
    { id: 'w', label: 'Wallet', icon: '💰' },
    { id: 'd', label: 'Designer', icon: '✏️' },
  ]"
  :steps="[
    { from: 's', to: 'w', label: '+10 per day', say: 'One lemonade stand earns ten coins a day. That is the faucet.' },
    { from: 'p', to: 's', label: 'buys stand no. 2 for 50', say: 'After five days you buy a second stand for fifty. This is positive feedback. Money makes money.' },
    { from: 's', to: 'w', label: '+20, then +40, then +80', kind: 'event', say: 'Each stand pays for the next one, faster every time. Day twenty is a flood of coins.' },
    { from: 'p', to: 'd', label: 'I just click buy', kind: 'error', say: 'The tester reports that they just click buy. The numbers are huge and there is no decision left.' },
    { from: 'd', to: 's', label: 'cost grows 15% per stand', say: 'Fix one. Each new stand costs fifteen percent more than the last. Growth slows, and players begin to calculate.' },
    { from: 'd', to: 'w', label: 'sink: lemons, price goes up', say: 'Fix two is a sink that scales. More stands need more lemons, and buying a lot of lemons raises their price.' },
    { from: 'p', to: 'p', label: 'one more, or better lemons?', kind: 'self', say: 'Now there is a real question. Another stand, or a better recipe that uses fewer lemons?' },
    { from: 'd', to: 'w', label: 'end: the summer has 30 days', say: 'Fix three costs nothing. Summer ends after thirty days. The best defence against inflation is an ending.' },
    { from: 'p', to: 'd', label: 'next time I start with recipes', kind: 'res', say: 'The tester closes with a plan for next time. An economy that makes people plan is a healthy one.' },
  ]"
/>

## Try it

Draw the economy of a board or video game you know, with numbers. Find the biggest faucet and the sink players
like best. What would happen if you removed that sink?

## Common pitfalls

::: warning Currency because everyone has currency
If players never have to choose what to spend on, replace the money with direct rewards. You save a shop, a
balance sheet and a screen.
:::

::: warning Fixing wealth with taxes
Taking things away feels bad even when it is fair. Offer something worth buying before you introduce a tax.
:::

## Quiz

<Quiz :questions="[
  { q: 'Testers end the game with thousands of unused coins. What is missing?', options: ['A bigger faucet', 'Sinks they want to use', 'A second currency'], answer: 1, explain: 'Resources matter only when there is something worth buying. A second currency would double the problem.' },
  { q: 'What does strong positive feedback without a counterweight do?', options: ['It keeps matches close', 'The early leader pulls away and the outcome is decided early', 'It makes the game longer'], answer: 1, explain: 'Success feeds success. Add rising costs, scaling sinks or an end point.' },
  { q: 'Why do run-based games suit small teams, economically speaking?', options: ['Starting again resets inflation, so the economy only has to work for one run', 'They need no currency', 'Players do not notice imbalance'], answer: 0, explain: 'You have to balance thirty minutes, not three hundred hours.' },
]" />

## Key takeaways

- Draw **faucets, sinks, converters and traders**, with numbers.
- **Positive** feedback gives momentum and **negative** feedback keeps it close. You need both.
- Fight inflation with sinks that **scale** and sinks people **want**, or with an **ending**.
- Hoarding means that supply is uncertain. Make it predictable.
- An economy is healthy as long as "can I afford that?" is an interesting question.
