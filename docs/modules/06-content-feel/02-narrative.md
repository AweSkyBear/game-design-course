# Narrative design

> After this lesson you can choose how your story reaches the player, keep branching affordable, and let places and
> actions do much of the talking.

## Why it matters

Players do not remember plots. They remember moments: a name on a grave, a character who recalled something small, the choice
they still are not sure about. Narrative design means building the conditions for such moments. It is related to writing, and
not the same thing.

## Three carriers of story

| Carrier | How it works | Cost | Strength |
| --- | --- | --- | --- |
| **Embedded** | Written in advance: scenes, dialogue, letters | High per minute | Control, precision |
| **Environmental** | The place shows what happened | Low to medium | Curiosity, player's own conclusions |
| **Emergent** | Rules create events and players connect them | Low per minute, high at the start | Every player has their own |

Strong small games choose **one as the main carrier**, and use the others sparingly.

## Let them discover it

Compare:

- *A letter: "The famine was terrible. We ate everything, even the horse."*
- *An empty stable. A halter on the hook. In the kitchen, four bowls on the table and a large pot.*

In the second, players draw the conclusion themselves. That is why it hits harder. Ground rules:

- **Leave out the last step.** Show two facts and let the player connect them.
- **Show traces of actions**, not of moods. A barricaded door tells more than a dark corridor.
- **Contradict something.** The proud portrait above the bricked-up fireplace. Contradictions make people curious.
- Never hide **necessary** information there. Whoever misses it should lose depth and not the thread.

## Story through what you do

The strongest tool belongs to games alone: **the player is responsible**. If they press the button, the story is no longer
about someone else. So for each story beat, ask first: *can the player do this, instead of watching it?*

And check for contradictions between action and story. If the story says "hurry!" and the game rewards searching every
corner, the player believes the **game**.

## Characters on a small budget

- **One want, one habit, one contradiction.** The ferryman wants peace, counts everything aloud, and cannot swim.
- **Let them react to the player.** A remark on something you *just did* brings a character to life better than a page of
  background.
- **Barks**: short lines without a cutscene. Write many, keep them brief, and give them conditions.
- **Vary the voice.** Cover the names in your script. Can you still tell who is speaking?

::: tip 🎮 In the wild
In *Hades*, characters comment on which weapon you carried, who defeated you, and what you gave to someone earlier. Behind this
is no branching tree but a large pool of short conversations with **conditions and priorities**. The game picks the most fitting
one you have not heard. Death, the moment of frustration, becomes a delivery of new story. The video below shows how the system
works.
:::

## Branching without ruin

Three real decisions with two options each give eight endings if everything stays separate. Ten give over a thousand. So nobody
does that. Proven shapes:

```
String of pearls        Hub                       Pool with conditions
 A → (choice) → B        ┌ story 1 ┐               [lines] ──► chosen by
     → (choice) → C      ├ story 2 ┤ → finale               state, priority,
 same stations,          └ story 3 ┘                        not yet heard
 different colouring     any order
```

- **String of pearls**: branches come together again. The *meaning* is different, the places are the same.
- **Hub**: a few stories in any order. Feels free and stays countable.
- **Pool**: small pieces with conditions. Grows well, and suits repeated runs.

Remember choices in **variables** ("saved_dog = true") and mention them later in one line. One sentence, large effect.

## How much text?

People come to play. Guidelines to **test** and not to obey:

- One or two sentences at a time, then back to the player.
- Put the most important word at the end or the beginning, not in the middle.
- Read everything **aloud**. If you stumble, so will they.
- After the first draft, cut a third.

::: info 🔍 Through a lens: Story Machine
Schell calls games story machines: they produce series of events, and we make stories out of them. The more different results your
rules allow, the more stories. Ask your testers: *"What happened?"* If they tell it with "and then I…", the machine is running.
:::

::: info 🤖 AI note
Assistants are helpful for checking consistency ("does anyone know something in scene 4 that they only learn in scene 7?"), for
finding out if two characters sound the same, and for producing variants of barks that you then rewrite. Their raw prose tends to be
smooth and interchangeable: too many metaphors, everyone eloquent, no one petty. Characters live from the specific and the slightly
odd. Those come from you.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A room tells a story without a word"
  :actors="[
    { id: 'w', label: 'Writer', icon: '✏️' },
    { id: 'r', label: 'The room', icon: '🛏️' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'w', to: 'r', label: 'draft: a diary, 2 pages', kind: 'error', say: 'The first draft has a diary. Two pages on how the brothers fell out. Testers scroll through it in four seconds.' },
    { from: 'w', to: 'w', label: 'what are the facts?', kind: 'self', say: 'The writer strips it down to facts. Two brothers shared a room. They fell out. One left. The other hopes.' },
    { from: 'w', to: 'r', label: 'chalk line down the middle', say: 'Fact one, the quarrel. A chalk line runs across the floor, through the middle of the rug.' },
    { from: 'p', to: 'r', label: 'children? how sweet', kind: 'event', say: 'The player notices the line and smiles. Two children who divided their room.' },
    { from: 'w', to: 'r', label: 'left: empty, only nails', say: 'Fact two, one left. The left half is empty. Only the nails where pictures used to hang.' },
    { from: 'p', to: 'p', label: 'oh. he moved out', kind: 'self', say: 'The player puts it together. He moved out. They were not children any more.' },
    { from: 'w', to: 'r', label: 'right: two cups, one unused', say: 'Fact three, the hope. On the right a table with two cups. One is stained with tea. The other is clean, with dust in it.' },
    { from: 'p', to: 'r', label: 'the line is smudged at one spot', kind: 'event', say: 'And then they see that the chalk line is smudged in one place. Someone has walked across it, many times.' },
    { from: 'p', to: 'p', label: 'he goes over to look', kind: 'self', say: 'Nobody has said a word. The player tells the ending to themselves, and that is why it hurts.' },
    { from: 'p', to: 'w', label: 'I want to find the brother', kind: 'res', say: 'In the interview they say: I want to find the brother. Two pages of text could not do that. Four objects could.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="bwdYL0KFA_U" title="The System Behind Hades' Astounding Dialogue" author="People Make Games" />

## Try it

Tell this in one room with at most five objects and without any text: *"She said she would only be away for a week."* Describe your room
to someone and ask what happened there.

## Common pitfalls

::: warning The lecture at the start
Three minutes of history before the first step. Nobody cares about a kingdom they have not seen. Begin in the middle and explain when
someone would ask.
:::

::: warning Fake choices that show
Two answers, one identical reaction. If a choice only adds colour, give each answer at least **one sentence of its own**.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does environmental storytelling often work better than a letter?', options: ['It is always cheaper', 'Players draw the conclusion themselves', 'Players cannot miss it'], answer: 1, explain: 'A conclusion you reach yourself feels like a discovery. Because it can be missed, nothing essential should depend on it.' },
  { q: 'How do you keep branching affordable?', options: ['Let branches meet again and remember choices in small remarks', 'Write every ending in full', 'Remove all choices'], answer: 0, explain: 'The stations stay the same and the meaning changes. One line that remembers a choice does a great deal.' },
  { q: 'The story says hurry, the game rewards searching. What do players believe?', options: ['The story', 'The game', 'Neither'], answer: 1, explain: 'Rules are the louder narrator. Bring the two into line.' },
]" />

## Key takeaways

- Choose a main carrier: **embedded, environmental or emergent**.
- **Leave out the last step** and let players connect the facts.
- Let players **do** the story beat where you can.
- Characters: one want, one habit, one contradiction, and reactions to the player.
- Use **pearls, hubs or pools**, not trees.
