# Decisions, diagrams & keeping docs alive

> After this lesson you can keep a decision log that saves arguments, and a set of documents that people trust.

## Why it matters

An outdated document is worse than a missing one. If something is missing, people ask. If it says something wrong, they build it. And after the second mistake nobody trusts
the wiki any more, not even the true pages.

## The decision log

The most valuable document for its length. For each significant decision, a few lines:

<<< @/public/templates/decision-log.md

The four parts and what they are for:

- **Decision**: what applies now?
- **Because**: on which evidence? A test, a pillar, a calculation, or honestly: "gut feeling, not tested".
- **We rejected**: so that nobody proposes the same thing again in four months without a new reason.
- **Would change our minds**: the most important line. It makes the decision **testable** and takes the pride out of it.

What belongs in it? Anything that someone in half a year would ask "why?" about. Usually one to three entries a week.

::: tip Not only for teams
Alone, you need the log even more. No one else remembers. And reading ten entries in a row shows a pattern: how often did you decide on evidence, and how often because you were tired?
:::

## One page on the wall

For whatever *everyone* needs to know all the time, make **one large picture**: the system map, the level sequence, the player's journey through the first hour. A picture in the middle, notes around it, and a date on it. Hang it up, physically or as the start page.

Good one-page diagrams:

- have **one** topic,
- show **relationships** and not just lists,
- can be read from two metres away in their main points,
- leave **white space**, so people can write on them.

## Rules against going stale

1. **Fewer documents.** The most effective one.
2. **Owner and date on each page.** Without an owner, no one feels responsible.
3. **Status is visible.** "Idea" and "built" must never look alike.
4. **Change it with the feature.** "Page updated" is part of the definition of done.
5. **Archive instead of deleting.** Out of sight, but findable. A clear note at the top: *outdated, see …*
6. **A quarter of an hour each week.** Someone opens three random pages next to the running game. Correct? Date. Wrong? Fix it or archive it.

### Let the game document itself

Whatever can be generated will not go out of date: item tables from the game's data, lists of levels from the project, screenshots from automated runs. If balance numbers are in a file that both the game and the wiki read, there is only one truth.

## How to change a decision

1. Is there **new** information, or just the same argument louder?
2. What does it cost **now**? (Finished levels, translations, other people's work.)
3. Decide, write it down, and **tell** those affected. An entry in the log is not a notification.
4. Link the old entry to the new one: "superseded by 3 June".

## Feedback on documents

If you ask "any thoughts?", you will get comments on spelling. Ask precisely:

- "What is **missing** for you to be able to begin on Monday?"
- "Which of these three points would you **contest**?"
- "Please explain back to me what happens when the oil runs out."

The third is the best. Whoever can explain it has understood it.

::: info 🔍 Through a lens: Documentation, once more
Schell's two questions fit here: what do we need to remember while making this game, and what has to be communicated to whom? Take each page and ask which of the two it serves. If it is neither, off to the archive.
:::

::: info 🤖 AI note
Assistants that can read your files are at their best here. Regular tasks that pay off: *"Find contradictions between these pages." "Which pages mention the map we removed on 12 May?" "Turn this meeting transcript into log entries, and mark anything where the reason is
missing."* Two cautions. First, confirm each entry with a person, because summaries like to turn "maybe" into "decided". Second, unreleased material is confidential. Check your contracts and the settings of the service before you upload it.
:::

## ▶ Walkthrough

<SequencePlayer
  title="An outdated page does damage, and what follows"
  :actors="[
    { id: 'w', label: 'Wiki', icon: '📚' },
    { id: 'n', label: 'New artist', icon: '🎨' },
    { id: 't', label: 'Team', icon: '👥' },
    { id: 'l', label: 'Log', icon: '📝' },
  ]"
  :steps="[
    { from: 't', to: 't', label: 'May: bears become deer', kind: 'self', say: 'In May the team turns the bears into deer, because in tests the forest was too frightening. They agree on it over lunch. Nobody writes it down.' },
    { from: 'n', to: 'w', label: 'July: what lives in the forest?', say: 'In July a new artist starts. They do everything right, and look in the wiki.' },
    { from: 'w', to: 'n', label: 'bears, 4 kinds', kind: 'error', say: 'The wiki says bears, four kinds. There is no date and no owner on the page.' },
    { from: 'n', to: 't', label: 'finished: 2 weeks of bears', kind: 'error', say: 'Two weeks later there are four beautiful bears. The room goes quiet.' },
    { from: 't', to: 'l', label: 'log: deer, because...', say: 'After that comes the log. Deer instead of bears, because eight of ten testers avoided the forest. Owner, date.' },
    { from: 't', to: 'w', label: 'owner + status on each page', say: 'Each page gets an owner, a status and a date. Pages nobody wants go into the archive. That is more than half of them.' },
    { from: 't', to: 'w', label: 'Fridays: 3 random pages', kind: 'event', say: 'And each Friday someone checks three random pages against the running game. A quarter of an hour.' },
    { from: 'n', to: 'l', label: 'Sept: why no bears?', say: 'In September the next new colleague asks why there are no bears.' },
    { from: 'l', to: 'n', label: '8 of 10 avoided the forest', kind: 'res', say: 'This time there is an answer, in ten seconds.' },
    { label: 'One bear survived, as a statue', say: 'One bear made it into the game, by the way. As a statue at the edge of the forest. With a log entry.' },
  ]"
/>

## Try it

Begin a decision log now with **three** decisions from your current project, including "would change our minds". If you do not have a project: three decisions about your life this year. It is astonishing how hard the fourth line is.

## Common pitfalls

::: warning Decided in the chat
Chat is where decisions go to be forgotten. Whoever writes "OK, let's do it that way" also writes the log entry.
:::

::: warning A tool instead of a habit
Changing the wiki software does not cure stale pages. Fewer pages and a weekly quarter of an hour do.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which line of a log entry makes a decision testable?', options: ['Owner', 'Would change our minds', 'Date'], answer: 1, explain: 'It states in advance which evidence would count against it. That makes changing course easier later on.' },
  { q: 'Why is an outdated page worse than a missing one?', options: ['It uses up storage space', 'It looks untidy', 'People rely on it and build the wrong thing'], answer: 2, explain: 'If something is missing, people ask. False certainty costs weeks, and trust in all the other pages.' },
  { q: 'What is the best way to check whether a spec was understood?', options: ['Ask: any thoughts?', 'Have someone explain back what happens in a specific case', 'Have them sign it'], answer: 1, explain: 'Explaining back reveals gaps at once. General questions mostly produce comments about spelling.' },
]" />

## Key takeaways

- Keep a **decision log**: what, because, rejected, what would change our minds.
- One large **picture** for what everybody needs constantly.
- Against staleness: **fewer pages**, owner, date, status, a weekly spot check.
- Generate whatever can be **generated** from the game's data.
- Ask people to **explain it back**, not for "thoughts".
