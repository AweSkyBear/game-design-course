# Designing an experience, not a feature list

> After this lesson you can write a one-sentence experience statement, and use it to decide what
> belongs in your game and what does not.

## Why it matters

Ask a beginner about their game and you often hear a list: "It's a roguelike with crafting, base
building, pets and a day–night cycle." Ask what it is like to *play* and the answer gets vague. A
feature list cannot tell you whether pets should be cute or useful, whether nights should be scary or
cosy, or which feature to cut in March when time runs out.

An experience can. "You are the last lighthouse keeper, and every night you are less sure what is
out there" answers all three questions before you ask them.

## The experience statement

Write one or two sentences in this form:

> The player is **[role or situation]**, doing **[main activity]**, and feels **[feeling]** because
> **[the thing in your design that causes it]**.

The last part keeps you honest. "Feels scared" is a wish. "Feels scared *because the lamp that keeps
the creature away also shows it where you are*" is a design.

| Weak | Why | Stronger |
| --- | --- | --- |
| "A fun platformer" | Fun is not a direction | "You feel like a stone skipping over water, because you only keep speed by touching the ground briefly" |
| "An epic adventure" | It could be any game | "You feel far from home, because every resource you use was carried from the last village" |
| "A relaxing farm game with combat" | Two feelings in conflict | "You feel quietly capable, because each small job is finishable and visibly improves the place" |

### Name the feeling precisely

"Fun" hides the decision. Try sharper words: *smug, cosy, hunted, clever, reckless, tender,
overwhelmed-but-coping, conspiratorial, homesick*. If two people on the team would act out the word
differently, it is not precise yet.

::: info 🔍 Through a lens: Essential Experience
Schell separates the game from the experience it produces and asks what is *essential* to that
experience. You do not have to simulate all of it. A game about a snowball fight does not need
weather, laundry or physics-perfect snow. It needs the pause before you throw, the ambush, and the
cold surprise of being hit. Find the essentials, exaggerate them, and drop the rest.
:::

## Features are servants

Once you have the statement, every feature has to answer one question: **how does it help cause that
feeling?** There are only four possible outcomes.

1. **It causes it directly.** Keep it and polish it.
2. **It supports it.** Keep it if it is cheap.
3. **It is neutral.** Cut it. Neutral features still cost time, menu space and attention.
4. **It works against it.** Cut it, even if you love it and it works.

Outcome 4 hurts. A clever crafting system in a game about being hunted gives players a safe,
comfortable activity, and safety is exactly what you are trying to remove.

## Write anti-goals too

An **anti-goal** is something your game deliberately will not do. Two or three of them save weeks of
argument:

- "We never tell the player what an item is worth."
- "There is no game over."
- "A session never needs more than ten minutes."

::: tip 🎮 In the wild
*A Short Hike* is about a relaxed day out on an island. There is no health bar, no combat, no timer.
Leaving those out was the design. *Papers, Please* puts you at a border desk with too many documents
and too little time. The fiddly desk, which any interface guide would call bad, *is* the experience:
pressure, tedium and moral compromise.
:::

## Where statements come from

You do not have to start with the feeling. Many designers find a mechanic first and only later
notice what it feels like. [Module 03](/modules/03-design-approaches/) compares the routes. What
matters is that **before you build content**, you can write the statement, and people who play the
prototype say something close to it without being told.

That last part is a test you can run. After a playtest, ask: "What was that like? What would you
compare it to?" Never ask "Did you feel hunted?", because polite people say yes.

::: info 🤖 AI note
Write your statement first. Then ask an assistant: "Here is my experience statement. List ten
features players would expect in this genre, and argue for each one why it might *damage* this
experience." It is good at listing expectations, and that makes it a useful opponent. Do not ask it
to write the statement for you. You will get "a thrilling journey of discovery", as will everyone
else.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A feature request meets an experience statement"
  :actors="[
    { id: 't', label: 'Teammate', icon: '🙋' },
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 's', label: 'Statement', icon: '🎯' },
    { id: 'p', label: 'Playtest', icon: '🎮' },
  ]"
  :steps="[
    { from: 'd', to: 's', label: 'hunted: your lamp gives you away', say: 'The game is about a lighthouse keeper. The statement says the player feels hunted, because the lamp that protects them also reveals them.' },
    { from: 't', to: 'd', label: 'can we add a crafting bench?', say: 'A teammate suggests a crafting bench. Players like crafting, and it is not a bad idea in general.' },
    { from: 'd', to: 's', label: 'does it help cause: hunted?', say: 'Instead of arguing about taste, the designer asks the statement.' },
    { from: 's', to: 'd', label: 'no: it is a safe place', kind: 'error', say: 'Crafting usually means a calm menu in a safe room. That releases the pressure the whole game depends on.' },
    { from: 'd', to: 't', label: 'what need is behind it?', kind: 'res', say: 'The designer does not just say no. They ask what problem the bench was meant to solve.' },
    { from: 't', to: 'd', label: 'nothing to do with driftwood', say: 'The real problem is that players collect driftwood and have no use for it. That is worth fixing.' },
    { from: 'd', to: 'd', label: 'burn it: brighter lamp, more risk', say: 'New idea: driftwood can be burned to make the lamp brighter. You see further, and so does the thing outside.' },
    { from: 'd', to: 's', label: 'does it help cause: hunted?', say: 'Back to the same question.' },
    { from: 's', to: 'd', label: 'yes, directly', kind: 'res', say: 'This one feeds the feeling, and it is far cheaper than a crafting system.' },
    { from: 'd', to: 'p', label: 'test it on paper tonight', kind: 'event', say: 'It still has to survive real players. But it is the right thing to test.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="iIOIT3dCy5w" title="How To Think Like A Game Designer" author="Game Maker's Toolkit" />

## Try it

Take the last game you loved. Write its experience statement, including the "because". Then list five
of its features and mark each as **causes**, **supports**, **neutral** or **works against**. Most
good games score very few neutrals.

## Common pitfalls

::: warning Describing the story instead of the play
"You must save the kingdom from an ancient evil" says nothing about what the player does or feels
from minute to minute. Rewrite it with a verb the player performs.
:::

::: warning Three feelings at once
"Relaxing, terrifying and hilarious" is three games. Pick one main feeling. Others can appear as
contrast, in small doses.
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes an experience statement useful for making decisions?', options: ['It names the genre', 'It lists the unique features', 'It names a feeling and the design element that causes it'], answer: 2, explain: 'The because part lets you test features against it. A genre or a list cannot reject anything.' },
  { q: 'A feature works well, players like it, but it works against the main feeling. What should you usually do?', options: ['Keep it, players like it', 'Cut it or reshape it so it serves the feeling', 'Hide it behind a menu'], answer: 1, explain: 'It weakens the thing that makes your game worth playing. Save the idea for another game.' },
  { q: 'What is the best question after a playtest?', options: ['Did you feel hunted?', 'Was it fun?', 'What was that like?'], answer: 2, explain: 'Open questions let the feeling turn up by itself. Leading questions get polite agreement.' },
]" />

## Key takeaways

- Decide what the game should **feel** like, and name the design element that **causes** it.
- Use precise words. "Fun" and "epic" cannot guide a decision.
- Test every feature against the statement. **Neutral means cut.**
- Write two or three **anti-goals**.
- You have it right when players describe the feeling before you mention it.
