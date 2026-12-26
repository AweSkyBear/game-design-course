# Teaching without tutorials

> After this lesson you can teach a mechanic by building a situation, and plan a first five minutes that
> people do not want to leave.

## Why it matters

Players decide quickly. On PC storefronts a refund is often two clicks away, and on phones the next app is
one. Meanwhile, the first minutes are usually designed **last**, by people who can no longer remember not
knowing how to play. It is one of the highest-value places to spend a week.

## Teach with situations, not sentences

People remember what they **did**, not what they read. A good lesson in a game has four beats:

1. **Safe discovery.** A situation where the only sensible thing to do is the thing you want to teach.
   Failure costs nothing.
2. **Repeat with stakes.** The same action, and now it matters.
3. **Twist.** Combine it with something they already know, or turn it around.
4. **Mastery moment.** They use it without thinking, and it feels great.

This resembles the four-part structure (introduction, development, twist, conclusion) that Nintendo
designers have described for *Super Mario* levels. The video below explains it well.

### The locked room trick

Put the player in a small space where **exactly one new action** gets them out. They will find it in
seconds and feel clever. No text needed. *Portal* is a masterclass. For a long time you have only one half
of the portal gun, so you understand entrances before you get to make exits.

## A text budget

Some words are fine. Give yourself a limit, for example **at most eight words at a time, at the moment they
are needed, next to the thing they describe**.

| Instead of | Try |
| --- | --- |
| A page of controls at the start | One button icon above the ledge, the first time |
| "Press X to dash. Dashing makes you invulnerable for 0.3 s and…" | "X: dash", in front of a gap. Teach invulnerability later, with an arrow trap |
| A pop-up that stops play | A sign in the world that you can walk past |
| "Are you sure you want to skip the tutorial?" | A first level that experts can run through in 20 seconds |

If people already know the conventions (left stick moves, right trigger shoots), use them. Being original
with controls has to earn its place.

## One new thing at a time

List every fact a player must know to enjoy minute ten. You will find about twenty. Now sort:

- **Must** know to do anything → first minute, by situation.
- **Useful** soon → when it first matters.
- **Nice** to know → let them discover it, or put it in a loading tip.

Most games try to teach the second group far too early.

## The first five minutes

A plan that suits many small games:

| Time | Goal |
| --- | --- |
| **0:00–0:10** | In control. No logos, no menus beyond "Play", no lore |
| **0:10–1:00** | The core verb works and feels good. First small win |
| **1:00–2:30** | The first real decision |
| **2:30–4:00** | A surprise: something the player did not expect the game to do |
| **4:00–5:00** | An open question that makes them want minute six |

*When does your game show what makes it special?* If the answer is "after about forty minutes", move it.

::: tip 🎮 In the wild
*Plants vs. Zombies* begins with **one** lane, **one** plant and one slow zombie. The full game is a
complicated strategy game with dozens of plants, and it introduces them one level at a time, mostly
wordlessly. Its designer, George Fan, explains the principles in the talk below, tested on the best
possible playtester: his mother.
:::

::: info 🔍 Through a lens: Accessibility
Schell's lens of this name is about how players *begin*, in the way you would look at a puzzle. How do
people know how to start? Does it resemble something they have seen? Does it draw them in and make them
want to touch it? Check your first screen with those three questions before you write a word of help text.
:::

::: info 🤖 AI note
Paste your tutorial text and ask: "Cut this to eight words per message. Then tell me which messages could be
replaced by a situation." It is good at cutting. It cannot tell you what confuses people, because it has read
your explanation. **A model that has seen the rules can never be a first-time player.** Only a stranger can.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Teaching a dash without a word"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'r', label: 'Rooms', icon: '🚪' },
    { id: 'p', label: 'New player', icon: '🙂' },
  ]"
  :steps="[
    { from: 'd', to: 'r', label: 'room 1: gap too wide to jump', say: 'Room one. The gap is slightly too wide to jump, and the drop is shallow. Falling only costs a moment.' },
    { from: 'p', to: 'r', label: 'jumps, falls short, climbs up', kind: 'event', say: 'The player jumps, falls short and climbs back up. Now they have a question. How do I get further?' },
    { from: 'r', to: 'p', label: 'icon: X', say: 'Only now does a small button icon appear above the gap. The answer arrives after the question.' },
    { from: 'p', to: 'r', label: 'X: whoosh, across', kind: 'res', say: 'They press it and fly across. Safe discovery, about eight seconds, one letter of text.' },
    { from: 'd', to: 'r', label: 'room 2: same gap, spikes below', say: 'Room two. The same gap, with spikes below. The same action, and now it counts.' },
    { from: 'p', to: 'r', label: 'dashes at once', kind: 'res', say: 'No icon this time. They dash without hesitating. That tells you the lesson has landed.' },
    { from: 'd', to: 'r', label: 'room 3: arrows cross the path', say: 'Room three is the twist. A stream of arrows crosses the corridor, and there is no gap at all.' },
    { from: 'p', to: 'r', label: 'dash THROUGH the arrows?', kind: 'event', say: 'They try the only tool they have, and pass straight through. They have discovered that a dash protects you, and they believe they found it themselves.' },
    { from: 'd', to: 'r', label: 'room 4: gap + arrows + coins', say: 'Room four brings it together, with coins drawing the ideal line through the air.' },
    { from: 'p', to: 'p', label: 'one smooth line', kind: 'self', say: 'Dash, land, dash. One smooth line. Under a minute, one letter of text, and they feel brilliant.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="fbzhHSexzpY" title="How I Got My Mom to Play Through Plants vs. Zombies" author="GDC Festival of Gaming" />

<VideoEmbed id="dBmIkEvEBtA" title="Super Mario 3D World's 4 Step Level Design" author="Game Maker's Toolkit" />

## Try it

Choose one mechanic and draw the four rooms (safe, stakes, twist, mastery) on four index cards. Show them to
someone without speaking, and ask what they think they should do in each.

## Common pitfalls

::: warning Explaining what you should fix
If you need three messages to explain a menu, the menu is the problem.
:::

::: warning The first level is the first one you built
It was made when you knew least about your game. Rebuild the opening near the end of production.
:::

## Quiz

<Quiz :questions="[
  { q: 'When is the best moment to show the button for a new action?', options: ['On the loading screen', 'Right after the player has run into the problem it solves', 'In a list of all controls at the start'], answer: 1, explain: 'A question first and then the answer. Information sticks when it solves a problem you currently have.' },
  { q: 'How do you know that a lesson worked?', options: ['The player closed the message', 'The player uses the action without a prompt when it is needed', 'The player says they understood'], answer: 1, explain: 'Watch behaviour. The second situation, without help, is the test.' },
  { q: 'Your game becomes special after about forty minutes. What should you do?', options: ['Say so on the store page', 'Lengthen the tutorial', 'Bring that moment, or a small version of it, into the first minutes'], answer: 2, explain: 'Most people will not get to minute forty. Show early what makes the game worth their time.' },
]" />

## Key takeaways

- Teach with **situations**: safe discovery, stakes, twist, mastery.
- **Question first, then the button.** Keep to a text budget.
- One new thing at a time, and only when it is needed.
- Within five minutes: control, a win, a decision, a surprise, an open question.
- Build the opening **late**, and test it only on people who have never seen the game.
