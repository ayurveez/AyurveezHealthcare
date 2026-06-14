import { Product, Doctor, Review, PrakrutiQuestion } from './types';

export const HERO_IMAGE = "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600&auto=format&fit=crop";

export const PRODUCTS: Product[] = [
  {
    id: "hair-fall-combo",
    title: "Keshya Hair Fall Control Combo",
    price: 1299,
    shortDetail: "Bhrina & Amalaki intensive nourishing herbal combo for strong hair roots.",
    longDetail: "This premium Ayurvedic combination targets the root causes of hair loss: Pitta dosha aggravation and nutrient depletion. Combining Keshya Tailam (fortified with Bringraj, Neeli, and Gunja) and Keshya Rasayana Capsules, this duo reactivates hair follicles, cools the scalp, and stimulates strong, shiny, dense hair regrowth.",
    category: "supplements",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Reduces hair fall by up to 85% in 4 weeks",
      "Balances scalp pH and pacifies Pitta heat",
      "Prevents premature graying with key antioxidants",
      "Promotes deep root nourishment and strength"
    ],
    scientificName: "Eclipta prostrata & Phyllanthus emblica",
    dosage: "Oil: Massage twice weekly. Capsules: 1 cap twice daily after meals.",
    rating: 4.8
  },
  {
    id: "healthy-liver-combo",
    title: "Yakrut-Sanjivani Healthy Liver Combo",
    price: 999,
    shortDetail: "Detoxifying Bhumi-Amala & Kutki dynamic blend to revive optimal liver function.",
    longDetail: "A clinical-strength hepatoprotective formulations containing Bhumyamalaki, Katuki, and Kalmegh. Yakrut-Sanjivani flushes out cellular toxins, fat accumulations, and metabolic wastes from the hepatic tissue, restoring original enzyme secretions and boosting metabolic pathways.",
    category: "medicine",
    image: "https://images.unsplash.com/photo-1611070973770-b1a672610042?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Accelerates hepatic tissue cellular regeneration",
      "Eases fatty liver symptoms and restores enzyme balance",
      "Enhances digestion, bowel regulation, and skin glow",
      "Detoxifies heavy metals and metabolic waste"
    ],
    scientificName: "Phyllanthus niruri & Picrorhiza kurroa",
    dosage: "Syrup: 10ml twice daily before food. Tablets: 1 tab daily at bedtime.",
    rating: 4.9
  },
  {
    id: "immunity-pack",
    title: "Ojas-Urja Super Immunity Pack",
    price: 849,
    shortDetail: "Premium Chyawanprash, Giloy, and Ashwagandha to build inner shield (Ojas).",
    longDetail: "Designed around the concept of 'Ojas'—vital energetic reserves of body systems. Includes our standard wood-fired Chyawanprash infused with fresh wild amla, fortified alongside Giloy Satva (Guduchi) and pure Ashwagandha extract. Together, they mobilize healthy white blood cells and build general resistance against weather shifts.",
    category: "immunity",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Optimizes defense networks and immune response",
      "Boosts cellular oxygenation and reduces fatigue",
      "Rich source of Vitamin C and immunomodulator adaptogens",
      "Balances all three mental and physical doshas"
    ],
    scientificName: "Tinospora cordifolia & Withania somnifera",
    dosage: "Chyawanprash: 1 teaspoon on empty stomach. Giloy: 1 tablet in morning.",
    rating: 4.7
  },
  {
    id: "skin-health",
    title: "Tejasvini Glowing Skin Health Trio",
    price: 1150,
    shortDetail: "Kumkumadi tailam, Neem detox, and sandalwood skin radiance pack.",
    longDetail: "Awaken radiant, clear skin from the inside out and outside in. Saffron-rich Kumkumadi Tailam fades pigmentations, Neem tablets clarify blood and treat deep acne roots, and Sandalwood-Turmeric face mask refines pores, offering complete dermal rejuvenation matching Ayurvedic soundarya rituals.",
    category: "cosmetics",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Purifies blood and clears systemic toxins",
      "Reduces blemishes, dark circles, and pigmentation",
      "Deeply hydrates and restores skin cell elasticity",
      "Promotes a bright, naturally healthy organic glow"
    ],
    scientificName: "Crocus sativus & Azadirachta indica",
    dosage: "Tailam: 4 drops for facial massage at night. Neem: 1 capsule daily.",
    rating: 4.9
  },
  {
    id: "medhya-rasayana-combo",
    title: "Medhya Rasayana Brain Booster",
    price: 1450,
    shortDetail: "Shankhapushpi & Brahmi elixir for deep intellectual focus, clarity, and memory.",
    longDetail: "A potent Ayurvedic neuroprotective health drink and memory enhancer centered on classical 'Medhya Rasayana' herbs: Brahmi, Shankhapushpi, Jyotishmati, and Vacha. It reduces chronic cortisols, optimizes neurotransmission, restores healthy sleep architectures, and elevates memory storage.",
    category: "wellness",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Improves recall speed, cognitive ability, and memory capacity",
      "Lowers stress hormones and reduces anxiety naturally",
      "Sharpens intellectual concentration and mental stamina",
      "Favors alpha-brainwaves for relaxed concentration"
    ],
    scientificName: "Bacopa monnieri & Convolvulus pluricaulis",
    dosage: "Syrup: 15ml with water twice daily. Tablets: 1 tablet before sleeping.",
    rating: 4.6
  },
  {
    id: "madhunashini-pack",
    title: "Madhunashini Sugar & Metabolism",
    price: 799,
    shortDetail: "Metabolic stabilizer using Gurmar and Vijaysar to manage healthy sugars.",
    longDetail: "Leveraging the potent glucose-blocking properties of Gurmar ('sugar destroyer') and water extracted from real Vijaysar Wood. This pack optimizes pancreatic cell performance, improves digestive agni, diminishes excessive sweet cravings, and assists in steadying energy patterns across the day.",
    category: "medicine",
    image: "https://images.unsplash.com/photo-1563483783225-bc2909405d4b?q=80&w=400&auto=format&fit=crop",
    benefits: [
      "Supports healthy blood sugar maintenance levels",
      "Regulates digestive agni and insulin sensitivity",
      "Decreases sweet taste receptor activation",
      "Fosters fat metabolism and energetic weight balance"
    ],
    scientificName: "Gymnema sylvestre & Pterocarpus marsupium",
    dosage: "Powder: Half teaspoon before main meals with lukewarm water.",
    rating: 4.5
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "founder",
    name: "Dr. Devrat Sharma",
    degree: "BAMS, MD (Ayurveda - Kayachikitsa)",
    experience: "15+ Years",
    specialty: "Founder & Chief In-Patient Consultant",
    bio: "Internationally renowned Ayurvedic physician and author of 'Kayachikitsa in Modern Times'. Dedicated to bridging authentic classic scriptures with evidence-based diagnostics, Dr. Devrat has healed over 20,000 patients suffering from chronic metabolic and auto-immune disorders.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "co-founder",
    name: "Dr. Ananya Mishra",
    degree: "BAMS, MS (Ayurveda - Prasuti Tantra & Stri Roga)",
    experience: "12+ Years",
    specialty: "Co-Founder & Lead Diet Consultant",
    bio: "An expert in Prakruti analysis, Ayurvedic dietetics (Ahara-vihaara), and maternal wellness. Dr. Ananya Mishra designs personalized nutritional regimes customized to occupational stress, pregnancy phases, and congenital humors.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Rahul Mehta (Software Engineer)",
    rating: 5,
    text: "The Prakruti analysis was stunningly spot-on. I found I am a Pitta-dominant Vata. The custom diet advice customized to my sedentary software desk job has reduced my acid reflux entirely. Highly recommend their Yakrut Liver Combo!",
    date: "June 2026",
    prakrutiType: "Pitta-Vata"
  },
  {
    id: "2",
    author: "Pooja Deshmukh (Homemaker - 7 Months Pregnant)",
    rating: 5,
    text: "Being pregnant, I was extremely scared of self-medication, but Dr. Ananya Mishra's consultation online was incredibly reassuring. Her gentle herbal diet regimen, with organic recommendations for pregnancy, cured my severe fatigue.",
    date: "May 2026",
    prakrutiType: "Kapha"
  },
  {
    id: "3",
    author: "Amit Kapoor (Corporate Executive)",
    rating: 5,
    text: "Excellent follow-up system. My doctor reviewed my complaints, wrote the Shankhapushpi brain booster into my dashboard, and I got instant appointment reminders directly in the app. Truly Ayurvedic wisdom wrapped in modern ease.",
    date: "April 2026",
    prakrutiType: "Vata"
  }
];

