# Where AI helps, and where it does not

> After this lesson you can decide for each design task whether an assistant helps, harms or merely keeps you busy, and agree rules for your team.

## Why it matters

"Should we use AI?" is too big a question to be answered. "Should we have AI look for contradictions in our GDD?" can be answered in a minute (yes). This lesson breaks the big question down.

## How it works, as far as designers need to know

Language and image models have learned from enormous quantities of examples what **typically** comes next. Three things follow for design:

1. **They pull towards the average.** Ask for "an interesting game idea" and you get what is most often called interesting. Everybody else who asks gets it too.
2. **They sound certain, even when they are wrong.** Sales figures, release dates and rules of other games are favourite places for inventions.
3. **They experience nothing.** No boredom, no sweaty hands, no pride. They can *describe* what those are like, because others have written about them.

The first explains why AI ideas so often feel familiar. The third explains why it cannot replace a playtest.

## The map

| Task | Suitability | Why |
| --- | --- | --- |
| Finding gaps in a spec | 🟢 Very good | Patient, sees missing cases |
| Finding contradictions between documents | 🟢 Very good | Reads everything at once |
| Building throwaway prototypes | 🟢 Very good | Quality does not matter, speed does |
| Simulations, spreadsheet formulas | 🟢 Good, **check** | Code is verifiable |
| Sorting notes and reviews | 🟢 Good, **with evidence** | Lots of text, clear structure |
| Producing many variants | 🟡 Mixed | You must throw most away |
| Arguing against your idea | 🟡 Good with clear instructions | Agrees too easily otherwise |
| Researching games and markets | 🟡 Only with sources | Invents figures |
| Text for characters | 🟡 As a draft | Smooth, everyone eloquent |
| Central idea, theme, pillars | 🔴 Poor | Averages exactly what should be special |
| Judging whether it is fun | 🔴 Useless | Cannot feel it |
| Replacing playtests | 🔴 Useless | Knows the genre and your intention |

**A rule of thumb**: AI is good where *many* answers are possible and you **recognise** the right one quickly, or where the answer can be **checked**. It is poor where the answer **depends on you**.

## The hidden costs

- **Thinking less.** Whoever begins with a suggestion has a hard time getting away from it (*anchoring*). This is why the order counts: first your own version, then the question.
- **More of everything.** If features become cheap, more get built. They all need to be balanced, explained, tested and maintained. See [Scope](/modules/07-small-games/01-scope).
- **Checking takes time.** Texts that nobody read, code that nobody understands: the bill arrives in the beta.
- **Loss of practice.** If you never tune a jump yourself, you will never learn how. Deliberately do things by hand that you *want to be able to do*.

## The debate, briefly and fairly

**Supporters say**: small teams can realise bigger ideas. Tedious work disappears. More people can make games.

**Critics say**: models were trained on artists' work without their consent. Jobs, especially first jobs, are at risk. Shops fill up with interchangeable things. Energy use is high.

Players are divided too. Some do not care, and some leave a negative review as soon as they see a notice about it. Artwork, voices and writing are the most sensitive, tools behind the scenes the least.

You do not have to resolve the debate. But you should be able to say **where your line is and why**, before somebody asks.

## An agreement for the team

One page, settled before preproduction:

1. **We use AI for**: …
2. **We never use AI for**: … (for example final art, voices, the ending)
3. **Everything a player sees or hears** gets marked in the content list as *human / assisted / generated*. (You will need it for store forms.)
4. **Whoever publishes it is responsible for it**, regardless of how it was made.
5. **What must not be uploaded**: contracts, personal data, test recordings, unreleased material belonging to others.

::: tip 🎮 In the wild
Procedural generation is a much older relative and a good teacher. *Spelunky*'s levels are assembled by an algorithm from hand-made pieces, with rules that guarantee a path through. No one calls the result arbitrary, because **a designer made the building blocks, the rules and the limits**. That is a good model for dealing with generative AI: not "make me a level", but "here are my pieces and my rules".
:::

