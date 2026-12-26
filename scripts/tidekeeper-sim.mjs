// Balance check for the worked capstone (docs/modules/12-capstones/00-worked-example.md).
// Run: npm run sim:tidekeeper    Same seed, same numbers, so the table in the lesson can be checked.
// v1 = first numbers, v2 = after the change described in the lesson.
const VERSIONS = { 
  v1: { village: 5, tired: 2, keepFind: false },
  v2: { village: 6, tired: 1, keepFind: true },
 }
let tiredCost = 0
let keepFind = false // does a find survive when the tide catches you?
const PLACES = [
  { name: 'sandbar', steps: 3, oil: 1 },
  { name: 'wreck', steps: 5, oil: 2 },
  { name: 'reef', steps: 7, oil: 4 },
  { name: 'village', steps: 9, oil: 5 },
]
const NIGHTS = 12
const START_OIL = 3
const STORE = 4 // oil that keeps until the next night
const RUNS = 20000

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Best list of trips for a number of steps (most oil, then fewest steps).
function plan(steps) {
  let best = { oil: 0, used: 0, trips: [] }
  for (const p of PLACES) {
    if (p.steps > steps) continue
    const rest = plan(steps - p.steps)
    const c = { oil: p.oil + rest.oil, used: p.steps + rest.used, trips: [p, ...rest.trips] }
    if (c.oil > best.oil || (c.oil === best.oil && c.used < best.used)) best = c
  }
  return best
}

function gather(tide, planned) {
  let left = tide
  let oil = 0
  let finds = 0
  for (const t of planned.trips) {
    if (t.steps > left && keepFind && t.name === 'village') finds++
    if (t.steps > left) return { oil: oil + Math.floor(t.oil / 2), finds, caught: true } // half the load, wet feet
    left -= t.steps
    oil += t.oil
    if (t.name === 'village') finds++ // a lost object, one page of the story
  }
  return { oil, finds, caught: false }
}

const strategies = {
  careful: (lo) => plan(lo), // trusts the shorter forecast
  bold: (lo, hi) => plan(hi), // trusts the longer one
  'sandbar only': (lo) => ({ trips: Array(Math.floor(lo / 3)).fill(PLACES[0]) }),
}

function run(pick, r) {
  let oil = START_OIL
  let tired = 0
  let ships = 0
  let caughtDays = 0
  let finds = 0
  for (let n = 1; n <= NIGHTS; n++) {
    const tide = 8 + Math.floor(r() * 4) - tired // 8 to 11 steps
    const lo = r() < 0.5 ? tide - 1 : tide // the forecast is always two neighbouring numbers
    const g = gather(tide, pick(lo, lo + 1))
    tired = g.caught ? tiredCost : 0
    caughtDays += g.caught ? 1 : 0
    oil += g.oil
    finds += g.finds
    for (const need of n <= 2 ? [3] : [3, 5]) if (oil >= need) { oil -= need; ships++ }
    oil = Math.min(oil, STORE)
  }
  return { ships, caughtDays, finds }
}

console.log(`Tidekeeper: ${RUNS} runs, 12 nights, 22 ships`)
for (const [version, v] of Object.entries(VERSIONS)) {
  PLACES[3].oil = v.village
  tiredCost = v.tired
  keepFind = v.keepFind
  console.log(`\n${version}: village ${v.village} oil, caught costs ${v.tired} step(s) next day, finds ${v.keepFind ? 'kept' : 'lost'}`)
  for (const [name, pick] of Object.entries(strategies)) {
    const r = rng(7)
    const all = Array.from({ length: RUNS }, () => run(pick, r))
    const s = all.map((x) => x.ships).sort((a, b) => a - b)
    const avg = (k) => (all.reduce((t, x) => t + x[k], 0) / RUNS).toFixed(1)
    console.log(`  ${name.padEnd(13)} ships ${avg('ships')} (10%: ${s[RUNS * 0.1]}, 90%: ${s[RUNS * 0.9]})  finds ${avg('finds')}  days caught ${avg('caughtDays')}`)
  }
}
