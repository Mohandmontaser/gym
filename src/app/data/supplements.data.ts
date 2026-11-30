import { Supplement } from '../models';

export const SUPPLEMENTS_DATA: Supplement[] = [
  {
    id: 'whey',
    name: {
      en: 'Whey Protein',
      ar: 'واي بروتين (Whey Protein)'
    },
    dose: {
      en: '1-2 scoops/day (30-60g powder, providing 24-48g protein)',
      ar: '1 إلى 2 سكوب يومياً (30-60 جم بودرة، تديك 24-48 جم بروتين صافي)'
    },
    timing: {
      en: 'Post-workout within 1-2 hours or between meals to hit daily 140g protein target.',
      ar: 'بعد التمرين مباشرة أو خلال ساعتين، أو بين الوجبات لتقفيل احتياج الـ 140 جرام بروتين.'
    },
    howToTake: {
      en: 'Mix with 250-300 ml cold water or skim milk in a shaker with ice. Never mix into boiling water as it curdles.',
      ar: 'اخلطه مع 250-300 مل ماء بارد أو حليب خالي الدسم في الشيكر مع مكعبات ثلج. اوعى تخلطه في ماء مغلي.'
    },
    warnings: {
      en: 'Whey is a supplement to complete your whole food protein intake, not a complete meal replacement. Limit to 1-2 scoops/day; get the majority from eggs, chicken, and dairy.',
      ar: 'الواي مكمل غذائي لتقفيل احتياجك وليس بديلاً عن الأكل الطبيعي. ما تزودش عن سكوبين في اليوم والباقي من الفراخ والبيض والزبادي.'
    },
    optional: false,
    defaultDailyTarget: true
  },
  {
    id: 'creatine',
    name: {
      en: 'Creatine Monohydrate',
      ar: 'كرياتين مونوهيدرات (Creatine Monohydrate)'
    },
    dose: {
      en: '5g daily (one level scoop)',
      ar: '5 جرام يومياً (سكوب ممسوح واحد)'
    },
    timing: {
      en: 'Any consistent time of day, every single day including rest days. (Post-workout with carbs/protein aids slight uptake).',
      ar: 'في أي وقت ثابت كل يوم، حتى في أيام الراحة (بعد التمرين مع شيك البروتين أو وجبة فيها كارب بيكون امتصاصه أسرع سنة).'
    },
    howToTake: {
      en: 'Dissolve in 250-300 ml of water or into your post-workout shake. No loading phase required; muscle stores saturate smoothly in 3-4 weeks.',
      ar: 'دوبه في 250-300 مل ماء أو في شيك البروتين. مش محتاج مرحلة تحميل (Loading Phase)؛ العضلات هتشبع تماماً خلال 3-4 أسابيع بجرعة الـ 5 جم الثابتة.'
    },
    warnings: {
      en: 'Normal and expected: 1-2 kg initial water weight gain inside muscle cells (intracellular hydration, makes muscles fuller). Drink at least 3-3.5 liters of water daily. Consult a doctor first if you have pre-existing kidney conditions.',
      ar: 'طبيعي ومتوقع جداً: زيادة 1-2 كجم وزن ماء مخزن داخل خلايا العضلات (ترطيب عضلي مفيد بيدي شكل أضخم). اشرب على الأقل 3 لتر ماء يومياً. لو عندك مشاكل سابقة في الكلى استشر طبيبك.'
    },
    optional: false,
    defaultDailyTarget: true
  },
  {
    id: 'eaa',
    name: {
      en: 'Essential Amino Acids (EAA)',
      ar: 'أحماض أمينية أساسية (EAA)'
    },
    dose: {
      en: '1 serving (~8-10g)',
      ar: 'سكوب واحد (~8-10 جم)'
    },
    timing: {
      en: 'Intra-workout (sipped during training) or 15-30 minutes pre-workout.',
      ar: 'أثناء التمرين (شرب على فترات وسط التدريب) أو قبل التمرين بربع ساعة.'
    },
    howToTake: {
      en: 'Mix with 500-750 ml of cold water and sip during intense sessions.',
      ar: 'اخلطه مع 500-750 مل ماء بارد واشربه أثناء جلسة التمرين القوية.'
    },
    warnings: {
      en: 'Highly beneficial if training fasted or if your last meal was >3-4 hours ago. Purely optional if daily protein intake is already hitting 140g from quality animal sources.',
      ar: 'مفيد جداً لو بتتمرن صايم أو مر أكتر من 3-4 ساعات على آخر وجبة. اختياري تماماً لو بتاكل وجبة كويسة قبل التمرين ومحقق احتياج الـ 140 جم بروتين.'
    },
    optional: true,
    defaultDailyTarget: false
  },
  {
    id: 'pre-workout',
    name: {
      en: 'Pre-Workout (Caffeine & Pump)',
      ar: 'بري وورك أوت (طاقة وتركيز)'
    },
    dose: {
      en: 'Start with 1/2 scoop to assess tolerance; max 1 scoop.',
      ar: 'ابدأ بنصف سكوب أول أسبوع لاختبار تحملك؛ وأقصى جرعة 1 سكوب.'
    },
    timing: {
      en: '20-30 minutes before training. Avoid taking within 6-8 hours of bedtime to protect sleep quality.',
      ar: 'قبل التمرين بـ 20-30 دقيقة. ممنوع تاخده قبل ميعاد النوم بـ 6 إلى 8 ساعات عشان ما يبوظش نومك واستشفائك.'
    },
    howToTake: {
      en: 'Mix with 200-250 ml of cold water and drink quickly.',
      ar: 'دوبه في 200 مل ماء بارد واشربه.'
    },
    warnings: {
      en: 'Keep total daily caffeine from all sources (pre-workout + coffee + tea) under 400 mg. Skip on rest days. Take a 1-week break every 6-8 weeks to reset adenosine sensitivity. Tingling sensation (paresthesia) from Beta-Alanine is harmless. Avoid if you have heart conditions, high blood pressure, or severe anxiety.',
      ar: 'خلي إجمالي الكافيين اليومي من كل المصادر (مكمل + قهوة + شاي) أقل من 400 ملجم. ما تاخدوش في أيام الراحة. خد أسبوع راحة منه كل 6-8 أسابيع لتجديد حساسية المستقبلات. وخز أو تنميل الوجه والإيد بسبب البيتا-ألانين طبيعي وغير ضار تماماً. تجنبه لو بتعاني من ضغط دم مرتفع أو مشاكل في القلب.'
    },
    optional: true,
    defaultDailyTarget: false
  },
  {
    id: 'zinc',
    name: {
      en: 'Zinc',
      ar: 'زنك'
    },
    dose: {
      en: '15-30 mg',
      ar: '15–30 مجم'
    },
    timing: {
      en: 'Once a day with a meal (preferably dinner)',
      ar: 'مرة في اليوم مع وجبة (الأفضل العشا)'
    },
    optional: false,
    defaultDailyTarget: true
  },
  {
    id: 'multivitamin',
    name: {
      en: 'Multivitamin',
      ar: 'مالتي فيتامينز'
    },
    dose: {
      en: '1 tablet',
      ar: 'حبة واحدة'
    },
    timing: {
      en: 'Once a day with breakfast',
      ar: 'مرة في اليوم مع الفطار'
    },
    optional: false,
    defaultDailyTarget: true
  },
  {
    id: 'b12',
    name: {
      en: 'Vitamin B12',
      ar: 'فيتامين B12'
    },
    dose: {
      en: '1000 mcg',
      ar: '1000 مكجم'
    },
    timing: {
      en: 'Once a day, preferably morning',
      ar: 'مرة في اليوم، الأفضل الصبح'
    },
    optional: false,
    defaultDailyTarget: true
  },
  {
    id: 'omega-3',
    name: {
      en: 'Omega-3 Fish Oil',
      ar: 'أوميجا 3 زيت السمك (Omega-3)'
    },
    dose: {
      en: '1,000 - 2,000 mg combined EPA + DHA',
      ar: '1,000 إلى 2,000 ملجم صافي EPA + DHA'
    },
    timing: {
      en: 'With lunch or dinner.',
      ar: 'مع وجبة الغداء أو العشاء.'
    },
    howToTake: {
      en: 'Swallow with water during a meal.',
      ar: 'كبسولة مع ماء وسط الأكل.'
    },
    warnings: {
      en: 'Reduces joint inflammation from heavy lifting and supports cardiovascular recovery.',
      ar: 'يقلل التهابات المفاصل الناتجة عن الأوزان الثقيلة ويدعم صحة القلب والشرايين.'
    },
    optional: true,
    defaultDailyTarget: true
  }
];

