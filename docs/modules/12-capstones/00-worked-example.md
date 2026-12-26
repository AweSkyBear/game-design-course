# Worked example: Tidekeeper

> A complete design package, from the first sentence to the pitch. Read it to see what "finished" means, and what may still be open.

::: info How to read this
*Tidekeeper* was invented for this course. The **playtests are made up** in order to show the format; yours have to be real. The **balance figures are real**: they come from a small simulation in the course project that you can run yourself with `npm run sim:tidekeeper`.
:::

## 1 · One-pager

**Hook**: You run a lighthouse, and you never have enough oil for every ship.

**Experience**: The player is a new lighthouse keeper on a tidal island. They walk out across the sea floor at low tide, burn at night what they found by day, and feel **quiet responsibility**, because each light they keep on means another that stays dark.

```text
        ☾                      DAY   the sea is gone. how far do you dare to walk?
   ___ |▒|                     NIGHT the sea is back. who gets your light?
  /   \|_|   ~ ~  ⛵ ~  ⛴ ~
 /_____\_______________________   sandbar · wreck · reef · drowned village
```

**Pillars**

1. **The sea decides when, you decide how far.** Time is a tide and never a countdown.
2. **Every light is a choice.** You can never help everyone, and never lose by it.
3. **Small gestures instead of big words.** Nobody explains their grief.

**What sets it apart**: management games usually let you grow until scarcity is over. Here it stays, and gains faces.

**Audience & moment**: people who like short narrative games. An evening, or three.

**Frame**: PC, later handhelds · 2 people + music by commission · 10 months · about 10 euros · 3–4 hours

**Not in this game**: combat, sinking ships, a skill tree, base building, a second island.

**Biggest risk**: that choosing between ships feels like arithmetic. Test: paper, four nights, five people.

## 2 · Core loop

```text
   ┌──────────────────── one day, about 15 minutes ───────────────────┐
   ▼                                                                  │
 MORNING              LOW TIDE               NIGHT                 LETTER
 read the sky   →     go out, collect   →    ships signal,    →    someone writes,
 "8 or 9 steps"       turn back in time      give light or not     or nobody does
   │                      │                      │                     │
 information           risk                   values                consequence
```

The four parts each ask something different of the player: *assess, dare, decide, feel*. The letter closes the loop, because it brings **news about a decision** and with it a reason to look at the sky tomorrow.

| Layer | Length | What changes |
| --- | --- | --- |
| Moment | seconds | Walking, the sound of water, how near is it? |
| Day | 15 min | Which places, which ship |
| Three nights | 45 min | A ship returns, a relationship grows |
| Whole | 12 nights | The predecessor's story, from found objects |

## 3 · Rules (excerpt from the GDD)

**Tide.** Each day has **8 to 11 steps**. In the morning the sky names two neighbouring numbers ("8 or 9"), one of which is right. This is [input randomness](/modules/05-systems/03-randomness): luck comes first and the decision after.

**Places.** Each trip begins and ends at the lighthouse.

| Place | Steps there and back | Oil | Also |
| --- | --- | --- | --- |
| Sandbar | 3 | 1 | birds, safe |
| Wreck | 5 | 2 | ship's parts with names |
| Reef | 7 | 4 | beautiful, slippery |
| Drowned village | 9 | 6 | one lost object = one page of the story |

**Caught by the tide.** You are never killed. You wade back, half the load is lost, and tomorrow you have one step less (wet boots). An object from the village stays in your pocket.

**Night.** One ship on the first two nights and two from the third. Small ships need **3 oil**, large ones **5**. Up to **4 oil** keeps until the following night. A ship without light turns round. It does **not** sink.

**Letters.** Each ship has a name, a reason to travel and two possible letters. Four of the ships return.

### Edge cases that were decided

- *No oil at all?* The lamp glimmers. A ship may notice it once, on the first such night. This prevents a hopeless start.
- *A player never goes to the village?* The predecessor's story is told through three letters, thinner but complete.
- *The game is closed at sea?* Saved at each step. Continue exactly there.
- *Ignoring a ship on purpose?* Allowed, and has a letter of its own.

## 4 · Balance: what the simulation found

Three simple strategies, 20,000 runs of 12 nights each, 22 ships in total. **Careful** plans for the shorter forecast, **bold** for the longer one.

