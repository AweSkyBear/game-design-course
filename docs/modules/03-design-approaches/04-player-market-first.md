# Player-, market- & remix-first, and choosing

> After this lesson you can design from an audience or a gap without losing your own voice, and choose an
> approach on purpose for your next project.

## Why it matters

The approaches so far start with you. These start with **someone else**: the person who will play, or the
crowd that already likes something nearby. Used well, they save you from making a good game that nobody
was looking for. Used badly, they produce a copy of last year's hit, released next year.

## Player-first

Choose a **real, specific** person or situation and design for it.

- "My father, 71, plays patience every night and dislikes being timed."
- "Two friends who live apart and have twenty minutes on Sundays."
- "Nurses on a break, one hand, interrupted at any moment."

Each of these makes decisions for you. The nurse needs instant pause, one-hand controls and no
punishment for leaving. That is a design brief.

### The recipe

1. **Watch or interview three to five** people like that. Ask about the last time they played, not what
   they would like.
2. Write their **moment**: where, when, how long, with whom, in what mood.
3. List what they **love**, what they **avoid**, and what **gets in the way**.
4. Design the smallest game that fits the moment.
5. Test it **in** that moment, not in your office.

::: tip 🎮 In the wild
*Wordle* was made by Josh Wardle for his partner, who liked word games. One puzzle a day, no account, no
ads, the same word for everyone. Those choices suited one person's morning coffee, and turned out to suit
millions of others.
:::

## Market-aware

You look for a place where **people want something and little of it exists**. This is not cynical. It asks
who you are making it for, and how they would ever hear about it.

A small research pass (two or three evenings):

1. List **ten games** near your idea released in the last two or three years, including **failures**.
2. For each: price, number of reviews, release date, the first two lines of the description.
3. Read their **negative and mixed** reviews. Repeated complaints from people who *wanted* to love the
   game are openings.
4. Write the sentence: "People who like **X** but wish it were **Y** have nothing to play."

### Hook and anchor

A useful pair for small and medium games:

- **Anchor**: the familiar part that tells me *it's for me*. "A deckbuilder…"
- **Hook**: the strange part that makes me ask *how?* "…where the cards are poker hands and you cheat."

No anchor and people do not know what it is. No hook and they already own it.

::: warning Trends move faster than you
If a genre is hot today and your game takes two years, you will arrive with everyone else who noticed
today. Choose a space you would still like to be in if the trend ended tomorrow.
:::

## Remix-first

Take something that works and change it on purpose. Most games are remixes. The craft is in how much you
change and whether you understood the original.

| Move | Example question |
| --- | --- |
| **Swap the setting** | What if a city builder were a coral reef? |
| **Swap one rule** | What if you could see the enemy's next move? |
| **Cross two genres** | What if a dungeon crawler were also a shop? (*Moonlighting*) |
| **Take the minor part, make it the whole** | What if the inventory *were* the game? (*Backpack Hero*) |
| **Invert the role** | What if you were the dungeon? |
| **Compress** | What if a 40-hour genre took 20 minutes? |

When you cross two genres, make sure each one **changes** the other. In *Moonlighting*, what you bring back
from the dungeon is what you sell by day, so shopkeeping changes how you explore. Two games that merely
take turns are double the work for half the attention. The sibling course *Video Game Genres* goes deeper
into genre conventions and mash-ups.

**Remix, do not clone.** Rules and ideas can generally be reused. Someone's code, art, text, names and
overall look cannot. Beyond the law: if you cannot say in one sentence what yours adds, keep working.

## Choosing an approach

Two questions settle most cases. **What do you already have?** Start there. **What is your biggest risk?**
Use the approach that tests it early.

| You have… | Start with | Then check with |
| --- | --- | --- |
| A satisfying prototype | Mechanics or toy | Experience: what does it feel like? |
| A memory or a message | Experience or theme | Mechanics: what is the verb? |
| A great character | Story | Player: who wants to spend time with them? |
| A fascination with how things work | Systems | Toy: is it nice to poke? |
| A weekend | Constraint | Mechanics |
| A known audience | Player | Remix: what do they already love? |
| Rent to pay | Market-aware | Experience: why would *you* finish it? |

