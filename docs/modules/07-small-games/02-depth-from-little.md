# Depth & replay from very little

> After this lesson you can make a game last by multiplying a few parts, and know when a game should simply end.

## Why it matters

Players go through content faster than you can make it. A level that takes you a week is played in four minutes. You cannot win that race. But
you can choose another: make parts that **combine**.

## Five multipliers

### 1. Combination

Ten items, of which you hold three: 120 combinations. Thirty items, hold five: over 142,000. Most of these are dull, but you did not have
to build them one at a time. Conditions:

- Each part changes **how** you play and not only how strong you are.
- Parts **refer** to each other: "each fire effect heals you", "copies the item on its right".
- Some combinations are **absurdly good**. Finding them is the content.

### 2. Runs

A game that starts over from zero (roguelike or roguelite) gives you variety, learning and a fresh economy. What a run needs:

- **Early differences**: by minute three it should feel unlike the last one.
- **A curve of its own**: beginning, crisis, finale.
- **A defeat you learn from**: "Next time I'll…"
- **A length that suits a sitting**. When a run ends, "one more?" has to be possible.

### 3. Mastery

A skill that can always be refined. Scores, times, fewer moves. Costs almost no content, and demands excellent controls and **instant** restarts.

### 4. Shared puzzles

Everyone gets the **same** challenge, once a day. It creates a reason to talk and a natural stop. *Wordle* showed what it can do. The cost is a
good generator, or a large supply.

### 5. Self-set goals

Building, arranging, colouring, finding out. If the toy is good, players bring their own goals. It works best if they can **show** the result.

**Choose one or two.** All five at once is a medium-sized project.

## More from every part

- **One place, several uses.** By day a market, at night a chase.
- **Reverse it.** The mechanic of the first half works backwards in the second.
- **Take something away.** The level without the jump button.
- **Change the goal and not the room.** Get out. Keep someone in. Touch nothing.

## Or: just end

Replay value is not an obligation. A **complete** two-hour game that people remember for years is a good result. Not everything needs a daily challenge.
If the strength of your idea is a *story* or a *surprise*, protect it and stop while it is good.

A question to help you decide: *do players want to do this **again**, or tell someone **about** it?* The first wants multipliers. The second wants an ending.

::: tip 🎮 In the wild
*Balatro* builds on something everybody already knows, poker hands, and multiplies it. You modify the cards, the hands and the scoring rules. The 150
jokers are short sentences ("+4 multiplier if your hand contains a pair"), and yet each changes what you look for. No characters, no levels, no
animation-heavy scenes. The interplay is the content.
:::

::: info 🔍 Through a lens: Elegance
Schell's question about how many purposes each element serves is a production plan for small teams. An element with three purposes saves two
others. Ask it for each entry in your "should" list, and for the ones with a single purpose, ask who else could take over the job.
:::

::: info 🤖 AI note
Combinatorial design is where simulation shines: 30 items, thousands of random builds, sorted by result. It finds the infinite combo before your players
do. When you ask for *new* items, set strict conditions: "one sentence, refers to at least one existing item, no plain number increase". Throw away nine
of ten. And decide yourself which of the broken combinations are bugs and which are the reason to play.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Ten cards become a game with a hundred openings"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'c', label: 'Cards', icon: '🃏' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 'c', label: '10 cards: +1, +2, +3 ...', say: 'Version one has ten cards that only differ in strength. Plus one, plus two, plus three.' },
    { from: 'p', to: 'c', label: 'always takes the highest', kind: 'error', say: 'Players always take the highest. Ten cards, one strategy. Making a hundred of them would not change that.' },
    { from: 'd', to: 'c', label: 'each card changes a rule', say: 'New approach. Each card changes a rule and none merely adds. Draw two, discard one. The lowest card counts double.' },
    { from: 'd', to: 'c', label: 'cards refer to each other', say: 'And they refer to each other. When you discard, gain a point.' },
    { from: 'p', to: 'p', label: 'draw 2 + discard 1 + points...', kind: 'self', say: 'The player looks at three cards and you can see them thinking. If I draw two and discard one, and discarding gives points...' },
    { from: 'p', to: 'c', label: 'a small engine runs', kind: 'event', say: 'They have built a small engine. Nobody planned this particular one.' },
    { from: 'd', to: 'c', label: 'offer 3 random, pick 1', say: 'Now runs. In each round three random cards are offered and you take one. You can hope for the engine, but not order it.' },
    { from: 'p', to: 'p', label: 'no discard card today: adapt', kind: 'self', say: 'The next run is different. No discard card in sight. They have to find another plan with what is there.' },
    { from: 'p', to: 'd', label: '4th run: just one more', kind: 'res', say: 'In the test they start a fourth run without being asked. Still only ten cards. That is depth from very little.' },
  ]"
/>

## Try it

Write ten cards for a tiny game, each in one sentence. At least five must **refer** to another card. Now look for the strongest combination of
three. Do you find it at once? Then someone else will as well. Is it fun *anyway*?

## Common pitfalls

::: warning Random is not the same as varied
A thousand generated rooms that all play the same way feel like one. Variety has to change **decisions**, not only positions.
:::

::: warning Unlocks as a substitute for depth
If run ten is only more interesting than run one because of unlocked things, the depth is in the unlocking and will run out. Test the game with everything
unlocked: is it still good?
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes combinations interesting?', options: ['Large numbers of items', 'Items that change rules and refer to each other', 'Rare items'], answer: 1, explain: 'If parts only add up, the highest number wins. When they change how you play, the interplay becomes the content.' },
  { q: 'How do you recognise real depth in a run-based game?', options: ['There is a lot to unlock', 'Runs are long', 'It stays interesting with everything unlocked'], answer: 2, explain: 'Unlocks run out. Interplay remains.' },
  { q: 'When should a small game do without replay value?', options: ['Never', 'When its strength is a story or a surprise you want to tell others about', 'When it is cheap'], answer: 1, explain: 'A good ending can be worth more than endless repetition.' },
]" />

## Key takeaways

- Five multipliers: **combination, runs, mastery, shared puzzles, self-set goals**. Choose one or two.
- Parts should change **rules and decisions** and refer to each other.
- Use places, mechanics and goals several times.
- Test with everything unlocked.
- **Ending well** is a legitimate choice.