export const FEATURES = [
  {
    title: "Prakruti Pariksha & Diet Plan",
    description: "Analyze your unique body constitution (Vata, Pitta, and Kapha) and receive custom-calibrated dietary regimens, organic meal structures, and tailored daily routines."
  },
  {
    title: "Herbal Products",
    description: "Nourish your recovery with pure extract capsules, intensive herbal hair & skin elixirs, active organic wellness oils, and ancient clinical formulations."
  },
  {
    title: "Diagnosis and Treatment",
    description: "Consult with verified Ayurveda Vaidyas for in-depth root-cause diagnosis, holistic system treatments, and complete personalized therapeutic care."
  }
];

export const PRAKRUTI_QUESTIONS: PrakrutiQuestion[] = [
  {
    id: 1,
    category: "Physical Frame & Build",
    question: "Which of the following best describes your skeletal structure and physical frame?",
    options: [
      { text: "Slender, tall or very short, thin bones, easily loses weight.", value: "V", dosha: "vata" },
      { text: "Medium build, muscular, stable weight, gains/loses easily.", value: "P", dosha: "pitta" },
      { text: "Broad, large frame, heavy bones, easily gains weight and struggles to lose.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 2,
    category: "Skin Texture & Complexity",
    question: "Observe your skin's natural texture, temperature, and appearance:",
    options: [
      { text: "Dry, cold, rough to touch, easily gets chapped or develops dry rashes.", value: "V", dosha: "vata" },
      { text: "Warm, oily/sweaty, prone to reddish freckles, acne, or sunburns easily.", value: "P", dosha: "pitta" },
      { text: "Thick, soft, oily, cool to touch, smooth complexion, rarely breaks out.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 3,
    category: "Appetite & Digestion",
    question: "How is your typical appetite level and quality of digestion?",
    options: [
      { text: "Irregular: sometimes very hungry, sometimes not. Prone to gas and bloating.", value: "V", dosha: "vata" },
      { text: "Strong and intense: cannot skip a meal without irritability. Quick digestion, prone to acidity.", value: "P", dosha: "pitta" },
      { text: "Steady and slow: can skip meals comfortably, feels heavy after eating, slow digestion.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 4,
    category: "Mental Reactivity & Stress",
    question: "When faced with stress or a challenging situation, how do you respond?",
    options: [
      { text: "Aroused anxiety, worry, overthinking, sleeplessness, or fear.", value: "V", dosha: "vata" },
      { text: "Fierce anger, impatience, critical, highly goal-oriented, or irritable.", value: "P", dosha: "pitta" },
      { text: "Calm, slow, avoids confrontation, highly patient, occasionally stubborn or depressive.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 5,
    category: "Sleep Habits",
    question: "How would you characterize your typical nighttime sleep cycle?",
    options: [
      { text: "Light, interrupted, takes time to fall asleep, wakes up tired or active early.", value: "V", dosha: "vata" },
      { text: "Sound sleep of medium duration, wakes up easily but returns to sleep quickly.", value: "P", dosha: "pitta" },
      { text: "Deep, heavy, long (8+ hours), hates being woken up, feels sluggish in the morning.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 6,
    category: "Energy Levels",
    question: "Evaluate your physical energy, stamina, and walk speed:",
    options: [
      { text: "Fast speed, bursts of intense energy but drains extremely quickly. Prefers moving.", value: "V", dosha: "vata" },
      { text: "Moderate stamina, highly passionate, competitive, works with high concentration.", value: "P", dosha: "pitta" },
      { text: "High endurance, slow and rhythmic pace, high reserves of physical strength.", value: "K", dosha: "kapha" }
    ]
  },
  {
    id: 7,
    category: "Climate & Temperature Preference",
    question: "Which weather condition or climate is most uncomfortable for you?",
    options: [
      { text: "Cold, dry, and windy climates. I love warm sunshine, heavy blankets, and sauna heat.", value: "V", dosha: "vata" },
      { text: "Hot, humid, and bright sunny climates. I crave ice-water, air conditioning, and winter.", value: "P", dosha: "pitta" },
      { text: "Cold, damp, rainy, or spring climates. I thrive in dry heat and hate clammy air.", value: "K", dosha: "kapha" }
    ]
  }
];