::: info 🔍 Through a lens: Technology
Schell warns against choosing a technology because it is new, and suggests asking whether it makes a truly new experience possible or only decorates an existing one. For AI: which experience would be *impossible* without it? If you have no answer, use it in the workshop at most and not in the shop window.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The same question, asked too early and in time"
  :actors="[
    { id: 'a', label: 'Ana', icon: '🙋' },
    { id: 'ai', label: 'Assistant', icon: '🤖' },
    { id: 'b', label: 'Ben', icon: '🙋‍♂️' },
    { id: 'p', label: 'Testers', icon: '👥' },
  ]"
  :steps="[
    { from: 'a', to: 'ai', label: 'idea for a game about bees?', say: 'Ana and Ben each want to make a game about bees. Ana asks the assistant straight away.' },
    { from: 'ai', to: 'a', label: 'manage hive, upgrade, seasons', kind: 'res', say: 'She gets a complete concept. Manage the hive, collect resources, upgrade, four seasons. It sounds good.' },
    { from: 'a', to: 'a', label: 'hmm, yes, why not', kind: 'self', say: 'She can think of nothing better, because she now has something in front of her. From here on she improves an average concept.' },
    { from: 'b', to: 'b', label: '20 min alone: bees dance!', kind: 'self', say: 'Ben first spends twenty minutes writing alone. Most of it is nonsense. One line remains. Bees dance to tell others where the flowers are.' },
    { from: 'b', to: 'ai', label: 'one dances, one flies. gaps?', say: 'Only then does he ask, and for something else. One player dances, the other flies there. What have I not thought of?' },
    { from: 'ai', to: 'b', label: 'what if they misread? wind?', kind: 'res', say: 'What happens with a misreading? How is distance danced? What does wind do? Good questions. Now the assistant is working on his idea.' },
    { from: 'b', to: 'ai', label: 'grey-box prototype, 2 players', say: 'And he has a rough prototype for two built that same evening.' },
    { from: 'p', to: 'a', label: 'like that ant game, right?', kind: 'error', say: 'The test. With Ana they say, a bit like that game with the ants.' },
    { from: 'p', to: 'b', label: 'dance again! left? LEFT?', kind: 'res', say: 'With Ben, two people are standing in the room and dancing.' },
    { label: 'Same tool, different order', say: 'The same tool, the same evening. The difference was the first twenty minutes.' },
  ]"
/>

## Try it

List ten tasks from your last week on a project (or in this course). Mark each: *many answers and quickly recognised*, *checkable*, *depends on me*. For which would you use an assistant tomorrow, and for which never again?

## Common pitfalls

::: warning "It sounds good"
It always sounds good. Ask: *what in it is specific to **this** game?* Delete whatever would fit in any other.
:::

::: warning Secret use
If one team member uses AI and nobody knows, the store form will be wrong, and trust is gone. Openness costs less.
:::

## Quiz

<Quiz :questions="[
  { q: 'For which task is an AI assistant least suitable?', options: ['Finding contradictions between two specs', 'Judging whether a scene is moving', 'Building a throwaway prototype'], answer: 1, explain: 'It can describe how something is probably meant. Whether it moves people, only people can show.' },
  { q: 'Why should you write your own version first?', options: ['Because prompts cost money', 'Because the first suggestion works as an anchor and draws you towards the average', 'Because AI would otherwise learn your idea'], answer: 1, explain: 'Whatever is on the table first shapes everything that follows. Let that be your idea.' },
  { q: 'Which rule for the team saves work later on?', options: ['Note for all content whether it is human, assisted or generated', 'Never discuss AI', 'Generate everything and select later'], answer: 0, explain: 'You need these details for store pages, contracts and honest answers to players.' },
]" />

## Key takeaways

- AI pulls **towards the average**, sounds certain, experiences nothing.
- Good for **gaps, contradictions, prototypes, simulations, sorting**. Poor for **idea, taste, fun**.
- **You first, then the question.** The order decides.
- Cheaper features are no reason for more features.
- Make a **written agreement** and mark what was generated.
