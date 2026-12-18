/* =====================================================================
   NUTRIMATCH — ALL YOUR CONTENT LIVES IN THIS FILE
   ---------------------------------------------------------------------
   To update the site you only ever edit THIS file (and index.html for the
   About page text). Never touch app.js unless something is broken.

   HOW TO ADD THINGS  (copy a block, paste it, change the words)
   - New symptom   -> copy one { ... }, paste it inside SYMPTOMS below
   - New article   -> copy one { ... }, paste it at the TOP of ARTICLES
   - New recipe    -> copy one { ... }, paste it at the TOP of RECIPES
   - Every { ... } block must end with a comma after the closing brace  },
   - Text goes inside 'single quotes' (symptoms/recipes) or `backticks`
     (articles). If your text contains an apostrophe, use the backtick
     version, or write it as \' inside single quotes.
   - isFree: true  = visible to everyone.   isFree: false = Pro only.
   - Categories for the Symptoms filter buttons are created automatically
     from the "category" of each symptom — no other change needed.
   ===================================================================== */

const SITE = {
  price: '£7.99',   // shown everywhere on the site as £7.99/mo
  stripeLink: 'https://buy.stripe.com/14A14f3aU0Mf3KC9QcfnO00'
};

// Top navigation. "title" + "intro" make the heading box on that tab.
const TABS = [
  { id: 'about',       label: 'About NutriMatch' },
  { id: 'symptoms',    label: 'Symptoms & Remedies' },
  { id: 'discoveries', label: 'Recent Discoveries',
    title: 'Recent Discoveries & Scientific Digests',
    intro: 'Evidence-informed insights, clinical updates, and recent studies breaking down how food heals your body.' },
  { id: 'recipes',     label: 'Weekly Recipes',
    title: 'Weekly Therapeutic Recipes',
    intro: 'Nutrient-dense, gut-friendly recipes designed with dietary options and precise ingredient swaps.' }
];

/* ---------------------------------------------------------------------
   SYMPTOMS & REMEDIES
   Template:
   {
       id: 'unique-short-name',
       title: 'Symptom name',
       category: 'Energy',          // reuse an existing category or invent one
       isFree: false,
       deficiency: 'Which nutrient(s)',
       rda: 'Daily targets',
       portion: 'Exact food portions',
       biohack: 'Absorption tip',
       herbal: 'Remedy and how to prepare it'
   },
   --------------------------------------------------------------------- */