| Version 1: village 5 oil, caught = 2 steps, object lost | Ships | Objects | Days caught |
| --- | --- | --- | --- |
| Careful | 15.7 | 7.5 | 0 |
| Bold | 14.3 | 6.4 | 3.0 |
| Sandbar only | 11.2 | 0 | 0 |

A clear finding: **bold was worse at everything**. The forecast looked like a decision and was none. Whoever did the sums always took the lower number.

| Version 2: village 6 oil, caught = 1 step, object kept | Ships | Objects | Days caught |
| --- | --- | --- | --- |
| Careful | 16.9 | 7.5 | 0 |
| Bold | 16.5 | **9.9** | 2.7 |
| Sandbar only | 11.2 | 0 | 0 |

Now there are two sensible ways of playing: **more ships**, or **more of the story**. This is a trade-off between two *different* values, which is what pillar 2 asks for.

What the simulation does **not** know: the glimmer rule, and above all that the choice of ship depends on who is on board. It always gives light to the small one first. No human would do that once a doctor is on the large one. So the figures say only: the scarcity is right. Whether it moves anyone, people have to tell us.

::: tip What to take from this
A short script found this, and simply thinking about the rules had not. Ask the same of your own game: *is there a choice here where one side is always right?*
:::

## 5 · Tests (illustrative)

**Test 1: paper, four nights, three people.** Question: *does the choice of ship feel like arithmetic?*

| Observation | Interpretation | Change |
| --- | --- | --- |
| 3 of 3 took the ship that needed less oil | Ships were only numbers | Name and reason stand *above* the oil cost |
| 2 of 3 asked, "And what happens to the other one?" | There is interest, but no answer | Letters from ships that turned round as well |
| 1 of 3 stopped collecting after a bad day | Hopelessness | The lamp glimmers without oil |

**Test 2: paper + a person as the sea, four nights, four people.** Question: *do players dare to go out further?*

| Observation | Interpretation | Change |
| --- | --- | --- |
| 4 of 4 counted steps with their fingers | They play the number and not the sea | In the digital version: footprints and the waterline instead of a counter; number optional |
| 3 of 4 leaned forward at step 7 | The tension works | Leave it alone |
| 2 of 4 told each other about the doctor afterwards | The experience statement is right | Doctor returns on night 9 |

## 6 · Detailed piece: night 5

**Before**: the forecast says "9 or 10". For the first time the village is probably safe.
**Ships**: *Marigold*, small (3 oil): a boy is bringing home a goat. *St. Brannock*, large (5 oil): a doctor on the way to the mainland hospital.
**Typical stock**: 6 to 8 oil. Enough for either and seldom for both. That is intended.

| Decision | That night | Letter in the morning | Later |
| --- | --- | --- | --- |
| Only *Marigold* | A tiny lamp swings in greeting | Drawing of a goat, in crayon | The goat grazes on the island on night 8 |
| Only *St. Brannock* | The horn sounds twice, deep | One sentence: "Arrived in time." | The doctor returns on night 9 |
| Both | Two lights, side by side | Both letters | Empty lamp, a hard night 6 |
| None | Two ships turn round in the dark | No letter. The post boat arrives all the same | The predecessor's diary has an entry about a night like this |

**Interest curve**: a hook (the sky is favourable) → tension (the way back from the village) → calm (filling the lamp) → climax (two signals at the same time) → resolution (letter).

**Tone, an example**: not *"You saved my life!"*, but *"The goat is fine. She has eaten your envelope, so this is a new one."*

## 7 · Feedback, sound, accessibility

- The **waterline** is the clock: it gets louder, nearer, and the colour of the sand gets darker. Three channels, so that no single sense is required.
- Turning the lamp takes **two seconds longer** than necessary. It is meant to have weight.
- Can be played with one hand. No reaction tests. Text in three sizes and a readable font.
- "Calm sea": an option for a fixed ten steps a day. No comment, no lost content.

## 8 · Production

| Phase | Duration | Gate: continue if… |
| --- | --- | --- |
| Concept, paper | 3 weeks | 3 of 4 testers retell a ship **by name** |
| Preproduction, night 1–2 at final quality | 10 weeks | Walking is pleasant without a goal; one night costs at most 6 working days |
| Production, nights 3–12 | 14 weeks | Playable from start to finish by week 8, however rough |
| Beta, languages, demo | 7 weeks | 10 strangers finish it without a crash |
| Launch and after | 4 weeks | – |

Together 38 weeks, plus 5 weeks of buffer: about ten months.