**Then switch on purpose.** Good projects usually use two or three approaches: a mechanic found by play, a
theme that explains it, an audience that shapes the edges. When you are stuck for more than a week, take
one step from another approach. Built a mechanic? Write the memory. Written a story? Build a toy.

::: info 🤖 AI note
Assistants are handy for the research pass (sorting reviews you collected into themes) and for generating
fifty remixes to react to. Two cautions. They **invent facts** about sales and release dates, so look up
every number yourself. And their genre mash-ups are the obvious ones that everyone else is getting too.
Treat an idea an assistant offers in its first ten as already taken.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Choosing, getting stuck, and switching"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'i', label: 'The idea', icon: '💡' },
    { id: 'p', label: 'Players', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 'i', label: 'have: love of old maps', say: 'The designer has a fascination with old hand-drawn maps, and nothing else. That suggests starting from theme.' },
    { from: 'd', to: 'i', label: 'theme: maps are opinions', say: 'A theme appears. Every map is an opinion. The person who draws it decides what matters.' },
    { from: 'i', to: 'd', label: 'stuck: nothing to do', kind: 'error', say: 'Two weeks later there are ten pages of lore and no game. This is the usual failure of theme-first.' },
    { from: 'd', to: 'i', label: 'switch: mechanics, one verb', say: 'So they switch approach on purpose. Mechanics-first. One verb: draw a line and declare it true.' },
    { from: 'i', to: 'd', label: 'draw a river, it exists', kind: 'res', say: 'A paper prototype. When you draw a river on the map, it exists in the world. Suddenly there is something to play with.' },
    { from: 'd', to: 'p', label: 'who is it for?', say: 'Now a third approach. Player-first. Who would enjoy this?' },
    { from: 'p', to: 'd', label: 'couples, sofa, 30 minutes', kind: 'res', say: 'Tests suggest couples on a sofa. One draws, the other walks through the world. Thirty minutes is about right.' },
    { from: 'd', to: 'p', label: 'anchor: co-op; hook: drawn world', say: 'And a market check. The anchor is a cosy co-op game. The hook is that one of you draws the world the other is walking through.' },
    { from: 'p', to: 'd', label: 'wait, how does that work?', kind: 'event', say: 'People ask how it works. That is the sound of a hook.' },
    { label: 'Theme + mechanic + audience', say: 'Three approaches, one game. The starting point mattered less than being willing to change it.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="QHHg99hwQGY" title="'Magic: the Gathering': 20 Years, 20 Lessons Learned" author="GDC Festival of Gaming" />

## Try it

Write the **anchor** and **hook** for three games you own. Then for your own idea. If your hook needs the
word "but" three times, it is not one yet.

## Common pitfalls

::: warning Designing for everybody
"Ages 8 to 80" means nobody's needs were chosen. Pick one person. Others will recognise themselves.
:::

::: warning Asking players what they want
They will describe a game they already know. Ask what they did, what annoyed them, and when they last
stopped playing something.
:::

## Quiz

<Quiz :questions="[
  { q: 'What does an anchor do in a pitch?', options: ['It makes people ask how it works', 'It tells the audience that the game is for them, through something familiar', 'It lists features'], answer: 1, explain: 'The anchor gives recognition and the hook gives curiosity. You need both.' },
  { q: 'When is a genre mash-up most likely to work?', options: ['When both genres are popular', 'When the player alternates between them', 'When each half changes how you play the other'], answer: 2, explain: 'If the halves do not affect each other, you are building two games and joining them with a menu.' },
  { q: 'You have ten pages of lore and nothing to play. What is a good next move?', options: ['Write the next ten pages', 'Switch approach and test one verb', 'Abandon the idea'], answer: 1, explain: 'The starting point has run dry, not necessarily the idea. Come at it from the mechanics side.' },
]" />

## Key takeaways

- **Player-first**: one specific person in one specific moment.
- **Market-aware**: study failures and mixed reviews. Find people who want X but Y.
- Pitch with a familiar **anchor** and a strange **hook**.
- **Remix** by changing a rule or a role, and make sure crossed genres affect each other.
- Start from what you have, test the biggest risk, and **switch approach when stuck**.
