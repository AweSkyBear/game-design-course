# The phases of production

> After this lesson you know where a project stands, what has to be proven before the next phase, and what a designer should be doing at each
> point.

## Why it matters

The same change ("the hero can swim now") costs an hour in the first month, a week in the sixth, and in the fourteenth it costs the release date. Production is
divided into phases so that questions get asked **while the answers are still cheap**.

## The overview

| Phase | Question | Result | Share of time (rough) |
| --- | --- | --- | --- |
| **Concept** | Is there an idea here worth testing? | One-pager, first prototypes | 5–10% |
| **Preproduction** | Is it good, and can we make it? | Vertical slice, plan, pillars, price list | 20–30% |
| **Production** | Can we make *all* of it at this quality? | All content, playable throughout | 35–45% |
| **Alpha → beta** | Does it work as a whole? | Complete, then without serious bugs | 15–25% |
| **Release** | Does it reach people? | Store page, launch, first patches | 5% + |
| **After** | What did we learn? What next? | Updates, retrospective, next game | – |

The percentages are rough guides, not standards. Small teams nearly always put **too little** into preproduction and into the end.

## Phase by phase

### Concept

Many small experiments. Produce ideas, sort them out, throw them away. A designer spends their time here on *prototypes and people* and not on documents.

**Move on when**: a prototype is fun without explanation, and the experience statement matches what testers say.

### Preproduction

The most important and most neglected phase. Here you work out what the game **is**: core, controls, look, tools, prices. A small group is enough and is even an advantage. Try out risky things now.

**Move on when**: the [vertical slice](/modules/08-medium-games/02-slice-pipeline) has met its criteria, you have measured prices, and the plan fits the time available **with a buffer**.

### Production

Now it is about *making*, no longer about *finding*. Design work changes: specs, level design, tuning, answering questions quickly, protecting the pillars. Test every two weeks and keep the game playable **at all times**.

**Move on when**: everything is in it. Even if it is not good yet.

### Alpha, beta, release candidate

- **Alpha**: all features are in it and the game can be played from start to finish. *No new features from here on.*
- **Beta**: all content is in it. Only bugs, balance, polish. *No new content from here on.*
- **Release candidate**: could go out. Only bugs that prevent that get fixed.

Definitions vary between companies. Write down **yours**.

### After the release

First bugs, then sleep, then a retrospective, then decisions about updates. In that order.

## Gates

At the end of each phase is a **gate** with three possible answers:

1. **Go**: criteria met.
2. **Again**: not yet, but we know what is missing. With a time limit.
3. **Stop**: we learned something and are keeping it for the next game.

If "stop" is never the answer, it is not a gate. A game that ends after three months of preproduction is a good result. One that ends after three years is not.

## Waterfall, agile, or what?

Preproduction is **exploratory**: short loops, open results. Production is **plannable**: tasks, estimates, dates. Trying to use one method for both leads to trouble. Schedules for inventing are fiction, and constant inventing in production never finishes. Most teams use a mixture: a rough phase plan
with gates, and one- to two-week loops within it.

::: tip 🎮 In the wild
*Hades* kept a working, playable game from the first day of early access and rebuilt it in public for nearly two years. In effect the production phase was made of many small, complete loops. That works only because the core had been settled **before** the start.
:::

::: info 🔍 Through a lens: Risk Mitigation, on a large scale
Schell's rule of the loop does not stop at prototypes. The phases themselves are loops, just bigger. In each one the same applies: tackle the biggest remaining uncertainty first. Look at your plan. Is the scariest thing at the beginning, or at the end?
:::

::: info 🤖 AI note
AI shortens the concept phase most (prototypes) and the end least (whole-game bugs, balance across ten hours, certification). It therefore shifts the effort *backwards*. If you had your first playable version in two weeks instead of eight, do not conclude that everything will be four times faster. Put
the six weeks you gained into preproduction.
:::

## ▶ Walkthrough

<SequencePlayer
  title="One game passes through its gates"
  :actors="[
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'g', label: 'Game', icon: '🎮' },
    { id: 'gate', label: 'Gate', icon: '🚦' },
  ]"
  :steps="[
    { from: 't', to: 'g', label: 'concept: 6 prototypes, 5 weeks', say: 'Concept phase. In five weeks, two people build six tiny prototypes. Four are dull, one is good, one is strange.' },
    { from: 'g', to: 'gate', label: 'strangers play on: go', kind: 'res', say: 'First gate. Strangers carry on playing the strange one without being asked. Go.' },
    { from: 't', to: 'g', label: 'preproduction: slice, 4 months', say: 'Preproduction. Four months for fifteen minutes of game, but at final quality.' },
    { from: 'g', to: 'gate', label: 'fun yes, too expensive: again', kind: 'error', say: 'Second gate. It is fun, but each level costs too much. The answer is: again, six weeks, with a cheaper style.' },
    { from: 'g', to: 'gate', label: 'price halved: go', kind: 'res', say: 'Six weeks later the price has been halved. Now it is go, with a plan that can be calculated.' },
    { from: 't', to: 'g', label: 'production: 9 months, no detours', say: 'Production. Nine months. The best idea of the year turns up in month five. It goes on the list for the next game.' },
    { from: 'g', to: 'gate', label: 'alpha: playable start to end', kind: 'event', say: 'Alpha. Everything is there, and you can play it through. A lot of it is still bumpy. From now on nothing new.' },
    { from: 't', to: 'g', label: 'beta: cut 2 levels, polish', say: 'Beta. They cut the two weakest levels. No tester misses them. Everyone notices that it flows better.' },
    { from: 'g', to: 'gate', label: 'candidate 3: go', kind: 'res', say: 'The third release candidate holds. Go.' },
    { from: 't', to: 't', label: 'release, sleep, look back', kind: 'self', say: 'Release. Bugs, sleep, retrospective. The most important finding is that the six extra weeks in the spring were the best of the project.' },
  ]"
/>

## Try it

Work out for your current project: which phase are you **really** in? Check the criteria and not your feeling. Then formulate the next gate: go if…, again if…, stop if….

## Common pitfalls

::: warning Slipping from phase to phase
There was no decision, there are simply more and more levels. Put the date of the gate in the calendar, and invite someone from outside.
:::

::: warning Playable "at the end"
If the build only runs in the last month, you have had no loops until then. From the third week there should always be a version that someone can play.
:::

## Quiz

<Quiz :questions="[
  { q: 'What has to be proven at the end of preproduction?', options: ['That all levels are finished', 'That the game is good and that you can produce it within the time available', 'That there are no more bugs'], answer: 1, explain: 'The slice shows the quality, the measured prices show that it is feasible.' },
  { q: 'What does alpha mean here?', options: ['All features are in and it can be played from beginning to end', 'The first prototype', 'The game is free of bugs'], answer: 0, explain: 'From alpha on, no new features. Definitions vary, so write down your own.' },
  { q: 'What makes a gate a real gate?', options: ['There is a presentation', 'A manager signs', 'Stop is a possible answer, with criteria set beforehand'], answer: 2, explain: 'If it always goes on, nothing is being decided.' },
]" />

## Key takeaways

- Concept → preproduction → production → alpha → beta → release → looking back.
- **Inventing** belongs at the front and **making** in the middle. Do not mix up the methods.
- Do not economise on preproduction and the ending.
- Gates with three answers: **go, again, stop**, and criteria set beforehand.
- From week three there is **always** a playable version.