export interface MealItem {
  name: { en: string; ar: string };
  portion: { en: string; ar: string };
  macros: { calories: number; protein: number; carbs: number; fat: number };
  items: { en: string[]; ar: string[] };
}

export const SAMPLE_DAY_OF_EATING: MealItem[] = [
  {
    name: { en: 'Meal 1: Breakfast', ar: 'الوجبة 1: فطار الصباح' },
    portion: { en: 'Around 8:30 AM', ar: 'الساعة 8:30 صباحاً' },
    macros: { calories: 520, protein: 32, carbs: 55, fat: 18 },
    items: {
      en: [
        '3 whole eggs (scrambled or boiled with drop of olive oil)',
        '1 traditional Baladi bread (or 2 slices whole wheat toast)',
        '1 glass skim milk (200 ml)',
        'Sliced cucumber and fresh tomatoes'
      ],
      ar: [
        '3 بيضات كاملة (مسلوق أو أومليت بمسحة زيت زيتون)',
        '1 رغيف بلدي أسمر بالردة (أو 2 شريحة توست بني)',
        'كوب حليب خالي الدسم (200 مل)',
        'خيار وطماطم طازجة'
      ]
    }
  },
  {
    name: { en: 'Meal 2: Lunch (Main Fuel)', ar: 'الوجبة 2: غداء الطاقة' },
    portion: { en: 'Around 1:30 PM', ar: 'الساعة 1:30 ظهراً' },
    macros: { calories: 650, protein: 52, carbs: 65, fat: 16 },
    items: {
      en: [
        '200g grilled skinless chicken breast',
        '200g cooked white or basmati rice (approx. 1 medium bowl)',
        'Large green garden salad with lemon juice & 1 tbsp extra virgin olive oil',
        'Cooked green beans or zucchini'
      ],
      ar: [
        '200 جم صدور دجاج مشوية (موزونة بعد الطهي)',
        '200 جم أرز أبيض أو بسمتي مطبوخ (بولة متوسطة)',
        'طبق سلطة خضراء كبير مع ليمون وملعقة زيت زيتون بكر',
        'خضار سوتيه (كوسة وفاصوليا خضراء)'
      ]
    }
  },
  {
    name: { en: 'Pre-Workout Snack', ar: 'سناك ما قبل التمرين' },
    portion: { en: '45-60 min before workout', ar: 'قبل التمرين بـ 45 دقيقة' },
    macros: { calories: 120, protein: 2, carbs: 28, fat: 0 },
    items: {
      en: [
        '1 medium ripe banana',
        'Black coffee (or 1/2 scoop pre-workout)'
      ],
      ar: [
        '1 موزة متوسطة مستوية (طاقة سريعة سهلة الهضم)',
        'فنجان قهوة سادة أو شوت إسبريسو'
      ]
    }
  },
  {
    name: { en: 'Post-Workout Shake', ar: 'شيك الاستشفاء بعد التمرين' },
    portion: { en: 'Within 30-60 min post-workout', ar: 'بعد التمرين بنصف ساعة' },
    macros: { calories: 500, protein: 38, carbs: 68, fat: 7 },
    items: {
      en: [
        'IronLog Oats & Banana Shake: 1 scoop Whey Protein + 1 banana + 40g oats + 250ml milk + 5g Creatine'
      ],
      ar: [
        'شيك الشوفان والموز: 1 سكوب واي بروتين + موزة + 40 جم شوفان + 250 مل حليب + 5 جم كرياتين مونوهيدرات'
      ]
    }
  },
  {
    name: { en: 'Meal 3: Dinner (Slow Release)', ar: 'الوجبة 3: عشاء الاستشفاء' },
    portion: { en: 'Around 9:00 PM', ar: 'الساعة 9:00 مساءً' },
    macros: { calories: 480, protein: 32, carbs: 26, fat: 18 },
    items: {
      en: [
        '200g plain Greek yogurt (0% or low fat)',
        'A small handful of almonds or mixed raw nuts (25g)',
        '1 medium apple or berries'
      ],
      ar: [
        '200 جم زبادي يوناني سادة قليل الدسم (بروتين كازين بطيء الهضم للنوم)',
        'حفنة مكسرات نية (لوز أو عين جمل 25 جم دهون صحية)',
        'تفاحة متوسطة أو توت'
      ]
    }
  }
];

export const DAILY_NUTRITION_TARGETS_SUMMARY = {
  totalCalories: 2270,
  totalProtein: 156,
  totalCarbs: 242,
  totalFat: 59,
  waterLiters: 3.5,
  stepsTarget: '8,000 - 10,000 steps'
};