const SYMPTOMS = [
    // --- ENERGY (3) ---
    {
        id: 'lethargy',
        title: 'Lethargy & Fatigue',
        category: 'Energy',
        isFree: true,
        deficiency: 'Iron, Vitamin B12, or Magnesium',
        rda: 'Iron: ~8–18 mg/day | B12: ~2.4 mcg/day | Magnesium: ~320–420 mg/day',
        portion: 'Cooked Lentils (1 cup / ~198g = ~6.6 mg Iron) OR Pumpkin Seeds (30g = ~150 mg Magnesium)',
        biohack: 'Pair non-heme iron sources with Vitamin C rich foods (lemon squeeze or bell peppers) to boost absorption by up to 300%. Avoid tea/coffee within 1 hour of meals.',
        herbal: 'Nettle leaf tea is a traditional herbal infusion. To make it, steep 1-2 tsp of dried nettle in 250ml of boiling water for 10 minutes.'
    },
    {
        id: 'chronic-fatigue',
        title: 'Adrenal Exhaustion & Burnout',
        category: 'Energy',
        isFree: false,
        deficiency: 'Vitamin B5 (Pantothenic Acid) & Adaptogens',
        rda: 'Vitamin B5: ~5 mg/day (adult target)',
        portion: 'Avocado (1 medium / ~150g = ~2 mg B5) OR Wild Salmon (150g = ~2.8 mg B5)',
        biohack: 'Combine healthy fats with sea salt to support adrenal cortex output during peak stress windows.',
        herbal: 'Ashwagandha is a traditional Ayurvedic herb. A common home preparation is to simmer 1 tsp of powdered root in plant milk for 10 minutes. Not suitable in pregnancy, and it can interact with some medicines, so check with a pharmacist first.'
    },
    {
        id: 'cold-extremities',
        title: 'Cold Hands & Feet',
        category: 'Energy',
        isFree: false,
        deficiency: 'Iron & Circulation Factors',
        rda: 'Iron: ~8–18 mg/day | Cocoa Flavanols: ~200 mg/day for endothelial circulation',
        portion: 'Dark Cocoa Powder (2 tbsp / ~10g = ~1.8 mg Iron + Cocoa Flavanols) OR Sesame Seeds (30g = ~4 mg Iron)',
        biohack: 'Combine vasodilating cocoa flavanols with warm water or ginger to improve peripheral blood flow.',
        herbal: 'Ginkgo and cinnamon infusion: steep 1 tsp of dried ginkgo with a cinnamon stick in hot water. Ginkgo can interact with blood-thinning medicines, so check with a pharmacist before using it.'
    },

    // --- MUSCULOSKELETAL (3) ---
    {
        id: 'muscle-cramps',
        title: 'Muscle Cramps & Spasms',
        category: 'Musculoskeletal',
        isFree: true,
        deficiency: 'Magnesium or Potassium',
        rda: 'Magnesium: ~320–420 mg/day | Potassium: ~2,600–3,400 mg/day',
        portion: 'Raw Almonds (1/2 cup / ~70g = ~190 mg Magnesium) OR Cooked Spinach (1 cup = ~840 mg Potassium)',
        biohack: 'Consume magnesium prior to bedtime to support muscular relaxation and parasympathetic tone.',
        herbal: 'Chamomile tea is a traditional evening drink. Steep 2 tsp of dried chamomile flowers in hot water for 10 minutes. Frequent cramps are worth mentioning to your GP.'
    },
    {
        id: 'joint-stiffness',
        title: 'Joint Stiffness & Inflammation',
        category: 'Musculoskeletal',
        isFree: false,
        deficiency: 'Curcuminoids & Omega-3 Fats (ALA)',
        rda: 'Omega-3 ALA: ~1.1–1.6 g/day | Curcumin Active Dose: ~500–1,000 mg/day',
        portion: 'Fresh Turmeric Root (5g grated = ~150 mg active Curcumin) OR Flaxseed Oil (1 tbsp = ~7g ALA)',
        biohack: 'Always heat fresh turmeric with a pinch of black pepper and a healthy fat (coconut oil) for optimal absorption.',
        herbal: 'Turmeric golden milk is a traditional recipe. Simmer 1 tsp of turmeric, a pinch of black pepper and 1/2 tsp of cinnamon in plant milk. Check with a pharmacist first if you take blood-thinning medicines.'
    },
    {
        id: 'muscle-weakness',
        title: 'Low Muscle Tone & Recovery Lag',
        category: 'Musculoskeletal',
        isFree: false,
        deficiency: 'Amino Acids & Vitamin D3',
        rda: 'Protein: ~0.8–1.2 g/kg body weight | Vitamin D3: ~600–2,000 IU/day',
        portion: 'Pumpkin Seeds (40g = ~12g Protein + ~230 mg Magnesium) OR Pastured Eggs (2 large = ~12g Protein)',
        biohack: 'Consume complete proteins alongside vitamin D-rich foods within 2 hours post-exertion for cellular repair.',
        herbal: 'Alfalfa infusion: steep 1 tsp of dried alfalfa leaves in hot water for 15 minutes. Alfalfa is not suitable for everyone, so check with a pharmacist if you take medication or have an autoimmune condition.'
    },

    // --- IMMUNE SYSTEM (3) ---
    {
        id: 'immunity',
        title: 'Frequent Colds & Low Immunity',
        category: 'Immune System',
        isFree: true,
        deficiency: 'Vitamin C or Zinc',
        rda: 'Vitamin C: ~75–90 mg/day | Zinc: ~8–11 mg/day',
        portion: 'Yellow Bell Pepper (1/2 medium pepper / ~75g = ~137 mg Vitamin C) OR Raw Pumpkin Seeds (30g = ~2.2 mg Zinc)',
        biohack: 'Consume bell peppers raw rather than cooked, as thermal heating degrades water-soluble Vitamin C.',
        herbal: 'Elderberry and echinacea decoction: simmer 1 tsp of dried elderberries for 10 minutes (elderberries must be cooked, never eaten raw), then steep with echinacea root.'
    },
    {
        id: 'slow-healing',
        title: 'Slow Wound Healing & Skin Vulnerability',
        category: 'Immune System',
        isFree: false,
        deficiency: 'Zinc & Protein Matrix',
        rda: 'Zinc: ~8–11 mg/day | Bioavailable Amino Acids',
        portion: 'Oysters (3 medium = ~16 mg Zinc) OR Hemp Seeds (3 tbsp / ~30g = ~3 mg Zinc)',
        biohack: 'Pair plant-based zinc sources with organic apple cider vinegar to lower gastric pH and increase assimilation.',
        herbal: 'Calendula tea: steep 1 tsp of dried calendula petals in hot water for 8 minutes. Wounds that are slow to heal should be checked by a GP or pharmacist.'
    },
    {
        id: 'respiratory-congestion',
        title: 'Mucus Buildup & Sinus Congestion',
        category: 'Immune System',
        isFree: false,
        deficiency: 'Bioflavonoids (Quercetin) & Mucolytic Nutrients',
        rda: 'Quercetin Target: ~500 mg/day during immune challenge',
        portion: 'Fresh Horseradish (1 tsp grated) OR Red Onions (1/2 medium = ~25 mg Quercetin)',
        biohack: 'Pair raw pungent alliums with lemon juice to activate volatile oils that clear upper respiratory pathways.',
        herbal: 'Thyme and mullein steam: pour just-boiled water over dried thyme and mullein, then inhale the steam under a towel for up to 5 minutes. Take care with hot water and do not use with children. If congestion lasts more than a few weeks, see your GP.'
    },

    // --- GUT & BRAIN (3) ---
    {
        id: 'bloating',
        title: 'Bloating & Slow Digestion',
        category: 'Gut & Brain',
        isFree: false,
        deficiency: 'Digestive Enzymes & Probiotic Fiber',
        rda: 'Dietary Fiber: ~25–30 g/day | Active Fermented Foods: 1–2 servings daily',
        portion: 'Papaya (1 cup diced / ~140g = ~250 mg natural Papain) OR Fermented Sauerkraut (2 tbsp / ~30g)',
        biohack: 'Eat digestive enzymes/bitters 15 minutes before heavy protein meals to prime gastric acid production naturally.',
        herbal: 'Ginger and fennel tea is a traditional after-meal drink. Steep 1 tsp of grated fresh ginger and 1/2 tsp of crushed fennel seeds in 250ml of hot water. Persistent bloating is worth mentioning to your GP.'
    },
    {
        id: 'brain-fog',
        title: 'Brain Fog & Poor Focus',
        category: 'Gut & Brain',
        isFree: false,
        deficiency: 'Omega-3 Fatty Acids (ALA) & B-Complex',
        rda: 'Omega-3 ALA: ~1.1–1.6 g/day | Vitamin B12: ~2.4 mcg/day',
        portion: 'Walnuts (1/4 cup / ~30g = ~2.5g ALA) OR Chia Seeds (2 tbsp / ~28g = ~5g ALA)',
        biohack: 'Grind chia and flax seeds before consumption to break the fibrous outer shell and access interior lipids.',
        herbal: 'Rosemary infusion (traditionally paired with gotu kola): steep 1 tsp of dried rosemary in hot water. Check with a pharmacist before adding gotu kola if you take medication.'
    },
    {
        id: 'leaky-gut',
        title: 'Intestinal Permeability & Reflux Tendency',
        category: 'Gut & Brain',
        isFree: false,
        deficiency: 'L-Glutamine & Butyrate Precursors',
        rda: 'L-Glutamine: ~5–10 g/day | Resistant Starch: ~15–20 g/day',
        portion: 'Cabbage Juice (100ml raw pressed = ~50mg natural Vitamin U [S-methylmethionine] & free L-glutamine amino acids) OR Cooked/Cooled Potatoes (1 medium = ~3.5g Resistant Starch)',
        biohack: 'Drink raw cabbage juice on an empty stomach to deliver natural S-methylmethionine (Vitamin U) to mucosal linings.',
        herbal: 'Slippery elm tea: mix 1 tsp of slippery elm powder into warm water. Slippery elm can slow the absorption of medicines, so take it apart from them and check with a pharmacist. Ongoing reflux should be checked by your GP.'
    },

    // --- NERVOUS SYSTEM (3) ---
    {
        id: 'insomnia',
        title: 'Sleep Disturbances & Insomnia',
        category: 'Nervous System',
        isFree: false,
        deficiency: 'Tryptophan & Magnesium',
        rda: 'Tryptophan: ~250–400 mg/day | Magnesium: ~320–420 mg/day',
        portion: 'Tart Cherry Juice (200ml = ~9 mcg natural Melatonin) OR Pumpkin Seeds (30g = ~160 mg Tryptophan precursor)',
        biohack: 'Combine tryptophan foods with a small complex carbohydrate portion to increase blood-brain barrier uptake.',
        herbal: 'Valerian root and lemon balm tea: steep 1 tsp of dried valerian root for 12 minutes, adding lemon balm if you like. Valerian can cause drowsiness, so avoid driving afterwards, and check with a pharmacist if you take other sedating medicines.'
    },
    {
        id: 'anxiety',
        title: 'Mild Anxiety & Nervous Tension',
        category: 'Nervous System',
        isFree: false,
        deficiency: 'GABA Precursors & Vitamin B6',
        rda: 'Vitamin B6: ~1.3–1.7 mg/day',
        portion: 'Sunflower Seeds (30g = ~0.4 mg B6) OR Cooked Chickpeas (1/2 cup / ~82g = ~0.6 mg B6)',
        biohack: 'Pair B6-rich sources with whole grains to encourage steady serotonin and GABA synthesis.',
        herbal: 'Passionflower tea: steep 1.5g of dried passionflower herb for 8 minutes. It can cause drowsiness and is not suitable in pregnancy. Ongoing anxiety deserves a conversation with your GP.'
    },
    {
        id: 'headaches',
        title: 'Tension Headaches',
        category: 'Nervous System',
        isFree: false,
        deficiency: 'Hydration Electrolytes & Riboflavin (B2)',
        portion: 'Coconut Water (300ml = ~600 mg Potassium) + Almonds (30g = ~0.3 mg Riboflavin)',
        rda: 'Riboflavin (B2): ~1.1–1.3 mg/day | Potassium: ~2,600–3,400 mg/day',
        biohack: 'Consume electrolyte-rich fluid alongside a small pinch of unrefined sea salt at the onset of tension.',
        herbal: 'Feverfew infusion: steep 1 tsp of dried feverfew leaves in 200ml of boiling water. Not suitable in pregnancy. Frequent or severe headaches should be checked by your GP.'
    },

    // --- APPEARANCE (3) ---
    {
        id: 'hair-skin-nails',
        title: 'Brittle Hair & Weak Nails',
        category: 'Appearance',
        isFree: false,
        deficiency: 'Biotin, Silica & Zinc',
        rda: 'Biotin: ~30 mcg/day | Zinc: ~8–11 mg/day',
        portion: 'Cooked Oats (1 cup / ~234g = ~15 mcg Biotin) OR Sunflower Seeds (30g = ~1.5 mg Zinc)',
        biohack: 'Ensure adequate stomach acid levels to liberate bound zinc and silica from plant fibers.',
        herbal: 'Horsetail tea: steep 1 tsp of dried horsetail herb for 15 minutes. Check with a pharmacist before using it regularly.'
    },
    {
        id: 'mouth-sores',
        title: 'Mouth Sores & Angular Cheilitis',
        category: 'Appearance',
        isFree: false,
        deficiency: 'Riboflavin (B2) or Folate',
        rda: 'Folate: ~400 mcg DFE/day | Riboflavin (B2): ~1.1–1.3 mg/day',
        portion: 'Nutritional Yeast (1 tbsp / ~10g = ~5 mg B2 + ~240 mcg Folate) OR Asparagus (1/2 cup = ~130 mcg Folate)',
        biohack: 'Avoid ultra-processed refined sugars which deplete active B-vitamin cofactors during metabolism.',
        herbal: 'Calendula and sage rinse: cool an infusion of calendula flowers and use it as a mouth rinse without swallowing. Sores that do not clear up should be checked by a dentist or GP.'
    },
    {
        id: 'dull-skin',
        title: 'Dry & Dehydrated Complexion',
        category: 'Appearance',
        isFree: false,
        deficiency: 'Essential Fatty Acids & Vitamin E',
        rda: 'Vitamin E: ~15 mg/day | Linoleic Acid: ~11–14 g/day',
        portion: 'Raw Walnuts (30g = ~2.5g ALA) OR Sunflower Seeds (30g = ~7.4 mg Vitamin E)',
        biohack: 'Pair raw seed oils with antioxidant-rich berries to protect dermal lipids from oxidative breakdown.',
        herbal: 'Burdock root tea: simmer 1 tsp of dried burdock root for 10 minutes.'
    }
];

