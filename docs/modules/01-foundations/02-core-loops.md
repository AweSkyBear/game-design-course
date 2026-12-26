# Core loops

> After this lesson you can draw the loop at the heart of any game, at three time scales, and find
> the link that is broken when players stop caring.

## Why it matters

A film shows you something new every minute. A game asks you to do *the same few things* hundreds of
times. If that repeated activity is not satisfying, no amount of story or art will save it. If it is
satisfying, players forgive a great deal.

That repeated activity is the **core loop**. It is the first thing to design, the first thing to
prototype, and the first thing to check when a game feels flat.

## Anatomy of a loop

Nearly all core loops have four links:

1. **Act**: the player does the main thing (fights, places, matches, talks).
2. **Get something**: resources, information, progress, a change in the world.
3. **Grow or change**: they spend it and become more capable, or their situation changes.
4. **New goal**: the change makes a new or harder challenge possible, which calls for more action.

```
        ┌──────────► ACT ──────────┐
        │                          ▼
    NEW GOAL                 GET SOMETHING
        ▲                          │
        └────── GROW / CHANGE ◄────┘
```

The fourth link is the one beginners forget. If growing does not open anything up, the reward is a
number going up, and players eventually notice.

## Three loops, nested

Games run on several clocks at once:

| Loop | Lasts | *Hades* | A farming game |
| --- | --- | --- | --- |
| **Moment** | Seconds | Dash, strike, dodge | Water a plant |
| **Session** | Minutes to an hour | One escape attempt | One day |
| **Long-term** | Hours to weeks | Relationships, permanent upgrades, story | Seasons, a restored farm |

Each loop feeds the next. A good moment loop makes the session pleasant. A good session loop ends
with a reason to start another. The long-term loop is why someone comes back tomorrow.

**Design them from the inside out.** If the moment loop is dull, a long-term loop only makes people do
something dull for longer. This is the trap of adding daily rewards to a weak game.

::: tip Small games can stop at two
A twenty-minute game needs a great moment loop and one session arc. Most small projects do not need
levels, unlocks and achievements, and adding them is how small projects stop being small.
:::

## Good loops contain decisions

Compare two loops for a mining game:

- *Dig → get ore → buy a better pick → dig faster.*
- *Dig → get ore → **go deeper with low air, or go up and sell?** → buy a pick **or** a bigger tank → dig
  somewhere new.*

The first is a treadmill. The second has the same parts, and a decision each time round. When you draw
your loop, mark each decision with a star. No stars means you are drawing a chore.

## When a loop breaks

| Symptom in playtests | Likely broken link | Try |
| --- | --- | --- |
| "It's fine, but I don't know why I'm doing it" | New goal | Show what the next upgrade makes possible |
| "I have loads of coins, nothing to buy" | Grow or change | Add things worth wanting, or lower income |
| "It gets repetitive" | Act | New situations that use the same verbs differently |
| "I skipped the fights" | Get something | The reward is not worth the effort or risk |
| "I stopped, I had a good place to stop" | Session to long-term | End the session with an open question |

::: info 🔍 Through a lens: Goals
Schell advises that goals be concrete, achievable and rewarding. At any moment your player should be
able to name a goal for the next few seconds, for this session, and for the whole game. If a tester
hesitates on one of the three, you know which loop to repair.
:::

::: info 🤖 AI note
Describe your loop in four lines and ask an assistant to "play it" for twenty turns, printing the
state of all resources each turn and the choice it made. It cannot tell you if it is fun. It will very
quickly show you that by turn nine there is nothing left to buy.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One turn around a survivors-like loop"
  :actors="[
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'w', label: 'Monsters', icon: '👾' },
    { id: 'g', label: 'XP gems', icon: '💎' },
    { id: 'u', label: 'Level-up', icon: '⬆️' },
  ]"
  :steps="[
    { from: 'p', to: 'w', label: 'move; weapons fire alone', say: 'Act. In games like Vampire Survivors the only constant input is movement. Weapons fire by themselves.' },
    { from: 'w', to: 'g', label: 'dies, drops a gem', kind: 'event', say: 'Get something. A monster falls and leaves a gem on the ground. It does not fly to you.' },
    { from: 'p', to: 'g', label: 'is it safe to grab that?', say: 'Here is a decision inside the moment loop. The gem you want is on the wrong side of a crowd.' },
    { from: 'g', to: 'u', label: 'bar fills', kind: 'res', say: 'Enough gems fill the bar. The interruption is a reward in itself.' },
    { from: 'u', to: 'p', label: 'pick 1 of 3', say: 'Grow. Choose one of three upgrades. A second decision, slower and more strategic than the first.' },
    { from: 'p', to: 'p', label: 'my build is changing', kind: 'self', say: 'The choice does more than add power. It changes how you want to move, so the next minute plays differently.' },
    { from: 'w', to: 'p', label: 'bigger crowd arrives', kind: 'error', say: 'New goal. The monsters scale up at the same time, so your new power is needed at once.' },
    { label: 'Seconds loop → 30-minute run', say: 'Repeat that for half an hour and the small loops add up to a session with a clear ending.' },
    { from: 'p', to: 'u', label: 'spend gold on permanent unlocks', kind: 'event', say: 'Between runs, gold buys lasting upgrades. That is the long-term loop, and the reason for one more run.' },
  ]"
/>

## Try it

Draw the moment, session and long-term loops of a game you play now. Star every decision. Then remove
one link from the moment loop and write down what would go wrong within ten minutes of play.

## Common pitfalls

::: warning Designing the outer loop first
Battle passes, unlock trees and daily quests are easy to draw and feel like progress. They multiply
the value of the moment loop. If that is close to zero, so is the result.
:::

::: warning A loop with no brake
If success makes the next success easier with no counterweight, the first ten minutes decide
everything. Let challenge grow too. More on this in [Game economies](/modules/05-systems/01-economies).
:::

## Quiz

<Quiz :questions="[
  { q: 'Players collect plenty of coins but say they do not care about them. Which link is broken?', options: ['Act', 'Grow or change, and the new goal it should open', 'The moment-to-moment controls'], answer: 1, explain: 'The reward does not lead anywhere. Coins matter only when what they buy opens up something the player wants.' },
  { q: 'Which loop should you prototype first?', options: ['The long-term loop, because it retains players', 'The session loop', 'The moment loop'], answer: 2, explain: 'Everything else multiplies it. If the few seconds of basic action are dull, longer loops only repeat the dullness.' },
  { q: 'What turns a treadmill into a loop worth repeating?', options: ['Bigger numbers', 'A real decision each time round', 'More resource types'], answer: 1, explain: 'Decisions make each pass different. More resources without decisions are just more bookkeeping.' },
]" />

## Key takeaways

- The core loop is **act → get something → grow or change → new goal**.
- Games nest a **moment**, **session** and **long-term** loop. Design from the inside out.
- Star the decisions. A loop without any is a chore.
- Use symptoms from playtests to find the broken link before adding features.
