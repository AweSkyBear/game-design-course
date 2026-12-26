# The elemental tetrad, theme & resonance

> After this lesson you can check whether the four parts of your game support each other, and choose a
> theme that tells every part what to do.

## Why it matters

A small team cannot win on quantity. It can win on **coherence**: a game where the rules, the look,
the sound and the story all say the same thing feels bigger than its budget. The reverse is also
familiar. Good art on borrowed mechanics, with a story in between that nobody asked for.

## Four elements

Schell describes every game as made from four elements, and none of them outranks the others:

| Element | What it covers | In *Papers, Please* |
| --- | --- | --- |
| **Mechanics** | Rules, goals, actions, what happens when you try things | Compare documents, spot contradictions, race the clock |
| **Story** | What unfolds, scripted or emergent | A border clerk with a hungry family in a harsh state |
| **Aesthetics** | How it looks, sounds and feels | Drab colours, heavy stamps, a marching tune |
| **Technology** | What makes it possible: engine, paper, phone, controller | A simple 2D desk you drag papers around |

He arranges them in a diamond by **visibility**. Players see aesthetics first and technology last. That
is the opposite of how many developers work, starting from the technology and adding the looks at the
end.

::: info Aesthetics means two things
In Schell's tetrad, *aesthetics* means the sensory side: art, sound, touch. In MDA (see
[the mental model](/start/mental-model)) it means the emotional result. Both uses are common. Check
which one a colleague means.
:::

## Use it as a consistency check

For each pair of elements, ask: *does this one make the other stronger?* There are six pairs:

- **Mechanics ↔ Story**: does what I *do* match what I am *told*? A pacifist hero who defeats four
  hundred guards has a problem here. Critics call it ludonarrative dissonance.
- **Mechanics ↔ Aesthetics**: can I *see* the rules? Do heavy things look heavy?
- **Mechanics ↔ Technology**: is the platform good at this? Precise aiming with a thumb on glass is a
  fight you choose to have.
- **Story ↔ Aesthetics**: does it look like the place it claims to be?
- **Story ↔ Technology**: can you tell it with what you have? Text costs little. Faces cost a lot.
- **Aesthetics ↔ Technology**: does the style survive on the weakest device?

For small teams, the last three are where scope explodes. **Choose a style that forgives you.** Flat
colours, silhouettes, pixel art or one strong lighting trick hide a small budget. Realism exposes it.

## Theme: the idea that connects them

A **theme** is what your game is *about* underneath the plot. "Pirates" is a setting. "Freedom has a
price" is a theme. Schell's advice has two steps: **find your theme, then use every means you have to
reinforce it.**

Say the theme is *you can't keep everything*:

- **Mechanics**: five bag slots, and nothing can be stored elsewhere.
- **Story**: a family leaving home before a flood.
- **Aesthetics**: each object is drawn with care, so leaving it hurts. The room gets quieter as it
  empties.
- **Technology**: a phone, one hand, dragging things in and out of a bag.

One sentence made four departments' decisions. That is why a theme is worth finding even for a
two-week game.

### Resonance

Some themes **resonate**: they touch something the audience already feels is true. A test: when you
explain the theme to people, do they answer with a story of their own? "You can't keep everything"
tends to produce stories about moving house. "Reactor output must be maximised" does not.

You often find the theme late, by looking at what you have already made and asking what it keeps
saying.

::: tip 🎮 In the wild
*Celeste* is a precise platformer about climbing a mountain, and about anxiety. The mechanics agree:
you die constantly, restart instantly, and are never mocked for it. The game's encouragement is
believable because the *rules* are kind too. Change the restart to a ten-second loading screen and the
story would ring false.
:::

::: info 🤖 AI note
Generated art, text and music tend to pull towards the average, and coherence is the opposite of
average. If you use AI for concept exploration, write a **style and theme sheet by hand first** (five
words, three references, three "never" rules) and judge every result against it. Rejecting most results
is a good sign.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One theme travels through the tetrad"
  :actors="[
    { id: 'th', label: 'Theme', icon: '🎯' },
    { id: 'm', label: 'Mechanics', icon: '⚙️' },
    { id: 's', label: 'Story', icon: '📖' },
    { id: 'a', label: 'Aesthetics', icon: '🎨' },
    { id: 't', label: 'Technology', icon: '📱' },
  ]"
  :steps="[
    { label: 'Theme: you can not keep everything', say: 'We begin with a theme in one sentence. You cannot keep everything. Watch how it tells each part of the game what to do.' },
    { from: 'th', to: 'm', label: '5 slots, no storage chest', say: 'Mechanics first. The bag has five slots, and there is no chest at home. Every pickup means giving something up.' },
    { from: 'th', to: 's', label: 'a family leaves a flooded town', say: 'The story explains why. A family has one night to leave before the water arrives.' },
    { from: 'th', to: 'a', label: 'objects drawn with care', say: 'Aesthetics make the loss felt. A chipped mug gets as much drawing time as a character.' },
    { from: 'th', to: 't', label: 'one hand, on a phone', say: 'Technology follows. Dragging objects in and out of a bag with a thumb feels natural and intimate.' },
    { from: 'm', to: 's', label: 'left the photo? father says so', kind: 'event', say: 'Now check the links between parts. If you leave the photograph, a character mentions it later. Mechanics and story agree.' },
    { from: 'a', to: 'm', label: 'rainbow loot glow?', kind: 'error', say: 'Someone adds a rainbow glow around rare items. It is a habit from loot games, and it says value is rarity.' },
    { from: 'th', to: 'a', label: 'no: value is memory', kind: 'res', say: 'The theme settles it. Value here is memory, not rarity. The glow goes. No argument about taste was needed.' },
    { label: 'Small budget, one voice', say: 'Four elements, one voice. This is how a small team makes something that feels complete.' },
  ]"
/>

## Try it

Fill in the tetrad for your current idea, or for any small game. Write the theme in one sentence. For
each element, find **one thing that supports it** and **one thing that contradicts it**. Fix the
cheapest contradiction first.

## Common pitfalls

::: warning A theme that is only a setting
"Space", "zombies" and "Vikings" are settings. Add a verb or a claim: "in space nobody is coming to
help".
:::

::: warning Preaching
Reinforcing a theme means letting players *do* it. If characters explain it, the mechanics are
probably not carrying it.
:::

## Quiz

<Quiz :questions="[
  { q: 'What are the four elements of the tetrad?', options: ['Mechanics, dynamics, aesthetics, fun', 'Mechanics, story, aesthetics, technology', 'Art, code, sound, design'], answer: 1, explain: 'All four matter equally. Players notice aesthetics first and technology last.' },
  { q: 'Which of these is a theme and not a setting?', options: ['A haunted space station', 'Trust is expensive', 'Medieval Japan'], answer: 1, explain: 'A theme makes a claim that rules, art and story can all reinforce. The other two are places.' },
  { q: 'Why is coherence especially valuable for a small team?', options: ['It makes a small budget feel complete and answers many decisions at once', 'It lets you skip playtesting', 'It is required by stores'], answer: 0, explain: 'You cannot compete on quantity of content. You can compete on everything pointing the same way.' },
]" />

## Key takeaways

- Every game is **mechanics, story, aesthetics and technology**. Check that each pair helps the other.
- A **theme** is a claim, not a place. Use it to decide in every department.
- Look for **resonance**: themes that make people tell you their own stories.
- Choose an art style and a platform that forgive a small budget.

**Source**: concepts of the tetrad, theme and resonance from Jesse Schell, *The Art of Game Design*.
