# Experience-, theme- & story-first

> After this lesson you can begin with a feeling, a subject or a character and find a **verb** that
> carries it, before you write a hundred pages of lore.

## Why it matters

Some of the most talked-about small games did not start with a mechanic. They started with "I want people
to feel what that was like". This approach gives you originality and coherence almost for free. It also
has the most common failure of all: a beautiful document with nothing to *do* in it.

The cure is the same for all three variants: **find the verb early.**

## Experience-first

Begin with a feeling, ideally a real memory.

1. **Describe the moment** in sensory detail, half a page. Not "I was nervous at my first concert", but
   the sticky floor, the instrument out of tune, the eyes.
2. **Underline what caused the feeling.** The gap between how it sounded in your head and in the room?
   Not being able to stop?
3. **Turn the cause into a rule.** "You cannot stop once the song starts." "What you hear is not what the
   audience hears."
4. **List verbs** that fit the rule: *keep going, recover, bluff, listen*.
5. **Prototype the best verb** in an evening. Does a stranger report anything like the feeling?

Step 2 is where the design happens. You are not recreating the event, you are recreating its **cause**.

## Theme-first

Begin with something you want to say or explore: "bureaucracy makes good people cruel". Then find a
**system in which the claim comes true by itself**.

If the player is paid per application and short on rent, they will start turning people away faster. You
do not have to tell them that bureaucracy is dangerous. They will notice their own behaviour. This idea,
that rules can make an argument, has a name: **procedural rhetoric** (Ian Bogost).

The test: *remove all the text. Does the game still say it?*

## Story-first

Begin with characters and events. To keep it a game:

- **Ask what the player does in every scene.** "Learns that her brother lied" is not an action.
  "Compares two letters and notices the date" is.
- **Give the player the protagonist's problem**, not only their point of view.
- **Choose one verb that carries most of the story.** Rewinding. Eavesdropping. Cooking. Sorting. One
  verb used in twenty ways is affordable. Twenty minigames are not.
