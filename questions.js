// Life Science Showdown — UNIT 3: ECOLOGY (Sections 1–7). Used by both the server and the browser.
// Questions go from easy to hard: Level 1 (warm-up) → Level 2 (apply it) → Level 3 (challenge).
// In each item the FIRST choice is correct; buildQuestions() mixes up the answer positions with a fixed seed.
const L1 = 'Level 1: Warm-up', L2 = 'Level 2: Apply it', L3 = 'Level 3: Challenge';
const QBANK = [
  // ---------- LEVEL 1: WARM-UP (key words) ----------
  { t: L1, q: 'What does BIOTIC mean?', c: ['Living or once living', 'Never living', 'Made by people', 'Found only in water'], why: 'Bio = life. Biotic factors are living or once living.' },
  { t: L1, q: 'Which of these is ABIOTIC?', c: ['Sunlight', 'A wolf', 'A tree', 'A mushroom'], why: 'Sunlight was never alive, so it is abiotic.' },
  { t: L1, q: 'All the elk living in Yellowstone make up a…', c: ['Population', 'Community', 'Ecosystem', 'Organism'], why: 'A population is all the members of ONE species in an area.' },
  { t: L1, q: 'An ECOSYSTEM is…', c: ['All the living things plus the non-living things in an area', 'Only the animals in an area', 'One living thing', 'Only the plants in an area'], why: 'Ecosystem = community (all living things) + abiotic factors.' },
  { t: L1, q: 'Grass makes its own food using sunlight. Grass is a…', c: ['Producer', 'Consumer', 'Decomposer', 'Predator'], why: 'Producers make their own food by photosynthesis.' },
  { t: L1, q: 'Mushrooms break down a dead log. Mushrooms are…', c: ['Decomposers', 'Producers', 'Predators', 'Herbivores'], why: 'Decomposers break down dead things and recycle nutrients.' },
  { t: L1, q: 'A HERBIVORE eats…', c: ['Only plants', 'Only animals', 'Plants and animals', 'Dead things only'], why: 'Herbi = plants. Herbivores like elk and rabbits eat only plants.' },
  { t: L1, q: 'Wolves hunt and eat elk. Which one is the PREDATOR?', c: ['The wolf', 'The elk', 'Both', 'Neither'], why: 'The predator is the hunter. The prey (elk) is the hunted.' },
  { t: L1, q: 'In MUTUALISM (+ / +)…', c: ['Both organisms benefit', 'One benefits, one is harmed', 'One benefits, one is not affected', 'Both are harmed'], why: 'MUTUAL = both win, like a bee and a flower.' },
  { t: L1, q: 'A tick drinks a deer’s blood. This is…', c: ['Parasitism', 'Mutualism', 'Commensalism', 'Competition'], why: 'The tick benefits and the deer is harmed: parasitism (+ / −).' },
  { t: L1, q: 'What is CARRYING CAPACITY?', c: ['The largest population an area can support', 'The number of predators', 'How fast animals run', 'The amount of rain'], why: 'Like a bus with 40 seats: it can only carry 40 people.' },
  { t: L1, q: 'Which is a LIMITING FACTOR for a deer population?', c: ['The amount of food', 'The color of the deer', 'The name of the park', 'The day of the week'], why: 'Food, water, space, shelter, predators, and disease limit growth.' },
  { t: L1, q: 'In “grass → elk → wolf”, what do the arrows show?', c: ['The flow of energy', 'Which animal is bigger', 'The flow of water', 'Who is faster'], why: 'Arrows show energy flow. They point to the EATER.' },
  { t: L1, q: 'What is BIODIVERSITY?', c: ['The variety of species in an area', 'The number of rocks in an area', 'The amount of sunlight', 'One kind of plant'], why: 'Bio = life, diversity = variety.' },
  { t: L1, q: 'Which is an example of GROUP BEHAVIOR?', c: ['Wolves hunting together in a pack', 'A tree growing toward light', 'A spider spinning a web alone', 'A rock rolling downhill'], why: 'Group behavior = animals acting together.' },

  // ---------- LEVEL 2: APPLY IT ----------
  { t: L2, q: 'A log fell in the forest and died years ago. Is it biotic or abiotic?', c: ['Biotic, because it was once living', 'Abiotic, because it is dead', 'Abiotic, because it is wood', 'Neither'], why: 'Watch out! A dead log was ONCE living, so it is biotic.' },
  { t: L2, q: 'A pond has fish, frogs, algae, water, mud, and sunlight. Together these are a(n)…', c: ['Ecosystem', 'Population', 'Organism', 'Community'], why: 'Living things + non-living factors = an ecosystem.' },
  { t: L2, q: 'Which order goes from SMALLEST to LARGEST?', c: ['Organism → population → community → ecosystem', 'Population → organism → ecosystem → community', 'Ecosystem → community → population → organism', 'Community → organism → population → ecosystem'], why: '“Only Penguins Can Eat”: Organism, Population, Community, Ecosystem.' },
  { t: L2, q: 'Two wolf packs hunt the SAME herd of elk. Their relationship is…', c: ['Competition', 'Mutualism', 'Commensalism', 'Parasitism'], why: 'Both need the same limited resource: competition (− / −).' },
  { t: L2, q: 'A bird builds a nest in a tree. The tree is not helped or harmed. This is…', c: ['Commensalism', 'Mutualism', 'Parasitism', 'Predation'], why: 'One benefits, the other is not affected: commensalism (+ / 0).' },
  { t: L2, q: 'On a predator–prey graph of hares and lynx, which population usually peaks FIRST?', c: ['The hares (prey)', 'The lynx (predator)', 'Both at the same time', 'Neither'], why: 'Prey increase first. Predators increase after, because they have more food.' },
  { t: L2, q: 'A deer population grows, then levels off at about 300 deer. The carrying capacity is about…', c: ['300 deer', '0 deer', '100 deer', '600 deer'], why: 'Carrying capacity is where the line LEVELS OFF.' },
  { t: L2, q: 'A long drought kills many plants. What happens to the carrying capacity for deer?', c: ['It goes down', 'It goes up', 'It stays the same', 'It doubles'], why: 'Less food and water means the area can support fewer deer.' },
  { t: L2, q: 'In “grass → rabbit → coyote”, the rabbit is a…', c: ['Herbivore (primary consumer)', 'Producer', 'Decomposer', 'Top predator'], why: 'The rabbit eats the producer (grass), so it is a primary consumer.' },
  { t: L2, q: 'A grizzly bear eats berries AND fish. The grizzly bear is a(n)…', c: ['Omnivore', 'Herbivore', 'Carnivore', 'Producer'], why: 'Omnivores eat both plants and animals.' },
  { t: L2, q: 'Producers have 10,000 kcal of energy. About how much reaches the primary consumers?', c: ['1,000 kcal', '10,000 kcal', '100 kcal', '100,000 kcal'], why: '10% rule: divide by 10 for each step up.' },
  { t: L2, q: 'Most of the energy that is NOT passed up a food chain is lost as…', c: ['Heat', 'Light', 'Water', 'Soil'], why: 'About 90% is used for life processes and lost as heat.' },
  { t: L2, q: 'After a forest fire, which plants usually grow back FIRST?', c: ['Grasses and weeds', 'Tall oak trees', 'Mature pine trees', 'Shrubs only'], why: 'Succession starts with grasses and weeds, then shrubs, then trees.' },
  { t: L2, q: 'When wolves returned to Yellowstone, MANY other populations changed. Wolves are a…', c: ['Keystone species', 'Producer', 'Decomposer', 'Invasive species'], why: 'A keystone species has a HUGE effect on its whole ecosystem.' },
  { t: L2, q: 'Why do small fish swim in large schools?', c: ['It confuses predators, so each fish is less likely to be caught', 'It helps them make food', 'It keeps the water warm', 'It makes them swim slower'], why: 'Schooling is a group behavior that increases survival.' },

  // ---------- LEVEL 3: CHALLENGE ----------
  { t: L3, q: 'Grass has 20,000 kcal. In “grass → elk → wolf”, about how much energy reaches the wolf?', c: ['200 kcal', '2,000 kcal', '20 kcal', '20,000 kcal'], why: '20,000 ÷ 10 = 2,000 (elk). 2,000 ÷ 10 = 200 (wolf).' },
  { t: L3, q: 'Algae have 50,000 kcal. Algae → small fish → big fish → heron. About how much energy reaches the BIG FISH?', c: ['500 kcal', '5,000 kcal', '50 kcal', '50,000 kcal'], why: '50,000 → 5,000 (small fish) → 500 (big fish).' },
  { t: L3, q: 'Why are there far FEWER wolves than elk in Yellowstone?', c: ['Less energy is available at higher levels of the food chain', 'Wolves are bigger than elk', 'Elk eat wolves', 'Wolves live longer'], why: 'Only about 10% of energy moves up each level, so the top can support only a few animals.' },
  { t: L3, q: 'Elk eat willow trees, and wolves eat elk. If all the elk disappeared, what would happen to the willows FIRST?', c: ['They would increase', 'They would decrease', 'They would stay the same', 'They would turn into grass'], why: 'Nothing would be eating the willows, so they would grow.' },
  { t: L3, q: 'A lake can support about 500 trout. Scientists add trout until there are 800. What will MOST likely happen?', c: ['The population will drop back toward 500', 'The population will stay at 800', 'The population will grow to 1,600', 'The carrying capacity will become 800'], why: 'Above carrying capacity there is not enough food or space, so the population decreases.' },
  { t: L3, q: 'A kangaroo rat population stayed near 180 for years, then dropped during a 2-year drought. The BEST explanation is…', c: ['The drought reduced food and water', 'More rats were born', 'The carrying capacity went up', 'Predators disappeared'], why: 'Drought is an abiotic change that lowers food and water: a limiting factor.' },
  { t: L3, q: 'On a hare–lynx graph, the lynx peak one year AFTER the hares. Why?', c: ['More hares means more food, so the lynx increase a little later', 'Lynx eat plants', 'Hares eat lynx', 'The two populations are not connected'], why: 'Predators need time to increase after their food (prey) increases.' },
  { t: L3, q: 'Which ecosystem would MOST likely survive a disease that kills one species?', c: ['A rainforest with thousands of species', 'A cornfield with one crop', 'A lawn with one type of grass', 'A tree farm with one kind of pine'], why: 'More biodiversity = more connections = a more stable ecosystem.' },
  { t: L3, q: 'Wolves return → elk decrease → willows grow back → beavers…', c: ['Return and build dams', 'Disappear', 'Eat the wolves', 'Stop eating'], why: 'This chain of changes is a trophic cascade. Beavers use willows to build dams.' },
  { t: L3, q: 'In succession, what comes RIGHT AFTER grasses and weeds?', c: ['Shrubs', 'Mature forest', 'Bare ground', 'Tall trees'], why: 'Bare ground → grasses & weeds → shrubs → young trees → mature forest.' },
  { t: L3, q: 'One wolf catches prey on 10% of hunts. A pack of 8 wolves succeeds on 45% of hunts. What do the data show?', c: ['Larger packs are more successful at hunting', 'Wolves hunt better alone', 'Pack size has no effect', 'Packs never catch prey'], why: 'Evidence: 10% alone vs. 45% in a pack of 8.' },
  { t: L3, q: 'Which is a COST (bad side) of living in a large group?', c: ['Diseases spread more easily', 'More eyes watch for predators', 'Young are protected', 'It is easier to find food together'], why: 'Groups help survival, but disease and competition for food spread faster.' },
  { t: L3, q: 'A remora fish rides on a shark and eats its leftover scraps. The shark is not helped or harmed. This is…', c: ['Commensalism', 'Mutualism', 'Parasitism', 'Predation'], why: 'Only the remora benefits; the shark is not affected (+ / 0).' },
  { t: L3, q: 'A farm grows only ONE kind of banana. A fungus kills almost all of them. Why did this happen?', c: ['Low biodiversity: one disease could wipe out everything', 'High biodiversity', 'Too many decomposers', 'Too much sunlight'], why: 'With only one kind of plant, nothing else keeps the system stable.' },
  { t: L3, q: 'What would happen to a forest if ALL the decomposers disappeared?', c: ['Dead material would pile up and nutrients would not return to the soil', 'Plants would grow faster', 'Predators would increase', 'Nothing would change'], why: 'Decomposers recycle nutrients from dead things back into the soil.' },
];