**Cuts prepared in advance**, in this order: 1. weather variants · 2. reef as a separate place · 3. nights 10–11 (12 becomes 10).

**Risks**

| Risk | Early sign | What we do |
| --- | --- | --- |
| Letters eat up all the time | Night 1 costs more than 6 days | Fewer returning ships, not shorter letters |
| Too sad | Testers take a break and do not return | Goat first. Humour in every second letter |
| Too short for the price | "Lovely, but…" in the demo | Second playthrough with the predecessor's diary |

## 9 · Decision log (excerpt)

- **Ships do not sink.** Because: in the first draft testers would have been punished, not moved. Rejected: rescue scenes. We would change it if nobody hesitates.
- **No upgrades.** Because: any upgrade works against pillar 2. Rejected: a bigger tank. *The hardest cut.*
- **Village object survives the tide.** Because: simulation, version 1. Rejected: a shorter route.
- **Post boat instead of radio.** Because: a letter comes *afterwards*. A radio would be a conversation.
- **No generated letters at run time.** Because: each one has to be meant. Forty written ones are enough.

## 10 · AI log

| Used for | Result |
| --- | --- |
| Gap finder on the rules | Found "What if there is no oil on night 1?" → glimmer rule |
| Simulation script | Found the dominated choice; checked by hand with one day |
| Letters | **Not used** |
| Picture ideas | **Not used**, own sketches |

This log is part of the invented example too, though the simulation is real.

## 11 · Pitch, in one minute

> "You run a lighthouse, and never have enough oil for every ship. By day the sea disappears, and you walk out across the sea floor, as far as you dare. At night two ships signal, and you can light the way for one. In the morning a letter comes. Sometimes it is about a goat. Three hours, two people, ten months. We have tested the core on paper, and people still talk about the doctor afterwards. Now we need four months for the first two nights at final quality."

## ▶ Walkthrough

<SequencePlayer
  title="One day in Tidekeeper"
  :actors="[
    { id: 'p', label: 'Player', icon: '🎮' },
    { id: 'sea', label: 'Sea', icon: '🌊' },
    { id: 'l', label: 'Lamp', icon: '🗼' },
    { id: 's', label: 'Ships', icon: '⛵' },
  ]"
  :steps="[
    { from: 'sea', to: 'p', label: 'sky: 9 or 10 steps', kind: 'event', say: 'Morning of the fifth day. The sky says nine or ten steps. One of them is right.' },
    { from: 'p', to: 'p', label: 'the village takes exactly 9', kind: 'self', say: 'The drowned village takes exactly nine. So it is safe today, even if it is the lower number.' },
    { from: 'p', to: 'sea', label: 'walks out, 9 steps', say: 'They walk out, past the wreck, further than ever before.' },
    { from: 'sea', to: 'p', label: '6 oil + a small shoe', kind: 'res', say: 'Six oil. And a small shoe, which gets no comment.' },
    { from: 'sea', to: 'p', label: 'water at the last sandbank', kind: 'event', say: 'On the way back the water is already lapping at the last sandbank. Nobody shows a timer. You can hear it.' },
    { from: 'p', to: 'l', label: 'fills the lamp: 7 oil', say: 'Evening. With what was left from yesterday there are seven oil in the lamp.' },
    { from: 's', to: 'l', label: 'Marigold 3, St. Brannock 5', kind: 'event', say: 'Two signals at the same time. A boy with a goat needs three. A doctor needs five. Together that is eight.' },
    { from: 'p', to: 'l', label: 'one oil short', kind: 'error', say: 'One oil short. That is the whole game in one moment.' },
    { from: 'l', to: 's', label: 'light for the doctor', say: 'The lamp turns slowly towards the doctor. Slower than it would have to.' },
    { from: 's', to: 'p', label: 'letter: arrived in time', kind: 'res', say: 'In the morning a letter comes. One sentence. Arrived in time. And somewhere a goat is not at home yet.' },
  ]"
/>

## What is still open, and why that is fine

- Do twelve nights carry it, or are ten better? Only the vertical slice can answer that.
- Does the walking feel good? Paper cannot say.
- Is "quiet responsibility" an experience people pay 10 euros for? The demo will show.

A design package does not answer everything. It shows **which questions are left**, and how you will answer them.

## Try it

Play the role of the [opponent](/modules/11-ai/02-design-partner) yourself: why will *Tidekeeper* fail? Write down three reasons and a cheap test for each. After that, start on your own.