- **Write one scene to full depth** and test it in [Twine](https://twinery.org) or on paper before you
  outline ten chapters.

::: tip 🎮 In the wild
*Return of the Obra Dinn* tells the story of a lost ship through one verb: *work out who this person was
and what happened to them*. *Unpacking* tells the story of a life through putting things on shelves.
When there is no room in a partner's flat for your framed diploma, no dialogue is needed. *What Remains of
Edith Finch* gives each short story its own way of moving, a braver and more expensive choice than most
small teams should copy.
:::

## Finding the verb: a worked example

**Seed**: "caring for a parent who is losing their memory".

| Candidate verb | What it would feel like | Verdict |
| --- | --- | --- |
| *Remind* | You correct them again and again | True, but the player feels cruel all the time |
| *Label* | You put notes on things around the house | Concrete, visible, and it slowly fails |
| *Search* | You look for things they moved | Easily becomes a hidden-object game |
| *Play along* | You enter their version of the day | Tender and surprising. Needs good writing |

*Label* gives you a mechanic (limited notes, words that fade, notes read wrongly), a visual style and a
difficulty curve that means something. *Play along* could be the turn in the last act. You now have a game
to test, and not only a subject to respect.

::: info 🔍 Through a lens: Resonance
Schell encourages designers to look for the thing in an idea that feels powerful and to remove what hides
it. If you feel something when you describe the seed, find out **exactly which detail** does it. That
detail belongs at the centre of the mechanics, not in a cutscene.
:::

## How these approaches fail

- **Nothing to do.** Lots of lore, "press A to continue". → No writing beyond one page until a verb has
  been tested.
- **Preaching.** Characters explain the theme. → Take the text out and see what is left.
- **Two games.** A moving story about loss with an unrelated match-3 between chapters. → The verb must
  come from the story's own problem.
- **Real pain without care.** If your subject is someone's lived experience, talk to people who have
  lived it, pay them if they consult, and offer content notes to players.

::: info 🤖 AI note
Do not ask an assistant for the memory or the message. That part has to be yours. Do ask it to widen the
verb search: "Here is a cause of a feeling: [cause]. List 25 verbs a player could perform that would
produce this cause. No combat, no quizzes." Then cross out twenty-two of them. For sensitive subjects,
remember that it will describe the *typical* account confidently, and that is not the same as knowing.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From a memory to a mechanic"
  :actors="[
    { id: 'm', label: 'Memory', icon: '💭' },
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'r', label: 'Rules', icon: '📜' },
    { id: 'p', label: 'Player', icon: '🎮' },
  ]"
  :steps="[
    { from: 'm', to: 'd', label: 'first day abroad, no language', say: 'The seed is a memory. The first day in a country where you do not speak the language, trying to buy bread.' },
    { from: 'd', to: 'd', label: 'what caused the feeling?', kind: 'self', say: 'The designer asks what caused the feeling. Not the shop. It was understanding only one word in five, and having to answer anyway.' },
    { from: 'd', to: 'r', label: 'rule: 1 word in 5 is readable', say: 'So the cause becomes a rule. In every sentence, only the words you have already learned are readable.' },
    { from: 'd', to: 'r', label: 'verb: guess, with a time limit', say: 'And the verb is guessing. The queue behind you is growing, so you have to answer.' },
    { from: 'r', to: 'p', label: 'xxxx bread xxxx two xxxx?', say: 'The player sees a question with two readable words. Bread. Two. Is it two loaves, two coins, or two days old?' },
    { from: 'p', to: 'r', label: 'nods', kind: 'event', say: 'They nod and hope for the best.' },
    { from: 'r', to: 'p', label: 'receives 12 rolls', kind: 'error', say: 'They get twelve rolls. Wrong, a little funny, and not the end of the game.' },
    { from: 'p', to: 'p', label: 'now I know: dozen', kind: 'self', say: 'And now they know a new word. The mistake was the lesson, exactly as it was in the memory.' },
    { from: 'p', to: 'd', label: 'I felt stupid, then proud', kind: 'res', say: 'A tester says they felt stupid and then proud. Nobody told them that was the point. The memory has become a mechanic.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="uepAJ-rqJKA" title="Aesthetics of Play - Redefining Genres in Gaming - Extra Credits" author="Extra Credits" />

## Try it

Write half a page about a small, specific memory (ten minutes, no more). Underline the cause of the
feeling. Turn it into one rule and five verbs. Which verb could you test tomorrow with index cards?

## Common pitfalls

::: warning Lore as procrastination
World-building is pleasant and cannot fail, which is why it expands. Allow yourself a page of story for
each tested verb.
:::

::: warning Simulating the event instead of the cause
A faithful simulation of waiting in a hospital is boring. The *cause* of the feeling, such as being
unable to help or not being told anything, can be the basis of a strong game.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the most important step when starting from an experience?', options: ['Finding the cause of the feeling and turning it into a rule', 'Recreating the event in detail', 'Writing the backstory'], answer: 0, explain: 'The cause can be rebuilt as a system. The surface details of the event usually cannot, and do not need to be.' },
  { q: 'How can you tell whether a theme is carried by the game itself?', options: ['Characters mention it often', 'The store page explains it', 'It still comes across with all text removed'], answer: 2, explain: 'If the systems make the argument, players discover it through their own behaviour.' },
  { q: 'What keeps a story-first project affordable?', options: ['A new minigame in every chapter', 'One central verb used in many ways', 'Full voice acting'], answer: 1, explain: 'One verb means one set of controls, one tutorial and one system to polish.' },
]" />

## Key takeaways

- Start from a feeling, a claim or a character, and **find the verb early**.
- Rebuild the **cause** of a feeling, not the event.
- A theme works when the **rules** make the argument.
- One central verb per story game. Write one full scene before you outline ten.
- Handle other people's real experiences with research and care.
