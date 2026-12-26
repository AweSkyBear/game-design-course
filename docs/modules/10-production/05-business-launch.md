# Business models, launch & after

> After this lesson you can choose a business model that fits your design, plan a launch backwards from the day, and use the time after it well.

## Why it matters

How a game earns money changes **what you design**. Someone selling a finished game wants you to be satisfied. Someone selling lives wants you to run short of them. So the
decision belongs at the start and not in the last month. And it is fine if your aim is not money at all. Then say so, and plan accordingly.

::: warning No financial or legal advice
This lesson shows how designers think about this subject. For contracts, taxes and company matters, ask professionals. Figures date from late 2025 and 2026 and will change.
:::

## Models and what they do to the design

| Model | Suits | The design has to… | Risk |
| --- | --- | --- | --- |
| **One-off purchase** | Most small and medium PC and console games | Convince before the purchase: trailer, demo, reviews | You have to be found |
| **Purchase + expansion** | Games with replay value | Have a complete main part | Feels cut out if it was missing |
| **Early access** | Systemic games with repeated runs | Be good **from day one**, and stay open to change | Fatigue, a second launch |
| **Free + cosmetics** | Games with very large, social player bases | Produce new things constantly | Needs scale, hardly suits small teams |
| **Free + advertising** | Very short mobile games | Have natural breaks | Spoils mood, needs a mass audience |
| **Subscription / platform deal** | Medium games with a name | Fit someone else's catalogue | Depends on one partner |
| **Free, for love** | First works, art, learning | Nothing. Freedom! | You pay with time |

For the first two or three games of a small team, **a finished game at a fair price** is nearly always the sensible choice. It is also the most honest: you pay once and get
everything. On loot boxes, confusing currencies and other patterns to avoid, see [Accessibility & ethical design](/modules/04-players/04-accessibility-ethics).

### Price

Price is also a message. Compare with similar games in **length, polish and reputation**, not only in genre. Too cheap can raise doubts, and leaves no room for sales. Remember: the shop's share (often 30%), tax and discounts come off. Of 10 euros in the shop, often only about half reaches you.

## The reality of the market

By one count, close to 21,000 new games appeared on Steam in 2025. Most of them sell very little. That is no reason to give up, but it is a reason to **keep costs small**, to **have your own hook** and to **start early** with being visible.

**Marketing does not begin after the game, it begins with the idea.** If you cannot say in one sentence why somebody should tell a friend about it, no advertising will help.

## The store page is a level

It has a player (hurried, sceptical), a goal (a click on *wishlist*) and five seconds:

1. **Capsule image**: readable at stamp size. Shows the *genre and mood*.
2. **Trailer**: play from the first second. No logos, no text on black.
3. **First short sentence**: anchor and hook.
4. **Screenshots**: four different *situations*, with the interface visible.
5. **Tags** that match, so that the right people see it.

Test it the same way: show it for five seconds, cover it: "What do you do in this game?"

## A year, planned backwards

| When | What |
| --- | --- |
| **−12 to −9 months** | Store page online as soon as the look is settled. Collect wishlists |
| **−9 to −3** | Regular, *small* signs of life: GIFs, a jam version, conversations with people who like the genre |
| **−6 to −2** | A **demo** (short, polished, ending on an open question). Festivals such as Steam Next Fest |
| **−2 to −1** | Keys for press and streamers, with a clear, short letter |
| **0** | Launch. Everyone available. No new features that week |
| **+1 to +14 days** | Fix bugs, reply kindly, read reviews **by topic** |
| **+1 month** | Retrospective. Decide on updates |

**Wishlists** are an indicator and not a guarantee. According to analyses by GameDiscoverCo, games released between September 2024 and September 2025 with more than 25,000 wishlists sold a median of roughly 0.15 copies per wishlist in the first week, with very large differences. Use such figures for rough planning and not for hope.

## After the launch

- **Good and bad reviews**: treat them like a playtest. Which *observation* repeats itself?
- **Updates**: bugs first, then convenience, then content. Stop when it is good, and say so.
- **Retrospective**: five things that went well, five that did not, and what you will do differently. Publish it if you like. Others are learning from it.
- **Take a break.** Plan it before launch, as a fixed date.

Most studios that last did not live from one hit but from **several finished games with small budgets**. Jake Birkett tells the story of this path in the talk below. It is among the most encouraging and most sober talks there are on the subject.

