# Prototyping & balancing with AI

> After this lesson you can get a testable prototype in an evening, have thousands of games simulated overnight, and know when not to trust the numbers.

## Why it matters

This is where AI changes a designer's daily work most. People who could not program can now try out their own ideas. And questions such as "is there an unbeatable combination?" no longer take weeks. The results are only worth something, however, if you can **check** them.

## Part 1: prototypes from a description

### A brief that works

> *Build a prototype as **one HTML file** without external libraries.*
> **Question it should answer**: *is it fun to steer a boat that drifts?*
> **Rules**: *top-down view. Arrow keys turn and accelerate. The boat keeps drifting. Three buoys to steer around, then start again.*
> **Look**: *grey boxes and lines only. No menu, no sound, no effects.*
> **Sliders on the side**: *acceleration, drift, turning speed, maximum speed. Below them the current values as text I can copy.*
> **Restart** *with the R key, instantly.*

Why these points:

- **One file**: opens in any browser, easy to send to testers.
- **Question**: keeps the scope small, for you as well.
- **Grey**: otherwise people judge the colours.
- **Sliders**: the most important request. *Tuning is your job*, and you do it with your hands and not with prompts.

### Then

1. Play for half an hour. Turn the sliders. Write down the values.
2. **One change per message.** "The boat should carry on drifting for half a second when you let go."
3. If it gets confused after many changes: start afresh with a new, better brief. Prototypes are cheap.
4. Test it on people. **Then throw it away**, or decide deliberately and build it properly.

::: warning What prototypes from AI do not tell you
How long the real game will take. A prototype has no saving, no menus, no controllers, no ten hours of content, no weak devices. The distance from "it runs" to "it can be sold" has hardly become shorter.
:::

## Part 2: simulations

For anything with clear rules and numbers. The process:

1. **Describe the rules completely.** Gaps get filled in silently. So begin with: *"Repeat the rules in your own words, and list all assumptions you have to make."*
2. **Simple strategies** instead of a clever one:
   - *random*: chooses anything
   - *greedy*: takes what is best right now
   - *patient*: saves for the expensive thing
3. **Many runs**, 10,000 for example, with a fixed random seed, so that you can repeat it.
4. **Results as a table**, plus the distribution and not only the average.

What you learn from comparing them:

| Result | Possible meaning |
| --- | --- |
| Random is almost as good as greedy | Decisions do not matter |
| One strategy wins over 70% | Something dominates |
| Many games end in the first two rounds | The start is too harsh |
| Who starts wins 60% | First-mover advantage |
| A few games take ten times as long | There is a stalemate |

### Check the simulation before you believe it

This is the part everyone skips. Three tests that take ten minutes:

1. **Calculate one case by hand.** Play one round with tokens and compare every step with the log.
2. **Symmetry.** Two identical strategies should each win around half (with alternating first player).
3. **Extremes.** Set damage to 0. The game must never end. Set it to 1,000. It must end at once.

If one fails, there is a bug **in the script** and not a discovery about your game.

## Part 3: bots as testers

Simple scripted players run through levels and find: impossible jumps, dead ends, crashes, soft locks. They work overnight and without pay. That leaves more of your valuable human time for the questions that only people can answer. Bots tell you **whether it can be done**. People tell you whether **they would want to**.

## From numbers back to design

A simulation gives you **suspicions**. After it always comes the same question: *would a person notice, and would it bother them?* A combo that wins 80% but takes twelve lucky steps is a legend. One that wins 58% and is dull every time is a problem.

::: tip 🎮 In the wild
The best-known example of data in balancing is *Slay the Spire*, where the developers evaluated real runs by real people during early access (see [Balancing](/modules/05-systems/04-balancing)). That is worth more than any simulation, because it contains *taste*. A simulation is what you use **before** you have players.
:::

::: info 🔍 Through a lens: Balance and feeling
Schell's chapter on balance ends up at the point that numbers can support it but in the end a sense for it is needed, and that comes with practice. Use simulation to get to the interesting spot faster. Then sit down and play it yourself, twenty times.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A simulation is wrong, then useful"
  :actors="[
    { id: 'd', label: 'Designer', icon: '✏️' },
    { id: 'a', label: 'Assistant', icon: '🤖' },
    { id: 's', label: 'Script', icon: '⚙️' },
    { id: 'p', label: 'People', icon: '👥' },
  ]"
  :steps="[
    { from: 'd', to: 'a', label: 'rules + which assumptions?', say: 'The designer describes a small duel game and first has the assumptions listed.' },
    { from: 'a', to: 'd', label: 'who attacks first?', kind: 'res', say: 'The assistant asks who attacks first. The rules did not say. That alone was worth it.' },
    { from: 'a', to: 's', label: 'writes script, 10,000 duels', say: 'Then it writes a script, with three simple strategies and ten thousand duels.' },
    { from: 's', to: 'd', label: 'shield wins 91%!', kind: 'event', say: 'The result is spectacular. The shield wins ninety-one percent.' },
    { from: 'd', to: 's', label: 'test: shield vs shield', say: 'Before the shield gets rebuilt comes the check. Shield against shield should be about even.' },
    { from: 's', to: 'd', label: 'player 1 wins 100%', kind: 'error', say: 'Player one wins every time. That cannot be right.' },
    { from: 'd', to: 'a', label: 'armour applies to player 1 only', say: 'A look at the log of a single duel shows it. Armour is only calculated for player one. A bug in the script and not in the game.' },
    { from: 's', to: 'd', label: 'fixed: shield 54%, spear 67%', kind: 'res', say: 'Corrected, it says shield fifty-four, spear sixty-seven. The spear is the suspect now.' },
    { from: 'd', to: 'p', label: '10 duels with people', say: 'Ten duels with people.' },
    { from: 'p', to: 'd', label: 'spear: strong but dull', kind: 'res', say: 'They confirm it, and add what no script says. The spear is strong, and dull. So it needs a better idea and not a smaller number.' },
  ]"
/>

## Try it

Give an assistant the rules of the duel shop from [module 05](/modules/05-systems/lab) and have it list the assumptions first. How many does it find? Then a simulation, with the three checks. If a check fails, congratulations: you have just learned the most important part of this lesson.

## Common pitfalls

::: warning Trusting a number because it has decimals
"62.37%" is no more accurate than its assumptions.
:::

::: warning Optimising for the bots
If you balance until all strategies win equally often, it can be perfectly fair and perfectly boring.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the most important request for an AI-built prototype about feel?', options: ['Beautiful graphics', 'Sliders for the values that matter', 'A start menu'], answer: 1, explain: 'You find feel by turning knobs with your own hands. Prompts are too slow and too vague for it.' },
  { q: 'Two identical strategies play against each other and one wins 100 percent. What does it mean?', options: ['The game is unfair', 'The strategy is too strong', 'There is probably a bug in the simulation, or an extreme first-mover advantage'], answer: 2, explain: 'Symmetry is the quickest check. Look at the log of a single game before you change anything in the design.' },
  { q: 'What can bots tell you?', options: ['Whether a level can be completed', 'Whether it is fun', 'Whether people will buy it'], answer: 0, explain: 'Feasibility, crashes and dead ends. Wanting is a matter for people.' },
]" />

## Key takeaways

- Brief prototypes with **question, rules, grey boxes, sliders, restart**. One change per message.
- Throw them away, or decide deliberately. The way to a product remains long.
- Simulations: **list assumptions**, simple strategies, many runs, distributions.
- **Check them**: one case by hand, symmetry, extremes.
- Numbers give suspicions. **People** give verdicts.