// Card practice: the first 4 questions teach students how to turn their cards. No points.
const PRACTICE = ['A','B','C','D'].map((L, i) => ({
  t: 'Card practice', practice: true,
  q: `Card test ${i + 1}: Turn your card so the ${L} side is at the TOP, then hold it up.`,
  c: ['A', 'B', 'C', 'D'].map(x => x === L ? `Turn to ${L}!` : '—'),
  ans: i,
  why: `Look for your picture: a ✓ means your card read ${L}. No ✓? Check which letter is at the top and try again.`,
}));

function buildQuestions() {
  // Balanced answer positions: each of A–D is correct about equally often, never 3 in a row.
  let seed = 4;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pos = QBANK.map((_, i) => i % 4);
  for (let k = pos.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [pos[k], pos[j]] = [pos[j], pos[k]]; }
  const bank = QBANK.map((it, i) => {
    const wrong = it.c.slice(1);
    for (let k = wrong.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [wrong[k], wrong[j]] = [wrong[j], wrong[k]]; }
    const c = [...wrong]; c.splice(pos[i], 0, it.c[0]);
    return { id: 'q' + i, t: it.t, q: it.q, why: it.why, c, ans: pos[i] };
  });
  const prac = PRACTICE.map((p, i) => ({ id: 'p' + i, ...p }));
  return { bank, practice: prac, all: [...prac, ...bank] };
}

const STUDENTS = [[1, 'Ben Arama'], [2, 'Ben Carye'], [3, 'Joyce Chehebar'], [4, 'Eli Bendayan'], [5, 'Jacob Fields'],
  [6, 'Zourie Halabi'], [7, 'Raymond Matalon'], [8, 'Neil Saadia'], [9, 'Emerson Shemia'], [10, 'Michael Tebele']];

const SHARED = { QBANK, buildQuestions, STUDENTS, TOPICS: [L1, L2, L3] };
if (typeof window !== 'undefined') window.SHOWDOWN = SHARED;
if (typeof module !== 'undefined') module.exports = SHARED;