::: tip 🎮 In the wild
*Among Us* was released in 2018 and hardly noticed. It became a worldwide phenomenon only two years later, when streamers discovered it. That is luck. But the team was still there, the game was still running, and it was easy to explain and wonderful to watch. You cannot plan for luck. You can remain findable.
:::

::: info 🔍 Through a lens: Profit
Schell devotes a whole chapter to money, because designers who do not understand it leave the decisions to others. His questions go: where does the money go, how much does it cost to make, and to sell, how many copies are needed, how hard is it to get into this market? Write these figures down. Three lines are enough to rule out surprises.
:::

::: info 🤖 AI note
Helpful for drafts of store texts in several languages (have native speakers check them), for sorting many reviews by topic, for lists of possible contacts to verify. Not for made-up reviews or automated mass messages: that is deception, breaks platform rules, and streamers recognise it immediately. If your game contains AI-generated content that players see or hear, or your store page does, check the disclosure rules. See
[module 11](/modules/11-ai/04-in-game-rules).
:::

## ▶ Walkthrough

<SequencePlayer
  title="A small game on its way to its launch"
  :actors="[
    { id: 'y', label: 'You', icon: '🧑‍💻' },
    { id: 's', label: 'Store page', icon: '🏪' },
    { id: 'p', label: 'Players', icon: '👥' },
  ]"
  :steps="[
    { from: 'y', to: 's', label: '-10 months: page goes online', say: 'Ten months before launch the store page goes online. The game is only half finished, but its look is settled.' },
    { from: 's', to: 'p', label: 'GIF: a letter opens itself', kind: 'event', say: 'Each week, one small scene. The best shows a letter opening itself. It takes three seconds.' },
    { from: 'p', to: 's', label: '+400 wishlists in a day', kind: 'res', say: 'It brings four hundred wishlists in one day. The others bring five. That is information about what the hook is.' },
    { from: 'y', to: 's', label: 'letter GIF first in the trailer', say: 'So this scene moves to the beginning of the trailer.' },
    { from: 'y', to: 'p', label: '-3 months: demo, 20 minutes', say: 'Three months before launch there is a demo. Twenty minutes, polished, with an open question at the end.' },
    { from: 'p', to: 'y', label: 'can not read the handwriting', kind: 'error', say: 'Many write that they cannot read the handwriting. Painful, and a gift. Three months are enough for a readable font.' },
    { from: 'y', to: 's', label: 'day 0: nothing new, only watch', say: 'Launch day. Nothing new gets built in. Read, reply, fix bugs.' },
    { from: 'p', to: 's', label: 'reviews: lovely, short', kind: 'event', say: 'Reviews say lovely, but short.' },
    { from: 'y', to: 'y', label: 'short: complaint or longing?', kind: 'self', say: 'Is short a complaint or a longing? They read thirty of them. Most want more because they liked it.' },
    { from: 'y', to: 'p', label: '+6 weeks: 5 letters, free', kind: 'res', say: 'Six weeks later, after a holiday, five new letters appear, free of charge. Then the next game. What remains is experience, a community and a finished game.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="JmwbYl6f11c" title="How to Survive in Gamedev for Eleven Years Without a Hit" author="GDC Festival of Gaming" />

## Try it

Write the store page for your idea **before** the game exists: a sentence, three screenshots as sketches, five tags. Show it to three people for five seconds. Would they click?

## Common pitfalls

::: warning A business model added later
Installing a shop into a finished game design nearly always damages both. Decide before preproduction.
:::

::: warning Silence until the launch
"I don't want to show it until it's finished." Then no one is waiting when it is.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does the choice of business model belong at the start?', options: ['Because shops demand it', 'Because it influences what behaviour the design rewards', 'Because prices never change'], answer: 1, explain: 'Selling a finished game and selling shortcuts leads to different loops, rewards and difficulty.' },
  { q: 'What does an effective trailer show first?', options: ['Studio logos', 'The backstory', 'Actual play with the hook'], answer: 2, explain: 'You have a few seconds. Show what you do in the game and what is special about it.' },
  { q: 'Which strategy suits the first games of a small team best?', options: ['Several finished games on small budgets', 'One large game with everything on one card', 'Free to play with a shop'], answer: 0, explain: 'Each finished game builds up experience and an audience, and no single failure ends everything.' },
]" />

## Key takeaways

- The business model is a **design decision**. For small teams it is usually a finished game at a fair price.
- Marketing starts with the **hook**, and the store page goes online early.
- Treat the store page like a level and test it for **five seconds**.
- Plan **backwards** from launch, with a demo in the middle and holiday at the end.
- Several small finished games beat one large hope.