/* ---------------------------------------------------------------------
   RECENT DISCOVERIES (newest first)
   Template:
   {
       id: 'unique-short-name',
       isFree: false,
       category: 'Topic label',
       date: 'December 2026',
       title: `Headline`,
       summary: `Main paragraph. You can use <strong>bold</strong>.`,
       reference: `Author, "Title," Journal (Year).`,
       benefit: `The Benefit sentence.`,
       implement: `How to Implement sentence.`,
       teaser: `Text on the lock screen (optional).`
   },
   --------------------------------------------------------------------- */
const ARTICLES = [
    {
        id: 'scfa-neuro-inflammation',
        isFree: true,
        category: `Gut-Brain Axis (Free Preview)`,
        date: `October 2026`,
        title: `Short-Chain Fatty Acids (SCFAs) and Neuro-Inflammation`,
        summary: `Recent findings highlight how fermentable fibers from legumes and cooked/cooled resistant starches yield high concentrations of <strong>butyrate</strong> (a beneficial compound produced by gut bacteria that acts like natural spackle to repair holes in your gut wall). Butyrate directly influences gut lining integrity, reducing systemic low-grade inflammation (body-wide irritation) often misdiagnosed as functional acid reflux or IBS.`,
        reference: `Bourassa et al., "Butyrate, neuroepigenetics and the gut-brain axis," Neuroscience Letters (2016); updated in Gut Microbiome & Neuro-Inflammation Reviews (2026).`,
        benefit: `Feeds good gut bacteria to rebuild leaky intestinal walls, calming digestion issues like bloating, acid reflux, and brain fog.`,
        implement: `Cook potatoes, rice, or oats, let them cool down in the fridge overnight, and eat them cold or gently reheated. Cooling converts the starch into gut-healing fiber fuel.`
    },
    {
        id: 'piperine-curcumin',
        isFree: false,
        category: `Nutrient Synergies`,
        date: `September 2026`,
        title: `Piperine and Curcumin Bioavailability Enhancement`,
        summary: `Clinical trials confirm that co-administering <strong>piperine</strong> (the active compound in black pepper) with <strong>curcumin</strong> (the active anti-inflammatory compound in turmeric) inhibits <strong>hepatic glucuronidation</strong> (the liver's natural flushing process that normally clears nutrients out before your cells can use them), raising serum curcumin bioavailability (absorption rate into your bloodstream) by up to 2,000%.`,
        reference: `Shoba et al., "Influence of piperine on the pharmacokinetics of curcumin," Planta Medica; validated in Clinical Phytotherapy (2026).`,
        benefit: `Supercharges turmeric's natural anti-inflammatory powers to relieve joint pain, gut inflammation, and muscle soreness.`,
        implement: `Whenever cooking with ground or fresh turmeric (in teas, soups, or golden milk), always add a tiny pinch of freshly cracked black pepper and a splash of healthy fat (like olive or coconut oil) to lock in maximum absorption.`,
        teaser: `Unlock clinical breakdown, scientific references, and exact culinary implementation steps with Pro.`
    },
    {
        id: 'magnesium-forms',
        isFree: false,
        category: `Micronutrient Timing`,
        date: `August 2026`,
        title: `Magnesium Glycinate vs. Citrate for Sleep & Acid Sensitivity`,
        summary: `Comparative study indicates that highly chelated <strong>magnesium glycinate</strong> (magnesium bound to the calming amino acid glycine) minimizes gastrointestinal motility irritation (stomach cramping, diarrhea, and digestive rush) compared to oxide or citrate forms, making it optimal for individuals prone to gastric sensitivity.`,
        reference: `Siebrecht, S., "Magnesium Bisglycinate: Bioavailability and Tolerance in Gastrointestinal Disorders," Journal of Applied Nutritional Science (2026).`,
        benefit: `Deeply relaxes tense muscles and promotes restful sleep without triggering acid reflux, stomach cramps, or emergency trips to the bathroom.`,
        implement: `Take Magnesium Glycinate roughly 30–60 minutes before bed alongside a small glass of water, or focus on dietary magnesium like raw pumpkin seeds (30g) or almonds in the evening.`,
        teaser: `Unlock clinical breakdown, scientific references, and exact dietary steps with Pro.`
    }
];


