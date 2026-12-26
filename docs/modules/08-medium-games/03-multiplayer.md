# Designing co-op & multiplayer

> After this lesson you can design play that truly needs several people, and recognise the risks that have nothing to do with code.

## Why it matters

Other people are the best content there is: endlessly varied, and they laugh back. Friends bring friends. At the same time, multiplayer multiplies work, and the most
common failure is not technical at all: **the lobby is empty**. This lesson is about design. For lag, prediction and servers, see the sibling course *Netcode Patterns for
Multiplayer Games*.

## First ask: why together?

What happens **between** players that could not happen between player and machine?

- **Helping**: "Wait, I'll pull you up!"
- **Talking**: sharing half a piece of information each
- **Reading**: guessing what the other person is thinking
- **Boasting, teasing, comparing**
- **Building something together**

If you do not have an answer, make a good single-player game.

## Forms, from cheap to expensive

| Form | Example | Effort | Population risk |
| --- | --- | --- | --- |
| **Asynchronous**: ghosts, scores, messages | Notes left in *Dark Souls* | Low | Low |
| **Same device** | Sofa co-op, passing the phone | Low to medium | None |
| **Online with friends**, 2–4 | *It Takes Two*, *Lethal Company* | High | Low: they bring their own friends |
| **Matchmaking with strangers** | Duels, arenas | Very high | **Very high** |
| **Persistent world** | MMO | Enormous | Very high |

For small and medium teams, the first three rows are the interesting ones. A game for strangers needs enough people **in each region, at each hour, at each skill level**. A
thousand players at the same time sounds like a lot, until you divide it by those three.

## Co-op: interdependence, not coexistence

Two people shooting at the same monsters are playing next to each other. Together begins where **one needs the other**. Tools:

- **Different abilities**: one freezes, one breaks.
- **Different information**: one sees the bomb, one has the manual (*Keep Talking and Nobody Explodes*).
- **Split tasks under pressure**: too many for one, tight for two.
- **Shared resources**: one battery for two lamps.
- **Rescue**: a mistake is a moment for the other and not the end.

### The problem of the strongest player

In open co-op games, often one person solves everything and gives orders. This is known as **quarterbacking**. Remedies: time pressure, secret or divided information, tasks that need
your own hands, or a limited way of communicating.

### The skill gap

Partners rarely have the same amount of experience. Give them **roles of different difficulty and equal importance**, and let mistakes be funny rather than fatal.

## Communication is a mechanic

Decide **how** people can talk: voice, text, pings, gestures, or not at all. Limits create new games:

::: tip 🎮 In the wild
In *Journey* you meet strangers and can only sing: short, long, loud. No names, no chat. That means nobody can insult you, and helping becomes the most
natural thing in the world. Many players remember the stranger for years. In *Lethal Company*, by contrast, voices fade with distance. A cry that suddenly breaks off is funnier and
scarier than any effect.
:::

## Competition

If you play against each other:

- **Hidden information or simultaneous choices** produce mind games.
- **Short rounds** make losing bearable. Three minutes are easy to forgive.
- **Losers need to see why.** Otherwise they blame luck, or cheating.
- **Free-for-all with three or more** tends towards ganging up on the leader. Plan for this, or play in teams.

## People at their worst

Design shapes behaviour. **Do not give strangers tools you would not want used against you.** Prefer pings to free text, restrict friendly fire, reward helping, make blocking and reporting easy to find, and make
leaving free of penalties in casual play. If you offer open chat or voice, plan moderation from day one. It costs money for as long as the servers run, and in many countries it brings legal duties, particularly
towards children.

## The game must also work with fewer people

What happens if there is one person online? If somebody leaves in the middle? Answers to have ready: bots, a solo mode, joining at any time, a friend pass (only one of two needs to buy the game, as with *It Takes
Two*).

::: info 🔍 Through a lens: Community
Schell thinks of community as something you can design for: give people a way to talk, something worth talking about, reasons to need one another, and something to own or build in common. Ask yourself what players would do together
*outside* the game, for example collecting solutions or making up challenges, and make that easier.
:::

