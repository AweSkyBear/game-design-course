# Accessibility & ethical design

> After this lesson you can remove the most common barriers cheaply, and tell a persuasive design from a
> manipulative one.

## Why it matters

Two questions, one attitude. **Who can't get in?** And **how do we treat the people who do?** Both are easier
to answer in the design phase than after launch. Rebuilding a colour-coded puzzle game two weeks before
release is a nightmare. Deciding on day one that colour never carries information alone costs nothing.

## Accessibility: the cheap, high-value list

A large share of players has some impairment, permanent or temporary: a broken wrist, a bright train, a baby
asleep on one arm. The following helps most and costs little **if you plan it early**.

| Area | Do this first |
| --- | --- |
| **Vision** | Large text, or a text-size option. Strong contrast. **Never colour alone**: add shape, icon or pattern |
| **Hearing** | Subtitles on by default, with speaker names. A visual sign for every sound that matters |
| **Motor** | Remappable controls. A toggle instead of holding. No mandatory button mashing. Pause anywhere |
| **Cognitive** | A reminder of the current goal. Consistent icons. Let players re-read text. Timers optional |
| **Comfort** | Turn off screen shake and flashing. Camera sensitivity. Content notes where needed |

For more, see the free [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com), sorted by
how much work each item needs.

### Decide what the challenge is

Accessibility does not mean removing difficulty. Ask: **which difficulty is the game, and which is just in the
way?** In a rhythm game, timing is the game. Reading small grey text on a light grey background is not.
Remove every barrier that is not the challenge. Then offer options for the challenge itself.

::: tip 🎮 In the wild
*The Last of Us Part II* shipped with more than 60 accessibility settings, and blind players have finished
it. That took a large team. *Celeste*'s Assist Mode came from a tiny one: game speed, infinite stamina,
invincibility, and a short friendly text that does not talk down to anyone. Start with that spirit.
:::

## Ethics: persuasion and manipulation

All design influences people. A simple test separates the two:

> **Would the player still agree if you explained to them exactly what you are doing and why?**

"We put a light on the door so you would look there": fine. "We hide the real price behind three currencies so
you do not notice what you spend": not fine.

### Patterns to recognise, and avoid

| Pattern | What it exploits |
| --- | --- |
| **Fear of missing out**: rewards that disappear for ever | Loss aversion |
| **Streaks that punish a day off** | Guilt |
| **Confusing currencies**: 500 gems cost €4.99, the item costs 620 | Obscured price |
| **Loot boxes for money** | Gambling-like reward schedules |
| **Pay to remove a pain we created** | Manufactured frustration |
| **Guilt**: "Your pet will be sad if you leave!" | Empathy, especially children's |
| **Near-miss effects** that fake "almost!" | Misread chances |

Regulators are paying attention. In March 2025 the EU's consumer-protection network published principles for
in-game currencies that ask for real-world prices to be shown and for currency mixes that hide costs to be
avoided, and in 2026 it opened a coordinated action against several game companies over such practices. Rules
differ between countries and change often, so **check the current rules in each market**, especially if
children may play.

### Better versions of the same goals

- Want players to **come back**? End sessions on an open question, not with a threat. Let missed rewards be
  caught up on.
- Want **revenue**? Sell a finished game, an expansion, or cosmetics with clear prices.
- Want **attachment**? Let the pet be glad to see you, and fine without you.
- Want **long sessions**? Offer good stopping points. People return to games that let them go.

::: info 🔍 Through a lens: Responsibility
Schell ends his book by asking designers to think about the effect of their games: does this one help people,
and how? Small teams have an advantage here. Nobody can force a quarterly target on you. Write down one line
you will not cross **before** you need the money.
:::

::: info 🤖 AI note
An assistant can go through a screen description against the table above and find missing cues, or check whether
wording puts pressure on the player. It is a decent first filter. It does not replace testing with disabled
players, who will show you barriers nobody has written down. And if your game **uses** AI characters, there are
additional duties, especially with children. See [module 11](/modules/11-ai/04-in-game-rules).
:::

## ▶ Walkthrough

<SequencePlayer
  title="Three barriers found, three cheap fixes"
  :actors="[
    { id: 'p', label: 'Testers', icon: '👥' },
    { id: 'g', label: 'Puzzle game', icon: '🧩' },
    { id: 'd', label: 'Designer', icon: '✏️' },
  ]"
  :steps="[
    { from: 'g', to: 'p', label: 'match red to red, green to green', say: 'A calm matching puzzle. Red pieces go with red, green with green.' },
    { from: 'p', to: 'g', label: 'they look the same to me', kind: 'error', say: 'One tester has red-green colour blindness, which affects roughly one in twelve men of northern European descent. For them the game is a guess.' },
    { from: 'd', to: 'g', label: 'each colour gets a shape', say: 'The fix is a shape for every colour. Now it works in black and white too, and everyone reads it faster.' },
    { from: 'g', to: 'p', label: 'hold the button for 3 seconds', say: 'Next, clearing a row needs a long press.' },
    { from: 'p', to: 'g', label: 'my hand shakes', kind: 'error', say: 'A tester with a tremor keeps losing the hold. The long press was never the challenge.' },
    { from: 'd', to: 'g', label: 'option: tap to start, tap to end', say: 'So holding becomes a toggle in the settings. Half an hour of work.' },
    { from: 'g', to: 'p', label: 'chime = 5 seconds left', say: 'Third. A chime announces that time is running out.' },
    { from: 'p', to: 'g', label: 'plays muted on the train', kind: 'error', say: 'A tester with perfect hearing misses it, because they are on a train with the sound off.' },
    { from: 'd', to: 'g', label: 'border pulses as well', say: 'The border now pulses along with the chime. It helps deaf players, and everyone on a train.' },
    { from: 'p', to: 'd', label: 'puzzles are still hard. good!', kind: 'res', say: 'The puzzles are exactly as hard as before. Only the things in the way are gone.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="7L8vAGGitr8" title="How Game Designers Protect Players From Themselves" author="Game Maker's Toolkit" />

## Try it

Play any game for ten minutes with the **sound off**, then five minutes with **one hand**. Write down
everything you could not do. Mark which of these are "the game" and which are "in the way".

## Common pitfalls

::: warning "We'll add it at the end"
Text size, remapping and subtitles touch every screen. Later is many times more expensive, and usually
means never.
:::

::: warning "The data says it works"
A dark pattern nearly always improves a short-term number. Ask what it does to reviews, refunds and the next
game you release.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the most useful first question for accessibility?', options: ['How do we make the game easier?', 'Which difficulty is the game, and which is only in the way?', 'Which law applies?'], answer: 1, explain: 'It lets you remove barriers without weakening the challenge you meant to offer.' },
  { q: 'A shop sells 500 gems. The item you want costs 620. What is this?', options: ['A normal bundle', 'A design that hides the price and pushes you to buy more than you need', 'An accessibility problem'], answer: 1, explain: 'The mismatch and the extra currency obscure the real price. The 2025 EU principles speak against exactly this kind of practice.' },
  { q: 'Which test separates persuasion from manipulation?', options: ['Does it raise retention?', 'Do other games do it?', 'Would the player still agree if we explained it openly?'], answer: 2, explain: 'Honest influence survives being explained. Manipulation depends on not being noticed.' },
]" />

## Key takeaways

- Plan early: **never colour alone, subtitles, remapping, toggles, text size, no forced shake**.
- Remove what is **in the way** and keep what **is the game**.
- Use the honesty test: **would they agree if you explained it?**
- Bring players back with curiosity, not guilt or threats.
- Rules on virtual currency and loot boxes are tightening. Check them for each market.