/* ---------------------------------------------------------------------
   WEEKLY RECIPES (newest first)
   Same fields as the banana bread below. Add  isFree: true,  to any recipe
   you want everyone to see as a free sample.
   --------------------------------------------------------------------- */
const RECIPES = [
    {
        id: 'easy-chicken-jalfrezi',
        image: 'images/chicken-jalfrezi.jpg',
        imageAlt: 'Chicken jalfrezi in a rich tomato sauce served with yellow basmati rice and a gluten-free flatbread',
        title: 'Easy Jalfrezi with Rice (Vegan, Tofu or Chicken)',
        category: 'Mains',
        prepTime: '10 mins prep + about 15 mins simmering with the chicken',
        servings: '2 servings',
        baseIngredients: [
            '1 tin (400g) plum tomatoes',
            '1 heaped tablespoon mild curry powder',
            '2 fresh green chillies, finely diced (use more or less to taste)',
            '1 tsp turmeric',
            '1 onion, diced',
            '1 pepper, cut into pieces about 2cm x 2cm (red works well, but any colour is fine)',
            '150ml light coconut milk',
            '1 chicken breast, diced (or diced tofu for a vegan version)',
            'Basmati rice (or rice of your choice), to serve',
            'Gluten-free flatbread, to serve (optional)'
        ],
        substitutions: [
            { ingredient: 'Protein', option: 'Swap the chicken for tofu to make it vegan, or leave the protein out and have it as a vegetable curry.' },
            { ingredient: 'Rice', option: 'Basmati or any rice you like. Always rinse it 3 times before boiling.' },
            { ingredient: 'Curry powder', option: 'I use Lidl\'s mild curry powder, which is gluten-free. Always check the label, as some blends contain wheat.' },
            { ingredient: 'Flatbread', option: 'I like it with a gluten-free flatbread. Sainsbury\'s often has reduced free-from breads, which are worth freezing.' },
            { ingredient: 'Chillies', option: 'I like it spicy. Use more or fewer chillies to suit you.' }
        ],
        instructions: [
            'Rinse your rice 3 times under cold water before you boil it.',
            'Tip the tinned tomatoes into a pan and cut them up in the pan.',
            'Add the curry powder, green chillies and turmeric, then simmer.',
            'Add the diced onion and peppers and simmer until they are soft.',
            'Stir in the coconut milk.',
            'Add the diced chicken breast (or tofu) and simmer for 15 minutes, until the chicken is cooked through with no pink meat.',
            'Cook the rice following the packet instructions and serve alongside.'
        ],
        benefit: 'Made from tinned tomatoes, fresh onion, peppers, chillies and spices instead of a jar sauce, so it is simple and fresh. Gluten-free and dairy-free when made with a gluten-free curry powder (check your labels). Easy to make vegan by swapping the chicken for tofu.'
    },
    {
        id: 'homemade-chicken-stock-cubes',
        title: 'Homemade Chicken Stock Cubes',
        category: 'Basics',
        prepTime: '4-6 hrs gentle simmer + reducing + setting overnight',
        servings: 'Makes 4-6 cubes',
        baseIngredients: [
            '1 roast chicken carcass, with the meat removed',
            'Water, enough to cover the carcass',
            'Salt and pepper, a small pinch (the stock gets stronger as it reduces)'
        ],
        substitutions: [
            { ingredient: 'Re-using the bones', option: 'You can boil the same carcass up to 3 times. Each batch comes out lighter in flavour and sets less firmly, so the first batch gives the richest cubes. Use the later batches in soups.' },
            { ingredient: 'Storage', option: 'Container or ice cube tray, whichever you have.' }
        ],
        instructions: [
            'Put the carcass in a large pan, cover with water and add a small pinch of salt and pepper.',
            'Bring to the boil, then turn down to a low heat and leave to simmer gently for 4-6 hours.',
            'Drain the liquid into a clean pan and throw away the bones.',
            'Simmer the liquid until it has reduced right down and is concentrated.',
            'Pour into a container or an ice cube tray and leave to cool, then refrigerate. It should set into a jelly.',
            'Once set, pop out the cubes. Keep them in the fridge for a few days, or freeze them for longer.'
        ],
        benefit: 'Made from just a roast chicken carcass, water, salt and pepper, so there is nothing added and it is naturally gluten-free and dairy-free. Simmering the bones slowly releases gelatin, a protein, which is why a good stock sets to a jelly in the fridge, and the stock also contains small amounts of minerals from the bones. Research on the health effects of bone broth itself is still limited. A great way to use the carcass after a roast.'
    },
    {
        id: 'easy-strawberry-compote',
        isFree: true,
        title: 'Easy Strawberry Compote',
        category: 'Toppings',
        prepTime: '20-30 mins simmering',
        servings: '6 servings of 2-3 tablespoons (about 20 kcal each)',
        baseIngredients: [
            '1 punnet (400g) reduced or slightly soft strawberries',
            '2 pumps sugar-free vanilla syrup (optional)'
        ],
        substitutions: [
            { ingredient: 'Sugar-free vanilla syrup', option: 'Optional. Leave it out for a compote made from strawberries only.' }
        ],
        instructions: [
            'Add the strawberries to a saucepan (discard any that are mouldy).',
            'Simmer for 20-30 minutes until they break down to a liquid consistency.',
            'Stir in the vanilla syrup, if using.',
            'Spoon over your yoghurt bowl.'
        ],
        benefit: 'A great way to use up reduced strawberries instead of throwing them away. It has roughly 8-10g of sugar per 100g, compared with around 61g per 100g in the supermarket strawberry jams I checked, and about 40-50 kcal per 100g compared with around 260. Gluten-free and dairy-free (check the syrup label). Calorie and sugar figures are estimates.'
    },
    {
        id: 'homemade-chicken-soup',
        image: 'images/chicken-soup.jpg',
        imageAlt: 'A bowl of homemade chicken soup with shredded chicken, carrot and celery',
        title: 'Homemade Chicken Soup',
        category: 'Soups',
        prepTime: 'A few hours simmering the stock, then cook until the veg is soft',
        servings: '4 servings (about 190 kcal each)',
        baseIngredients: [
            'A food bag full of vegetable scraps and peelings',
            'Water, enough to cover the scraps',
            'Salt and pepper, to taste',
            '1 onion, finely diced',
            '2 medium potatoes, cubed',
            '2 carrots, cubed',
            '1 tbsp olive spread (optional, for extra savoury flavour)',
            'Homemade stock cubes, or 2 chicken stock cubes',
            '2 whole chicken breasts'
        ],
        substitutions: [
            { ingredient: 'Stock cubes', option: 'Use your homemade stock cubes if you have them. If not, 2 Knorr chicken stock cubes work (they are listed as gluten-free in UK supermarkets and contain celery).' },
            { ingredient: 'Olive spread', option: 'Optional. Check the label if you need it dairy-free.' }
        ],
        instructions: [
            'Save your vegetable scraps and peelings until you have a food bag full.',
            'Boil the scraps in a saucepan of water with salt and pepper, then leave to simmer for a few hours. Taste until you are happy with the flavour.',
            'Drain off the scraps and keep the stock.',
            'Add the diced onion, cubed potato and cubed carrots to the stock.',
            'Add your homemade stock cubes (or 2 chicken stock cubes) and the olive spread, if using.',
            'Simmer until you are happy with the flavour and the veg is soft.',
            'Add the chicken breasts and cook on low until cooked through, with no pink meat. Remove, shred, then stir back in.'
        ],
        benefit: 'Uses up vegetable scraps and peelings that would normally be thrown away, with a homemade stock as the base. Gluten-free and dairy-free when made with homemade stock cubes or ones labelled gluten-free and dairy-free (check your labels). Calorie figures are estimates and depend on your portion size.'
    },
    {
        id: 'coconut-chocolate-protein-mousse',
        title: 'Coconut Chocolate Mousse (Optional Protein)',
        category: 'Desserts',
        prepTime: '24 hrs chilling the tin + whipping + 12 hrs setting',
        servings: '4 servings (about 175 kcal each, or about 200 kcal with protein powder)',
        baseIngredients: [
            '1 tin (400ml) full-fat coconut milk, chilled for 24 hours',
            '15g honey (about 1 tablespoon)',
            '15g cocoa powder',
            '1 scoop protein powder (optional)'
        ],
        substitutions: [
            { ingredient: 'Protein powder', option: 'I like to add a scoop of my own protein powder, and you can too, but you don\'t have to. The mousse is gluten-free, dairy-free and gelatine-free without it. If you do add a powder, check its label if you need it free from gluten or dairy.' }
        ],
        instructions: [
            'Refrigerate the tin of full-fat coconut milk for 24 hours.',
            'Open the tin and tip everything into a large bowl, including the watery part (do not drain it). Whip until stiff.',
            'Add the honey and cocoa powder (and the protein powder, if using) and mix well.',
            'Divide between 4 small pots or glasses and refrigerate for a further 12 hours before serving.'
        ],
        benefit: 'Made from just coconut milk, honey and cocoa powder, it is gluten-free, dairy-free and gelatine-free (check your labels). It has roughly 4-5g of sugar per 100g, compared with around 16-22g in the supermarket chocolate mousses I checked. Calorie and sugar figures are estimates and vary by brand.'
    },
    {
        id: 'high-protein-gf-banana-bread',
        image: 'images/protein-banana-bread.jpg',
        imageAlt: 'A sliced high-protein banana bread with chocolate chunks on a blue-rimmed plate',
        title: 'High-Protein Gluten-Free Banana Bread',
        category: 'Energy & Gut Health',
        prepTime: '10 mins prep | 45-50 mins bake @ 180°C',
        servings: '10-12 slices',
        baseIngredients: [
            '5 medium ripe bananas (mashed)',
            '70g Gluten-Free Self-Raising Flour',
            '100g Protein Powder (Vanilla or Unflavored)',
            '2 large eggs',
            '25ml Oat Milk (or milk of choice)',
            '1 tsp Baking Powder',
            '2 squares Dark Chocolate (chopped or melted on top)'
        ],
        substitutions: [
            { ingredient: 'Instead of GF Self-Raising Flour', option: 'Use 70g Regular Self-Raising Flour (if gluten is tolerated) OR 70g Oat Flour + 1/2 tsp extra baking powder.' },
            { ingredient: 'Instead of Protein Powder', option: 'Use 100g Oat Flour or Almond Flour + 1 extra tbsp milk.' },
            { ingredient: 'Instead of Eggs (Egg-Free / Vegan)', option: 'Use 2 "Flax Eggs" (2 tbsp ground flaxseed mixed with 5 tbsp warm water; let sit for 5 mins until gelled).' },
            { ingredient: 'Instead of Oat Milk', option: 'Use Almond milk, Coconut milk, or Dairy milk in equal amounts (25ml).' }
        ],
        instructions: [
            'Preheat oven to 180°C (350°F) and line a loaf tin with baking paper.',
            'In a large bowl, mash the 5 ripe bananas until smooth.',
            'Whisk in the eggs (or flax eggs) and oat milk.',
            'Fold in the gluten-free flour, protein powder, and baking powder until just combined.',
            'Pour batter into the loaf tin and top with chopped dark chocolate squares.',
            'Bake for 45–50 minutes until a toothpick inserted into the center comes out clean. Cool completely before slicing.'
        ],
        benefit: 'High in bioavailable potassium & magnesium from bananas, rich in blood-sugar-stabilizing protein, and gentle on sensitive digestive tracts.'
    }
];