::: info 🤖 AI note
Bots can fill empty lobbies and reveal whether a map is balanced. Say **openly** that they are bots. Players who find out for themselves feel cheated, and for AI systems that interact with people, there are transparency duties in the EU.
For test games between friends, a bot does not replace people: it never laughs at the wrong moment.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Half the information each"
  :actors="[
    { id: 'a', label: 'Mia: map', icon: '🗺️' },
    { id: 'g', label: 'Game', icon: '🏚️' },
    { id: 'b', label: 'Jon: inside', icon: '🔦' },
  ]"
  :steps="[
    { from: 'g', to: 'a', label: 'shows map, but no traps', say: 'Two players, one haunted house. Mia sits outside and sees the map. She does not see the traps.' },
    { from: 'g', to: 'b', label: 'shows traps, but no map', say: 'Jon is inside. He sees the traps with his torch, and has no idea where he is.' },
    { from: 'b', to: 'a', label: 'there is a room with a piano!', kind: 'event', say: 'Neither can make progress alone. Jon has to describe what he sees. There is a piano here.' },
    { from: 'a', to: 'b', label: 'I have 2 pianos. windows?', say: 'Mia has two rooms with pianos on her map. She has to ask the right question.' },
    { from: 'b', to: 'a', label: 'one, broken. hurry!', kind: 'event', say: 'One window, broken, and something is coming. Jon starts to talk faster.' },
    { from: 'a', to: 'b', label: 'left! no, YOUR left!', kind: 'error', say: 'Left. No, your left. This sentence is in no script. It is the best content in the game, and it was free.' },
    { from: 'b', to: 'g', label: 'runs right, into a wardrobe', kind: 'error', say: 'Jon runs to the right and ends up in a wardrobe. The mistake costs ten seconds and not the game.' },
    { from: 'g', to: 'b', label: 'wardrobe has a back door', kind: 'res', say: 'The wardrobe has a back door. Mistakes lead to new situations and not to a black screen.' },
    { from: 'a', to: 'a', label: 'laughs, draws it in', kind: 'self', say: 'Mia laughs and draws the back door on the map. Next time they will know.' },
    { label: 'Swap roles, play again', say: 'They swap roles and start again. The house is the same. The conversation is completely new.' },
  ]"
/>

## Try it

Take an ordinary single-player game, such as *Tetris*, and make it a game for two in which **neither can manage without the other**. Write three variants: different abilities, different information, shared resource. Try one with someone today, with
paper if need be.

## Common pitfalls

::: warning Adding multiplayer later
It touches every system: pausing, saving, difficulty, story, interface. Decide it in the first month, one way or the other.
:::

::: warning Testing only with friends
Your friends know each other and forgive a lot. Test with two people who have just met.
:::

## Quiz

<Quiz :questions="[
  { q: 'What turns coexistence into cooperation?', options: ['More enemies', 'One player has something the other needs', 'A shared score'], answer: 1, explain: 'Interdependence, through ability, information or resources, makes people talk and act together.' },
  { q: 'Why is a co-op game for friends less risky for a small team than matchmaking?', options: ['Players bring their own partners, so you need no crowd online', 'It needs no network code', 'Friends do not complain'], answer: 0, explain: 'Matchmaking needs enough people per region, time of day and skill level. A group of friends needs only itself.' },
  { q: 'One player gives all the orders and the others are bored. What helps?', options: ['Longer rounds', 'Less information for everyone', 'Divided information and time pressure'], answer: 2, explain: 'If nobody has the full picture and there is no time to discuss everything, each person has to decide for themselves.' },
]" />

## Key takeaways

- Ask first what can happen only **between people**.
- For small and medium teams: **asynchronous, same device, or friends**. Be careful with matchmaking.
- Co-op means **interdependence** through ability, information or resources.
- Treat communication as a mechanic. Limits create character.
- Plan for absence, for leaving and for bad behaviour from the start.
