import { Recipe } from '../models';

export const RECIPES_DATA: Recipe[] = [
  {
    id: 'classic-shake',
    name: {
      en: 'Classic Whey Shake',
      ar: 'شيك الواي الكلاسيكي'
    },
    description: {
      en: 'The quickest, purest way to hit 24-33g of fast-absorbing protein with zero hassle.',
      ar: 'أسرع وأسهل طريقة للحصول على 24 إلى 33 جرام بروتين سريع الامتصاص.'
    },
    calories: 210,
    protein: 33,
    carbs: 12,
    fat: 3,
    prepTimeMin: 2,
    ingredients: {
      en: [
        '1 scoop (30g) Whey Protein (Vanilla or Chocolate)',
        '250 ml skim milk (or 300 ml cold water for ~120 kcal / 24g protein)',
        '3-4 ice cubes'
      ],
      ar: [
        '1 سكوب (30 جم) واي بروتين (فانيليا أو شيكولاتة)',
        '250 مل حليب خالي الدسم (أو 300 مل ماء بارد لتحصل على 120 سعر / 24 جم بروتين)',
        '3-4 مكعبات ثلج'
      ]
    },
    steps: {
      en: [
        'Pour the liquid (milk or cold water) into your shaker bottle first to prevent powder from sticking to the bottom.',
        'Add 1 level scoop of whey protein powder.',
        'Add ice cubes, tightly close the shaker lid, and shake vigorously for 20-30 seconds until silky smooth.',
        'Drink immediately or keep chilled.'
      ],
      ar: [
        'حط السائل الأول (الحليب أو الماء البارد) في الشيكر عشان البودرة ما تلزقش في القاع.',
        'ضيف سكوب واحد ممسوح من بودرة الواي بروتين.',
        'حط مكعبات الثلج، واقفل غطاء الشيكر بإحكام، ورج بقوة لمدة 20-30 ثانية لحد ما يدوب تماماً.',
        'اشربه مباشرة أو احفظه ساقع.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'How To Make The Perfect Whey Protein Shake',
      searchQuery: 'how to make whey protein shake without clumps',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=how+to+make+whey+protein+shake+without+clumps'
    },
    tips: {
      en: 'Always pour liquid before powder. Never use hot liquids as whey proteins denature and clump immediately.',
      ar: 'دايماً حط السائل قبل البودرة في الشيكر. اوعى تحط مياه مغلية أو سخنة لأن الواي هيكلكع ويفقد قوامه.'
    }
  },
  {
    id: 'oats-banana-shake',
    name: {
      en: 'Oats & Banana Mass & Recovery Shake',
      ar: 'شيك الشوفان والموز للاستشفاء بعد التمرين'
    },
    description: {
      en: 'The ultimate post-workout calorie and glycogen replenishment drink with complex carbs and quality protein.',
      ar: 'أفضل شيك بعد التمرين لتعويض مخازن الجليكوجين بطاقة نظيفة وبروتين عالي الجودة.'
    },
    calories: 500,
    protein: 38,
    carbs: 68,
    fat: 7,
    prepTimeMin: 4,
    ingredients: {
      en: [
        '1 scoop (30g) Whey Protein (Vanilla or Banana)',
        '1 ripe medium banana',
        '40g rolled oats (or quick oats)',
        '250 ml skim milk',
        'Pinch of cinnamon (optional)',
        'Handful of ice cubes'
      ],
      ar: [
        '1 سكوب (30 جم) واي بروتين (فانيليا أو موز أو شوكولاتة)',
        '1 موزة متوسطة مستوية',
        '40 جم شوفان حبة كاملة أو سريع التحضير',
        '250 مل حليب خالي الدسم',
        'رشة قرفة خفيفة (اختياري لنكهة وتحسين حساسية الإنسولين)',
        'مكعبات ثلج'
      ]
    },
    steps: {
      en: [
        'Blend oats in the blender first for 15 seconds to grind them into a fine flour.',
        'Add the milk, banana broken into chunks, and ice cubes.',
        'Add 1 scoop of whey protein on top.',
        'Blend on high for 45-60 seconds until thick, creamy, and uniform.',
        'Pour into a tall glass and dust with cinnamon.'
      ],
      ar: [
        'اطحن الشوفان لوحده في الخلاط الأول لمدة 15 ثانية عشان ينعم وما يبقاش خشن.',
        'ضيف الحليب والموز المتقطع ومكعبات الثلج.',
        'حط سكوب الواي بروتين فوق.',
        'شغل الخلاط على سرعة عالية لمدة دقيقة لحد ما القوام يبقى كريمي وناعم.',
        'صبه في كوباية كبيرة ورش رشة قرفة على الوش.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Oatmeal Banana Protein Shake Recipe',
      searchQuery: 'oatmeal banana whey protein shake post workout',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=oatmeal+banana+protein+shake+post+workout'
    },
    tips: {
      en: 'Grinding oats dry before adding liquids creates a smooth diner-style milkshake texture without grittiness.',
      ar: 'طحن الشوفان وهو ناشف الأول بيخليه كريمي زي الميلك شيك الجاهز وماتحسش بأي كتل شوفان.'
    }
  },
  {
    id: 'chocolate-peanut-butter-shake',
    name: {
      en: 'Chocolate Peanut Butter Shake',
      ar: 'شيك شوكولاتة وزبدة فول سوداني'
    },
    description: {
      en: 'Rich dessert-like indulgence packing healthy fats, potassium, and slow-burning energy.',
      ar: 'طعم غني وحلو كأنك بتشرب حلا، مع دهون صحية وطاقة مستمرة وبروتين مشبع.'
    },
    calories: 320,
    protein: 36,
    carbs: 14,
    fat: 12,
    prepTimeMin: 3,
    ingredients: {
      en: [
        '1 scoop (30g) Chocolate Whey Protein',
        '1 tbsp (16g) 100% natural peanut butter',
        '250 ml skim milk',
        '1/2 tsp unsweetened cocoa powder (optional for deep chocolate taste)',
        '3-4 ice cubes'
      ],
      ar: [
        '1 سكوب (30 جم) واي بروتين شوكولاتة',
        '1 ملعقة كبيرة (16 جم) زبدة فول سوداني طبيعية 100%',
        '250 مل حليب خالي الدسم',
        'نصف ملعقة صغيرة كاكاو خام غير محلى (لطعم شوكولاتة مركز)',
        '3-4 مكعبات ثلج'
      ]
    },
    steps: {
      en: [
        'Pour milk into blender.',
        'Add peanut butter, scoop of chocolate whey, and cocoa powder.',
        'Add ice cubes.',
        'Blend thoroughly for 30 seconds until the peanut butter is completely incorporated.'
      ],
      ar: [
        'حط الحليب في الخلاط.',
        'ضيف زبدة الفول السوداني وسكوب الواي بروتين الشوكولاتة ورشة الكاكاو.',
        'ضيف مكعبات الثلج.',
        'اخلط كويس جداً لمدة 30 ثانية لحد ما زبدة الفول السوداني تدوب تماماً في الشيك.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Chocolate Peanut Butter Protein Shake',
      searchQuery: 'chocolate peanut butter protein shake recipe',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=chocolate+peanut+butter+protein+shake'
    },
    tips: {
      en: 'Use natural peanut butter without added palm oils or hydrogenated fats for heart-healthy unsaturated fats.',
      ar: 'اختار زبدة فول سوداني طبيعية بدون زيوت مهدرجة أو سكر مضاف لصحة القلب.'
    }
  },
  {
    id: 'protein-pancakes',
    name: {
      en: 'Golden Fluffy Protein Pancakes',
      ar: 'بان كيك البروتين الهش الذهبي'
    },
    description: {
      en: 'Warm high-protein breakfast pancakes that satisfy weekend cravings while keeping you on macro target.',
      ar: 'فطار دافي ولذيذ ومشبع يظبط البروتين ويديك إحساس الفطار الفندقي.'
    },
    calories: 350,
    protein: 34,
    carbs: 38,
    fat: 6,
    prepTimeMin: 10,
    ingredients: {
      en: [
        '1 scoop (30g) Whey Protein (Vanilla works best)',
        '1 whole egg (or 2 egg whites)',
        '1/2 ripe banana (mashed well)',
        '30g oat flour (or finely ground oats)',
        '1/4 tsp baking powder',
        '2-3 tbsp milk or water (to adjust batter consistency)'
      ],
      ar: [
        '1 سكوب (30 جم) واي بروتين (الفانيليا ممتازة)',
        '1 بيضة كاملة',
        'نصف موزة مستوية مهروسة بالشوكة',
        '30 جم دقيق شوفان مطحون ناعم',
        'ربع ملعقة صغيرة بيكنج باودر',
        '2-3 ملاعق حليب أو ماء لتعديل قوام الخليط'
      ]
    },
    steps: {
      en: [
        'In a medium bowl, mash the 1/2 banana thoroughly with a fork.',
        'Whisk in the egg until smooth.',
        'Stir in the oat flour, baking powder, and whey protein. Add a splash of milk until you reach a pourable pancake batter consistency.',
        'Heat a non-stick pan over LOW heat with a tiny spray of oil.',
        'Pour batter to form 2-3 small pancakes. Cook for 2-3 minutes on low heat until small bubbles form on top, gently flip, and cook for 1 more minute until golden.'
      ],
      ar: [
        'في طبق، اهرس نصف الموزة كويس جداً بالشوكة.',
        'اخفق البيضة مع الموزة المهروسة لحد ما يتجانسوا.',
        'ضيف دقيق الشوفان والبيكنج باودر وسكوب الواي بروتين. ضيف رشة حليب خفيفة لحد ما القوام يبقى زي عجينة البان كيك العادية.',
        'سخن طاسة غير لاصقة (تيفال/جرانيت) على نار هادية جداً مع مسحة زيت خفيفة.',
        'صب الخليط لعمل 2-3 بان كيك صغيرة. سيبها على نار هادية دقيقتين لحد ما تطلع فقاعات، اقلبها براحة وسيبها دقيقة كمان لحد ما تاخد لون دهبي جميل.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Easy 3-Ingredient Protein Pancakes',
      searchQuery: 'fluffy whey protein pancakes easy recipe',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=whey+protein+pancakes+fluffy'
    },
    tips: {
      en: 'Low heat is crucial! High heat dries whey protein out and makes pancakes rubbery. Keep flame low and flip gently.',
      ar: 'النار الهادية هي السر! النار العالية بتخلي الواي بروتين ينشف ويجلد. خلي النار هادية واقلب براحة.'
    }
  },
  {
    id: 'greek-yogurt-protein-bowl',
    name: {
      en: 'Greek Yogurt Protein Power Bowl',
      ar: 'بولة الزبادي اليوناني المعززة بالبروتين'
    },
    description: {
      en: 'Dual-action fast and slow digesting protein (casein + whey) with prebiotic berries and fiber.',
      ar: 'مزيج بروتين سريع وبطيء الهضم (كازين + واي) مع مضادات الأكسدة وألياف مشبعة لساعات.'
    },
    calories: 250,
    protein: 32,
    carbs: 22,
    fat: 3,
    prepTimeMin: 3,
    ingredients: {
      en: [
        '200g 0% plain Greek yogurt',
        '1/2 scoop (15g) Whey Protein powder (Vanilla, Berry, or Salted Caramel)',
        '50g fresh or frozen berries (blueberries or strawberries)',
        '1 tbsp (10g) rolled oats or chia seeds'
      ],
      ar: [
        '200 جم زبادي يوناني سادة قليل/خالي الدسم',
        'نصف سكوب (15 جم) واي بروتين (فانيليا أو كراميل)',
        '50 جم فراولة أو توت أزرق (طازة أو مجمدة)',
        '1 ملعقة كبيرة (10 جم) شوفان أو بذور الشيا'
      ]
    },
    steps: {
      en: [
        'Place cold Greek yogurt in a dessert bowl.',
        'Sprinkle 1/2 scoop of whey protein on top.',
        'Use a spoon to stir slowly and continuously for 60 seconds until protein dissolves into a thick pudding-like mousse.',
        'Top with fresh berries and oats. Serve cold.'
      ],
      ar: [
        'حط الزبادي اليوناني الساقع في بولة.',
        'رش نصف سكوب الواي بروتين فوقه.',
        'قلب بالمعلقة بهدوء وبشكل متواصل لمدة دقيقة لحد ما البودرة تدوب تماماً ويبقى القوام زي الموس أو البودينج الكريمي.',
        'زين الوش بالفراولة والشوفان واستمتع بأحلى سناك مشبع.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Greek Yogurt High Protein Pudding Snack',
      searchQuery: 'greek yogurt whey protein pudding recipe',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=greek+yogurt+whey+protein+pudding'
    },
    tips: {
      en: 'Add 1 tablespoon of almond milk or water if the mixture gets too thick while stirring. Makes an incredible evening snack.',
      ar: 'لو حسيت القوام تقيل زيادة وأنت بتقلب، ضيف معلقة حليب واحدة بس هيديك قوام موس ممتاز.'
    }
  },
  {
    id: 'protein-ice-cream',
    name: {
      en: 'Anabolic Protein Ice Cream (Nice Cream)',
      ar: 'آيس كريم البروتين الصحي (نايس كريم)'
    },
    description: {
      en: 'High-volume frozen sweet treat that tastes like soft-serve ice cream with zero guilt and 27g protein.',
      ar: 'آيس كريم مثلج بقوام كريمي وطعم لذيذ بحجم كبير يشبع رغبة الحلويات مع 27 جم بروتين.'
    },
    calories: 280,
    protein: 27,
    carbs: 34,
    fat: 3,
    prepTimeMin: 4,
    ingredients: {
      en: [
        '1 medium banana (peeled, sliced, and frozen solid for at least 4 hours)',
        '1 scoop (30g) Whey Protein (Vanilla, Chocolate, or Cookies & Cream)',
        '100 ml cold skim milk or almond milk',
        '3-4 ice cubes'
      ],
      ar: [
        '1 موزة متوسطة (متقشرة ومتقطعة ومتجمدة في الفريزر 4 ساعات على الأقل)',
        '1 سكوب (30 جم) واي بروتين (فانيليا أو شوكولاتة)',
        '100 مل حليب ساقع أو حليب لوز',
        '3-4 مكعبات ثلج'
      ]
    },
    steps: {
      en: [
        'Place frozen banana slices and ice cubes into a food processor or high-speed blender.',
        'Add 100 ml of cold milk and 1 scoop of whey protein.',
        'Pulse several times to break down the frozen fruit, then blend on high, stopping to scrape down sides if necessary.',
        'Blend until a thick soft-serve ice cream consistency forms (do not over-blend or it will melt into a shake).',
        'Scoop into a bowl and enjoy immediately with a spoon.'
      ],
      ar: [
        'حط شرايح الموز المجمد ومكعبات الثلج في محضر الطعام أو خلاط قوي.',
        'ضيف 100 مل حليب بارد وسكوب الواي بروتين.',
        'شغل الخلاط نبضات متقطعة في الأول عشان يكسر الموز المثلج، بعدين شغل بسرعة عالية.',
        'اخلط لحد ما يتحول لقوام كريمي ناعم زي الآيس كريم الإيطالي (ما تخلطش زيادة عن اللزوم عشان ما يسيحش).',
        'صبه في بولة وكل بالمعلقة فوراً وهو ساقع ومتماسك.'
      ]
    },
    image: '/images/recipes/.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'How To Make Protein Fluff / Protein Ice Cream',
      searchQuery: 'anabolic protein ice cream whey recipe',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=anabolic+protein+ice+cream+recipe'
    },
    tips: {
      en: 'Frozen fruit is the secret key to that thick ice cream texture. Keep chopped bananas in ziplock bags in your freezer.',
      ar: 'الموز المجمد هو سر القوام الكريمي. احتفظ دايماً بموز متقطع في أكياس في الفريزر جاهز للاستخدام.'
    }
  }
];
