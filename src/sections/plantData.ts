import type { PlantInfo } from '../types';

export const plants: PlantInfo[] = [
  {
    id: 'coriander', name: 'Coriander', hindiName: 'Dhaniya',
    category: 'Indian Herbs', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '18–28°C', humidity: '50–65%', light: '10–12 hrs/day', cycleWeeks: '4–6',
    description: 'The most essential herb in every Indian kitchen. Fast-growing and generous — one plant gives you weeks of fresh leaves. Grows best in mild warmth.',
    benefits: ['Rich in Vitamin C & K', 'Aids digestion & detox', 'Anti-inflammatory', 'Lowers blood sugar'],
    usage: ['Chutneys & dips', 'Garnish for curries, dals, raitas', 'Green chutney (coriander-mint)', 'Fresh salads'],
    recipes: [
      { name: 'Dhaniya-Mint Chutney', desc: 'Blend coriander, mint, green chilli, lemon juice, salt. The universal Indian condiment.' },
      { name: 'Coriander Paratha', desc: 'Knead chopped coriander into wholewheat dough. Pan-fry with ghee. Breakfast staple.' }
    ],
    suggestedProductIds: ['tier-basic', 'seeds-1', 'sub-1']
  },
  {
    id: 'mint', name: 'Mint', hindiName: 'Pudina',
    category: 'Indian Herbs', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '15–30°C', humidity: '55–70%', light: '8–10 hrs/day', cycleWeeks: '3–4',
    description: 'The fastest grower in your garden. Mint spreads aggressively — one plant can fill a whole tray. Its cooling menthol makes it a summer essential.',
    benefits: ['Aids digestion & relieves IBS', 'Cooling effect (beat the heat)', 'Antimicrobial & freshens breath', 'Relieves headaches'],
    usage: ['Pudina chutney', 'Mint tea', 'Raita & lassi', 'Garnish for biryani & pulao'],
    recipes: [
      { name: 'Pudina Raita', desc: 'Whisk yogurt, fold in chopped mint, roasted cumin, black salt. The perfect summer side.' },
      { name: 'Mint-Lemon Cooler', desc: 'Muddle mint leaves, add lemon juice, honey, chilled water. Instant refreshment.' }
    ],
    suggestedProductIds: ['tier-basic', 'seeds-1', 'sub-1']
  },
  {
    id: 'fenugreek', name: 'Fenugreek', hindiName: 'Methi',
    category: 'Indian Herbs', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '15–25°C', humidity: '50–60%', light: '8–10 hrs/day', cycleWeeks: '3–4',
    description: 'The superfood your grandmother swore by. Slightly bitter leaves that transform when cooked. Seeds are also harvestable as a spice.',
    benefits: ['Controls blood sugar', 'Boosts milk production (lactation)', 'Lowers cholesterol', 'Rich in iron & fiber'],
    usage: ['Methi paratha/thepla', 'Aloo methi sabzi', 'Methi dal', 'Sprouted methi microgreens'],
    recipes: [
      { name: 'Aloo Methi', desc: 'Sauté potatoes with fresh fenugreek leaves, cumin, turmeric, red chilli. A North Indian classic.' },
      { name: 'Methi Thepla', desc: 'Gujarati flatbread — fenugreek leaves kneaded into spiced dough, rolled thin, cooked on tawa.' }
    ],
    suggestedProductIds: ['tier-basic', 'seeds-1']
  },
  {
    id: 'curry-leaf', name: 'Curry Leaf', hindiName: 'Kadi Patta',
    category: 'Indian Herbs', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '20–32°C', humidity: '50–70%', light: '8–10 hrs/day', cycleWeeks: '6–8 (perennial)',
    description: 'A slow starter that rewards you for years. Once established, a single curry leaf plant provides aromatic leaves for a lifetime of tadkas.',
    benefits: ['Rich in antioxidants', 'Promotes hair growth', 'Aids diabetes management', 'Improves eyesight'],
    usage: ['Tadka (tempering) for dals & sambhar', 'Curry leaf powder (podis)', 'Hair oil infusion', 'Chutneys'],
    recipes: [
      { name: 'Curry Leaf Tadka Dal', desc: 'Heat ghee, crackle mustard seeds, curry leaves, dried red chilli. Pour over cooked dal. Aroma is everything.' },
      { name: 'Kadi Patta Podi', desc: 'Dry-roast curry leaves, chana dal, urad dal, red chilli. Grind to powder. Mix with hot rice & ghee.' }
    ],
    suggestedProductIds: ['tier-basic', 'tier-medium']
  },
  {
    id: 'green-chilli', name: 'Green Chilli', hindiName: 'Hari Mirch',
    category: 'Indian Herbs', image: '/medium_tier.jpg',
    difficulty: 'Easy', temp: '20–30°C', humidity: '55–70%', light: '12–14 hrs/day', cycleWeeks: '8–12',
    description: 'Compact bushy plants that produce chillies for months. One plant yields 30–50 chillies. Grow the classic Indian variety or experiment with Thai bird chillies.',
    benefits: ['Boosts metabolism', 'Rich in Vitamin C (more than oranges!)', 'Natural pain relief (capsaicin)', 'Antibacterial properties'],
    usage: ['Base for every Indian sabzi', 'Pickles & thecha', 'Green chilli sauce', 'Fresh salad heat'],
    recipes: [
      { name: 'Mirchi ka Thecha', desc: 'Pound green chillies, garlic, salt, cumin on a stone mortar. Maharashtrian fiery condiment. Add peanut for milder version.' },
      { name: 'Stuffed Mirchi Pakora', desc: 'Slit chillies, stuff with spiced potato, dip in gram flour batter, deep fry. Rainy day classic.' }
    ],
    suggestedProductIds: ['tier-basic', 'seeds-5']
  },
  {
    id: 'romaine', name: 'Romaine Lettuce',
    category: 'Salad Greens', image: '/product_leafy_bundle.jpg',
    difficulty: 'Easy', temp: '15–22°C', humidity: '55–70%', light: '10–12 hrs/day', cycleWeeks: '6–8',
    description: 'The king of Caesar salads. Crisp, sweet hearts that stay fresh for days after harvest. Grows tall and elegant in vertical setups.',
    benefits: ['High in folate & Vitamin A', 'Heart-healthy fiber', 'Low-calorie volume eating', 'Hydrating (95% water)'],
    usage: ['Caesar salad base', 'Lettuce wraps (san choy bau)', 'Grilled romaine with parmesan', 'Green smoothies'],
    recipes: [
      { name: 'Classic Caesar', desc: 'Toss romaine with homemade dressing (anchovy, garlic, lemon, egg yolk, parmesan), croutons, shaved parmesan.' },
      { name: 'Grilled Romaine', desc: 'Halve romaine hearts, brush with olive oil, grill 2 min. Drizzle with balsamic glaze & parmesan. Smoky, crisp, unforgettable.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-2', 'sub-2']
  },
  {
    id: 'rocket', name: 'Rocket', hindiName: 'Arugula',
    category: 'Salad Greens', image: '/product_leafy_bundle.jpg',
    difficulty: 'Easy', temp: '12–22°C', humidity: '50–65%', light: '8–10 hrs/day', cycleWeeks: '4–5',
    description: 'The peppery punch your salads are missing. One of the fastest greens — harvest baby leaves in just 3 weeks. A favorite of chefs for its bold flavor.',
    benefits: ['Rich in calcium & iron', 'Natural detoxifier', 'High in Vitamin K for bones', 'Antioxidant powerhouse'],
    usage: ['Peppery salad base', 'Pizza topping (add after bake)', 'Pesto base (rocket pesto)', 'Sandwich & wrap green'],
    recipes: [
      { name: 'Rocket-Parmesan Salad', desc: 'Toss rocket with lemon juice, olive oil, shaved parmesan, toasted pine nuts. 3 minutes, restaurant quality.' },
      { name: 'Rocket Pesto', desc: 'Blend rocket, garlic, pine nuts, parmesan, olive oil. Brighter than basil pesto. Toss with pasta or spread on bruschetta.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-2', 'sub-2']
  },
  {
    id: 'spinach', name: 'Spinach', hindiName: 'Palak',
    category: 'Salad Greens', image: '/product_leafy_bundle.jpg',
    difficulty: 'Easy', temp: '15–25°C', humidity: '55–70%', light: '10–12 hrs/day', cycleWeeks: '4–6',
    description: 'The most versatile green — from smoothies to saags to salads. Hydroponic spinach grows 3x faster than soil and has no grit.',
    benefits: ['Iron-rich (anaemia fighter)', 'High in Vitamins A, C, K', 'Muscle recovery (nitrates)', 'Eye health (lutein & zeaxanthin)'],
    usage: ['Palak paneer & palak dal', 'Green smoothies', 'Spinach paratha', 'Creamed spinach', 'Salad base'],
    recipes: [
      { name: 'Palak Paneer', desc: 'Blanch spinach, purée with green chilli & ginger. Simmer with fried paneer cubes, cream, garam masala. The iconic North Indian dish.' },
      { name: 'Green Power Smoothie', desc: 'Blend baby spinach, banana, yogurt, honey, chia seeds. Your morning greens in a glass.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-2', 'sub-2']
  },
  {
    id: 'kale', name: 'Kale',
    category: 'Salad Greens', image: '/product_leafy_bundle.jpg',
    difficulty: 'Easy', temp: '10–22°C', humidity: '50–65%', light: '10–14 hrs/day', cycleWeeks: '6–8',
    description: 'The nutrient density champion. Curly or Tuscan (lacinato) varieties. Gets sweeter after a chill — perfect for climate-controlled grow rooms.',
    benefits: ['#1 nutrient-dense food (per calorie)', 'Cancer-fighting glucosinolates', 'Lowers cholesterol', 'High in Vitamin K, A, C'],
    usage: ['Kale chips', 'Massaged kale salad', 'Green smoothies', 'Kale saag', 'Soup add-in'],
    recipes: [
      { name: 'Kale Chips', desc: 'Toss kale pieces with olive oil, salt, paprika. Bake at 150°C for 15 min. Crispy, addictive, guilt-free snacking.' },
      { name: 'Massaged Kale Salad', desc: 'Massage kale with olive oil & lemon juice for 2 min (breaks down toughness). Add dried cranberries, almonds, feta.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-2', 'sub-2']
  },
  {
    id: 'thai-basil', name: 'Thai Basil',
    category: 'Exotic Herbs', image: '/product_seeds.jpg',
    difficulty: 'Moderate', temp: '22–30°C', humidity: '60–75%', light: '12–14 hrs/day', cycleWeeks: '4–6',
    description: 'The secret behind authentic Thai and Vietnamese food. Anise-clove aroma, purple stems, holds flavor under heat unlike sweet basil. Restaurants pay premium for fresh supply.',
    benefits: ['Antibacterial & antifungal', 'Adaptogenic (stress relief)', 'Digestive aid', 'Rich in Vitamin K'],
    usage: ['Pad Krapao (Thai basil stir-fry)', 'Pho garnish', 'Thai curries', 'Spring rolls', 'Infused oils'],
    recipes: [
      { name: 'Pad Krapao', desc: 'Stir-fry minced chicken/paneer with garlic, chilli, oyster sauce, fish sauce. Fold in handfuls of Thai basil at the end. Thailand\'s most beloved street food.' },
      { name: 'Thai Basil Lemonade', desc: 'Muddle Thai basil with lemon, sugar. Top with soda. The herb changes everything about lemonade.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-3']
  },
  {
    id: 'rosemary', name: 'Rosemary',
    category: 'Exotic Herbs', image: '/medium_tier.jpg',
    difficulty: 'Moderate', temp: '15–25°C', humidity: '40–55%', light: '12–16 hrs/day', cycleWeeks: '8–12',
    description: 'The Mediterranean pine-scented herb. Woody, resilient, and lives for years. A single rosemary plant perfumes an entire room. Essential for roasts and focaccia.',
    benefits: ['Memory & concentration booster', 'Anti-inflammatory (rosmarinic acid)', 'Hair growth stimulant', 'Digestive & circulation aid'],
    usage: ['Roasted potatoes & vegetables', 'Focaccia & breads', 'Rosemary-infused olive oil', 'Lamb & chicken marinades', 'Aromatherapy'],
    recipes: [
      { name: 'Rosemary Focaccia', desc: 'Dimple risen dough, drizzle olive oil, press in fresh rosemary & sea salt. Bake until golden. The aroma alone is worth it.' },
      { name: 'Rosemary-Garlic Roast Potatoes', desc: 'Parboil potatoes, toss with olive oil, crushed garlic, rosemary. Roast at 220°C until crispy. The perfect side dish.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-3']
  },
  {
    id: 'lemongrass', name: 'Lemongrass',
    category: 'Exotic Herbs', image: '/medium_tier.jpg',
    difficulty: 'Moderate', temp: '22–32°C', humidity: '60–80%', light: '12–14 hrs/day', cycleWeeks: '8–12',
    description: 'The citrus powerhouse of Southeast Asian cooking. Grows in graceful tall clumps. Harvest stalks for cooking or brew leaves for tea. Mosquito-repelling bonus.',
    benefits: ['Digestive & gut health', 'Anti-anxiety (citronellol)', 'Natural insect repellent', 'Anti-microbial', 'Detox tea'],
    usage: ['Tom Yum soup', 'Thai green curry paste', 'Lemongrass tea', 'Marinades & stir-fries', 'Aromatherapy oils'],
    recipes: [
      { name: 'Tom Yum Soup', desc: 'Simmer lemongrass, galangal, kaffir lime leaves, chilli in broth. Add shrimp/mushrooms, lime juice, fish sauce. Thailand in a bowl.' },
      { name: 'Lemongrass-Ginger Tea', desc: 'Bruise lemongrass stalks, simmer with ginger slices & honey for 10 min. Strain. The ultimate wellness tea.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-3']
  },
  {
    id: 'cherry-tomato', name: 'Cherry Tomato',
    category: 'Premium Vegetables', image: '/medium_tier.jpg',
    difficulty: 'Moderate', temp: '20–28°C', humidity: '55–70%', light: '14–16 hrs/day', cycleWeeks: '10–14',
    description: 'Sun-warmed cherry tomatoes straight off the vine taste nothing like store-bought. Hydroponic tomatoes are sweeter, firmer, and produce continuously for months.',
    benefits: ['Lycopene (heart & prostate health)', 'Rich in potassium', 'Vitamin C boost', 'Skin health (beta-carotene)'],
    usage: ['Salad topper', 'Roasted tomato pasta', 'Bruschetta', 'Snacking straight off the vine', 'Tomato confit'],
    recipes: [
      { name: 'Cherry Tomato Confit', desc: 'Slow-roast tomatoes submerged in olive oil with garlic & thyme at 120°C for 2 hours. Spread on bread. Life-changing.' },
      { name: 'Blistered Tomato Pasta', desc: 'Sauté cherry tomatoes in hot olive oil until they burst. Toss with spaghetti, basil, parmesan. 15 minutes.' }
    ],
    suggestedProductIds: ['tier-medium', 'tier-luxury', 'seeds-5']
  },
  {
    id: 'bell-pepper', name: 'Bell Pepper', hindiName: 'Capsicum / Shimla Mirch',
    category: 'Premium Vegetables', image: '/medium_tier.jpg',
    difficulty: 'Moderate', temp: '20–28°C', humidity: '55–70%', light: '14–16 hrs/day', cycleWeeks: '12–16',
    description: 'Red, yellow, and orange bells cost 3x green ones in the market. Grow the colored varieties indoors and harvest at peak ripeness for maximum sweetness and nutrition.',
    benefits: ['3x Vitamin C of oranges', 'Eye health (lutein, zeaxanthin)', 'Metabolism booster', 'Rich in Vitamin B6 & folate'],
    usage: ['Stir-fries & sabzis', 'Stuffed bell peppers', 'Roasted & peeled for dips', 'Pizza toppings', 'Raw with hummus'],
    recipes: [
      { name: 'Bharwa Shimla Mirch', desc: 'Stuff bell peppers with spiced potato-paneer filling. Pan-roast until charred. North Indian comfort food.' },
      { name: 'Roasted Pepper & Walnut Dip', desc: 'Char peppers, peel skin, blend with walnuts, garlic, olive oil, pomegranate molasses. Like Muhammara. Serve with pita.' }
    ],
    suggestedProductIds: ['tier-medium', 'seeds-5']
  },
  {
    id: 'radish-micro', name: 'Radish Microgreens',
    category: 'Microgreens', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '18–24°C', humidity: '55–70%', light: '6–8 hrs/day (low light OK)', cycleWeeks: '1–2',
    description: 'The fastest path from seed to plate — 7 days. Spicy, crisp, and 40x more nutrient-dense than mature radish. The gateway microgreen for beginners.',
    benefits: ['40x nutrients vs mature plant', 'High in Vitamin C, E, K', 'Cancer-fighting sulforaphane', 'Digestive enzymes'],
    usage: ['Salad topper', 'Sandwich & taco garnish', 'Soup garnish', 'Smoothie boost', 'Avocado toast topping'],
    recipes: [
      { name: 'Microgreen Avocado Toast', desc: 'Sourdough + smashed avocado + radish microgreens + flaky salt + chilli flakes + squeeze of lime. The brunch classic, elevated.' },
      { name: 'Rainbow Micro Salad', desc: 'Mix radish, broccoli, sunflower microgreens. Dress with lemon vinaigrette. Serve alongside any main.' }
    ],
    suggestedProductIds: ['seeds-4', 'sub-3', 'acc-1']
  },
  {
    id: 'broccoli-micro', name: 'Broccoli Microgreens',
    category: 'Microgreens', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '18–24°C', humidity: '55–70%', light: '6–8 hrs/day (low light OK)', cycleWeeks: '1–2',
    description: 'The most researched microgreen on earth. Johns Hopkins studies show broccoli sprouts have 50x more sulforaphane than mature broccoli — the compound linked to cancer prevention.',
    benefits: ['50x sulforaphane (cancer research)', 'Powerful detoxifier', 'Heart & brain health', 'Anti-aging compounds'],
    usage: ['Smoothie booster', 'Salad mix', 'Sandwich layer', 'Blended into pesto', 'Egg topping'],
    recipes: [
      { name: 'Sulforaphane Smoothie', desc: 'Blend banana, mango, broccoli microgreens, almond milk, flax seeds. You won\'t taste the greens, but your cells will thank you.' },
      { name: 'Microgreen Pesto', desc: 'Blend broccoli microgreens, garlic, walnuts, parmesan, olive oil. Earthier and healthier than basil pesto.' }
    ],
    suggestedProductIds: ['seeds-4', 'sub-3', 'acc-1']
  },
  {
    id: 'wheatgrass', name: 'Wheatgrass',
    category: 'Microgreens', image: '/product_seeds.jpg',
    difficulty: 'Easy', temp: '18–25°C', humidity: '55–70%', light: '6–8 hrs/day (indirect)', cycleWeeks: '1–2',
    description: 'The original wellness shot. Grow trays of wheatgrass on your countertop. Juice 30ml daily — equivalent to 1kg of leafy greens in nutrition.',
    benefits: ['Chlorophyll (natural blood builder)', '70+ vitamins & minerals', 'Alkalizes body pH', 'Liver detoxifier', 'Energy booster'],
    usage: ['Wheatgrass shots (30ml daily)', 'Smoothie addition', 'Powder (dehydrate & grind)', 'Pet grass for cats/dogs'],
    recipes: [
      { name: 'Classic Wheatgrass Shot', desc: 'Juice a handful of fresh wheatgrass. Sip 30ml straight. Chase with an orange wedge. The morning ritual of wellness enthusiasts worldwide.' },
      { name: 'Green Detox Juice', desc: 'Juice wheatgrass, cucumber, celery, green apple, lemon. Your liver\'s best friend.' }
    ],
    suggestedProductIds: ['seeds-4', 'sub-3']
  },
  {
    id: 'wasabi', name: 'Wasabi',
    category: 'Exotic Rarities', image: '/luxury_tier.jpg',
    difficulty: 'Expert', temp: '8–18°C', humidity: '70–85%', light: '6–8 hrs/day (shade-preferring)', cycleWeeks: '52–78 (18 months)',
    description: 'Real wasabi. Not the green horseradish paste at sushi counters — genuine Wasabia japonica. One of the most difficult crops on Earth. Requires cold, shaded, high-humidity conditions. A single fresh rhizome sells for ₹2,000–5,000. Your Eden Elite system is one of the few home setups capable of growing it.',
    benefits: ['Powerful anti-bacterial (isothiocyanates)', 'Anti-inflammatory', 'Cancer research compound', 'Sinus-clearing (allyl isothiocyanate)'],
    usage: ['Fresh-grated wasabi for sushi & sashimi', 'Wasabi mayonnaise', 'Wasabi butter (steak topper)', 'Soba noodle dipping sauce', 'Status symbol at dinner parties'],
    recipes: [
      { name: 'Fresh Wasabi Sashimi', desc: 'Grate fresh wasabi rhizome on sharkskin grater. Serve alongside salmon or tuna sashimi, real soy sauce. The difference from paste is indescribable.' },
      { name: 'Wasabi Mashed Potatoes', desc: 'Fold fresh-grated wasabi into butter-cream mashed potatoes. Serve with seared steak. Umami explosion.' }
    ],
    suggestedProductIds: ['tier-luxury', 'sub-4', 'acc-3']
  },
  {
    id: 'saffron', name: 'Saffron Crocus',
    category: 'Exotic Rarities', image: '/luxury_tier.jpg',
    difficulty: 'Expert', temp: '15–22°C (growing), 10–15°C (bloom)', humidity: '40–55%', light: '10–12 hrs/day', cycleWeeks: '8–12 (autumn bloom)',
    description: 'The world\'s most expensive spice — ₹2–5 lakh per kilogram. Each flower produces just 3 red stigmas, hand-harvested at dawn. Indoor hydroponic saffron is an emerging technique that Japan and Iran are pioneering. A single tray of 50 corms yields ~0.5g of pure saffron per season.',
    benefits: ['Potent antidepressant (crocin, safranal)', 'Memory enhancer', 'Antioxidant powerhouse', 'PMS relief', 'Vision protection'],
    usage: ['Biryani & pulao (soak threads in warm milk)', 'Saffron milk (kesar doodh)', 'Persian rice (tahdig)', 'Desserts (kheer, shrikhand)', 'Golden latte'],
    recipes: [
      { name: 'Kesar Pista Kheer', desc: 'Simmer rice in full-fat milk, stir in saffron-infused milk, cardamom, crushed pistachios. Reduce until creamy. The celebratory Indian dessert.' },
      { name: 'Saffron Golden Latte', desc: 'Warm milk with saffron threads, turmeric, cinnamon, honey. Whisk until frothy. More luxurious than any café turmeric latte.' }
    ],
    suggestedProductIds: ['tier-luxury', 'sub-4', 'acc-3']
  },
  {
    id: 'stevia', name: 'Stevia',
    category: 'Exotic Rarities', image: '/product_seeds.jpg',
    difficulty: 'Moderate', temp: '20–28°C', humidity: '55–70%', light: '12–14 hrs/day', cycleWeeks: '8–10',
    description: 'The zero-calorie sweetener plant. Leaves are 30x sweeter than sugar with zero glycemic impact. One plant sweetens hundreds of cups of tea. A must-have for diabetic and health-conscious households.',
    benefits: ['Zero-calorie natural sweetener', 'Safe for diabetics (zero glycemic index)', 'Does not cause cavities', 'May lower blood pressure', 'Antioxidant properties'],
    usage: ['Fresh leaf in tea (1 leaf = 1 tsp sugar)', 'Homemade stevia extract', 'Baking (dried & powdered)', 'Lemonade & mocktails', 'Smoothie sweetener'],
    recipes: [
      { name: 'Stevia-Sweetened Lemonade', desc: 'Steep 3 fresh stevia leaves in hot water. Mix with lemon juice, cold water, ice. Perfectly sweet, zero sugar.' },
      { name: 'Masala Chai (Diabetic-Friendly)', desc: 'Brew CTC tea with ginger, cardamom, clove. Add milk. Sweeten with 1-2 fresh stevia leaves instead of sugar. Game-changer for diabetics.' }
    ],
    suggestedProductIds: ['tier-medium', 'tier-luxury', 'seeds-3']
  },
  {
    id: 'vanilla', name: 'Vanilla Orchid',
    category: 'Exotic Rarities', image: '/luxury_tier.jpg',
    difficulty: 'Expert', temp: '22–30°C', humidity: '70–85%', light: '10–12 hrs/day (filtered)', cycleWeeks: '104–156 (2–3 years)',
    description: 'Grow your own vanilla beans. The vanilla orchid is a climbing vine that needs warmth, humidity, and hand pollination (flowers open for just one morning). The ultimate gardening flex — a single cured bean is worth ₹500–1,000. Your patience is rewarded for 15+ years.',
    benefits: ['Natural mood enhancer (vanillin aroma)', 'Antioxidant', 'Anti-inflammatory', 'The most popular flavor on Earth'],
    usage: ['Homemade vanilla extract (beans + vodka)', 'Vanilla sugar', 'Baking (ice cream, cakes, custards)', 'Vanilla-scented everything'],
    recipes: [
      { name: 'Homemade Vanilla Extract', desc: 'Split 3 homegrown vanilla beans, submerge in 250ml vodka. Wait 6 months. Better than any store-bought extract. Gift-worthy.' },
      { name: 'Real Vanilla Bean Ice Cream', desc: 'Steep scraped vanilla bean + pod in hot cream. Make custard base with egg yolks. Churn. The specks of real vanilla are the flex.' }
    ],
    suggestedProductIds: ['tier-luxury', 'sub-4']
  },
  {
    id: 'artichoke', name: 'Artichoke',
    category: 'Exotic Rarities', image: '/luxury_tier.jpg',
    difficulty: 'Expert', temp: '12–22°C', humidity: '55–70%', light: '14–16 hrs/day', cycleWeeks: '20–24',
    description: 'The ultimate dinner party vegetable — and almost impossible to find fresh in India. Artichokes are the unopened flower buds of a thistle. Cooking and eating them is a ritual: peel each leaf, dip, scrape with your teeth. Hydroponic artichokes grow faster and more tender than field-grown.',
    benefits: ['Liver-protective (cynarin)', 'Lowers cholesterol', 'Prebiotic fiber (inulin)', 'Rich in magnesium & potassium', 'Digestive bile stimulant'],
    usage: ['Steamed whole with lemon butter', 'Artichoke hearts in pasta', 'Grilled artichokes', 'Artichoke dip (spinach-artichoke)', 'Preserved in olive oil'],
    recipes: [
      { name: 'Classic Steamed Artichoke', desc: 'Trim artichoke, steam 45 min until leaves pull easily. Serve with melted butter, lemon, garlic. The ritual: peel, dip, scrape, repeat.' },
      { name: 'Spinach-Artichoke Dip', desc: 'Mix chopped artichoke hearts, creamed spinach, cream cheese, parmesan, garlic. Bake until bubbly. The party dip that disappears first.' }
    ],
    suggestedProductIds: ['tier-luxury', 'sub-4']
  },
  {
    id: 'lavender', name: 'Lavender',
    category: 'Exotic Herbs', image: '/luxury_tier.jpg',
    difficulty: 'Moderate', temp: '15–25°C', humidity: '35–50%', light: '14–16 hrs/day', cycleWeeks: '12–16',
    description: 'Culinary lavender — not just for sachets. English lavender varieties (Munstead, Hidcote) are sweet and food-safe. Add flowers to baking, teas, and cocktails. The plant fills your home with Provençal fragrance year-round.',
    benefits: ['Anxiety & insomnia relief', 'Headache remedy (aromatherapy)', 'Anti-inflammatory', 'Antiseptic & skin healing', 'Moth repellent (closets)'],
    usage: ['Lavender tea (calming bedtime ritual)', 'Lavender shortbread & cookies', 'Lavender lemonade & cocktails', 'Infused honey', 'Potpourri & sachets'],
    recipes: [
      { name: 'Lavender Earl Grey Latte', desc: 'Brew Earl Grey tea, steam milk, add 1/4 tsp dried culinary lavender buds, honey. Better than any café London Fog.' },
      { name: 'Lavender-Lemon Shortbread', desc: 'Add dried lavender & lemon zest to butter shortbread dough. Bake until pale gold. Tea-time elegance.' }
    ],
    suggestedProductIds: ['tier-luxury', 'seeds-3', 'sub-4']
  }
];

export const categories = ['All', 'Indian Herbs', 'Salad Greens', 'Exotic Herbs', 'Premium Vegetables', 'Microgreens', 'Exotic Rarities'];

export const difficultyColors: Record<string, string> = {
  'Easy': 'bg-emerald-100 text-emerald-700',
  'Moderate': 'bg-amber-100 text-amber-700',
  'Expert': 'bg-red-100 text-red-700'
};

export const difficultyDotColors: Record<string, string> = {
  'Easy': 'bg-emerald-500',
  'Moderate': 'bg-amber-500',
  'Expert': 'bg-red-500'
};

export const PRODUCT_MAP: Record<string, { name: string; price: number }> = {
  'tier-basic': { name: 'Sprout Starter', price: 8500 },
  'tier-medium': { name: 'Garden Pro', price: 18500 },
  'tier-luxury': { name: 'Eden Elite', price: 45000 },
  'seeds-1': { name: 'Kitchen Herb Seed Kit', price: 450 },
  'seeds-2': { name: 'Salad Greens Seed Bundle', price: 650 },
  'seeds-3': { name: 'Exotic Herb Collection', price: 850 },
  'seeds-4': { name: 'Microgreen Starter Kit', price: 550 },
  'seeds-5': { name: 'Heirloom Vegetable Pack', price: 750 },
  'sub-1': { name: 'Herb Subscription 3mo', price: 2400 },
  'sub-2': { name: 'Salad Box Weekly 3mo', price: 3600 },
  'sub-3': { name: 'Microgreen Subscription 3mo', price: 1800 },
  'sub-4': { name: 'Exotic Plant of the Month 3mo', price: 4500 },
  'acc-1': { name: 'Hydroponic Nutrient Kit', price: 850 },
  'acc-3': { name: 'pH & TDS Meter Combo', price: 1200 },
};

export const getProductName = (productId: string): string => {
  const product = PRODUCT_MAP[productId];
  return product ? `${product.name} (₹${product.price.toLocaleString('en-IN')})` : productId;
};
