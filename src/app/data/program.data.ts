import { ProgramDay } from '../models';

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    arabicLabel: 'اليوم الأول',
    name: {
      en: 'Push 1 (Chest Focus)',
      ar: 'دفع 1 (صدر وتراي)'
    },
    focus: {
      en: 'Chest, Front Delts, Triceps & Abs',
      ar: 'صدر، كتف أمامي، ترايسبس وبطن'
    },
    description: {
      en: 'Heavy chest compound pressing with shoulder/tricep accessory volume and direct core work.',
      ar: 'تمارين ضغط قوية للصدر مع عزل للأكتاف والترايسبس والبطن.'
    },
    exercises: [
      { exerciseId: 'barbell-bench-press', sets: 4, repRange: '5-8', restSec: 150, group: 'main' },
      { exerciseId: 'incline-dumbbell-press', sets: 3, repRange: '8-10', restSec: 90, group: 'main' },
      { exerciseId: 'seated-dumbbell-shoulder-press', sets: 3, repRange: '8-10', restSec: 90, group: 'main' },
      { exerciseId: 'cable-fly', sets: 3, repRange: '12-15', restSec: 75, group: 'isolation' },
      { exerciseId: 'lateral-raise', sets: 4, repRange: '12-20', restSec: 60, group: 'isolation' },
      { exerciseId: 'triceps-pushdown', sets: 3, repRange: '10-12', restSec: 60, group: 'isolation' },
      { exerciseId: 'overhead-triceps-extension', sets: 3, repRange: '10-12', restSec: 60, group: 'isolation' },
      { exerciseId: 'cable-crunch', sets: 3, repRange: '12-15', restSec: 60, group: 'abs' },
      { exerciseId: 'plank', sets: 3, repRange: '45-60 s', restSec: 60, group: 'abs' }
    ],
    cardio: {
      type: 'مشي منحدر على السير (LISS)',
      durationMin: 30,
      notes: 'انحدار 10-12%، سرعة 5.5-6 كم/س، نبض 120-140'
    }
  },
  {
    id: 'day-2',
    dayNumber: 2,
    arabicLabel: 'اليوم الثاني',
    name: {
      en: 'Pull 1 (Back Width & Thickness)',
      ar: 'سحب 1 (ظهر وباي)'
    },
    focus: {
      en: 'Lats, Upper Back, Biceps & Forearms',
      ar: 'مجنص، أعلى الظهر، بايسبس وساعد'
    },
    description: {
      en: 'Vertical and horizontal back pulling combined with bicep curls and forearm work.',
      ar: 'سحب رأسي وأفقي للظهر مع تمارين البايسبس والمعصم.'
    },
    exercises: [
      { exerciseId: 'pull-ups', sets: 4, repRange: '6-10', restSec: 150, group: 'main' },
      { exerciseId: 'barbell-row', sets: 4, repRange: '6-8', restSec: 150, group: 'main' },
      { exerciseId: 'seated-cable-row', sets: 3, repRange: '8-12', restSec: 90, group: 'main' },
      { exerciseId: 'face-pull', sets: 3, repRange: '15-20', restSec: 60, group: 'isolation' },
      { exerciseId: 'barbell-curl', sets: 3, repRange: '8-10', restSec: 75, group: 'isolation' },
      { exerciseId: 'incline-dumbbell-curl', sets: 3, repRange: '10-12', restSec: 60, group: 'isolation' },
      { exerciseId: 'db-triceps-kickback', sets: 3, repRange: '12-15', restSec: 75, group: 'isolation' },
      { exerciseId: 'wrist-curl', sets: 3, repRange: '12-20', restSec: 60, group: 'forearms' },
      { exerciseId: 'reverse-ez-curl', sets: 3, repRange: '10-15', restSec: 60, group: 'forearms' }
    ],
    cardio: {
      type: 'كارديو اختياري HIIT (دراجة ثابتة)',
      durationMin: 12,
      optional: true,
      weekCondition: 'متاح من الأسبوع 3 إذا كان الاستشفاء ممتازاً (8 جولات 30 ثانية أقصى جهد / 60 ثانية هادئ)',
      notes: 'تخطاه إذا شعرت بإجهاد في الأرجل'
    }
  },
  {
    id: 'day-3',
    dayNumber: 3,
    arabicLabel: 'اليوم الثالث',
    name: {
      en: 'Legs 1 (Quad Focus)',
      ar: 'رجل 1 (تركيز الأماميات)'
    },
    focus: {
      en: 'Quads, Adductors & Calves',
      ar: 'فخذ أمامي، ضامات وسمانة'
    },
    description: {
      en: 'Heavy squatting and knee extension emphasis with calf development.',
      ar: 'سكوات ودفع رجل مع تركيز كامل على عضلات الفخذ الأمامية والسمانة.'
    },
    exercises: [
      { exerciseId: 'back-squat', sets: 4, repRange: '5-8', restSec: 150, group: 'main' },
      { exerciseId: 'leg-press', sets: 3, repRange: '10-12', restSec: 120, group: 'main' },
      { exerciseId: 'bulgarian-split-squat', sets: 3, repRange: '8-10', restSec: 90, group: 'main' },
      { exerciseId: 'leg-extension', sets: 3, repRange: '12-15', restSec: 60, group: 'isolation' },
      { exerciseId: 'lying-leg-curl', sets: 3, repRange: '10-12', restSec: 75, group: 'isolation' },
      { exerciseId: 'standing-calf-raise', sets: 4, repRange: '10-15', restSec: 60, group: 'isolation' }
    ]
  },
  {
    id: 'day-4',
    dayNumber: 4,
    arabicLabel: 'اليوم الرابع',
    name: {
      en: 'Rest Day (Active Recovery)',
      ar: 'راحة واستشفاء'
    },
    focus: {
      en: 'Rest, Recovery & Daily Steps',
      ar: 'راحة، مشي 30-45 دقيقة، استشفاء'
    },
    description: {
      en: 'Full systemic recovery day. Walk 30-45 min, drink 3L water, and hit 140g protein.',
      ar: 'يوم استشفاء كامل للعضلات والجهاز العصبي. اتمشى 30-45 دقيقة (8-10 آلاف خطوة)، واشرب 3 لتر ماء وحقق هدف الـ 140 جرام بروتين.'
    },
    exercises: [],
    cardio: {
      type: 'مشي خفيف في الهواء الطلق (30-45 دقيقة)',
      durationMin: 45,
      notes: 'مشي خفيف لتنشيط الدورة الدموية والاستشفاء دون إجهاد'
    }
  },
  {
    id: 'day-5',
    dayNumber: 5,
    arabicLabel: 'اليوم الخامس',
    name: {
      en: 'Push 2 (Shoulders & Volume)',
      ar: 'دفع 2 (أكتاف وحجم تدريبي)'
    },
    focus: {
      en: 'Shoulders, Chest & Triceps',
      ar: 'أكتاف، صدر، ترايسبس وبطن'
    },
    description: {
      en: 'Overhead strength work followed by high-volume chest flyes and skull crushers.',
      ar: 'ضغط علوي للكتف مع حجم تدريبي للصدر والترايسبس والبطن.'
    },
    exercises: [
      { exerciseId: 'overhead-press-barbell', sets: 4, repRange: '6-8', restSec: 150, group: 'main' },
      { exerciseId: 'incline-barbell-press', sets: 3, repRange: '8-10', restSec: 120, group: 'main' },
      { exerciseId: 'flat-dumbbell-press', sets: 3, repRange: '8-12', restSec: 90, group: 'main' },
      { exerciseId: 'decline-cable-press', sets: 3, repRange: '10-12', restSec: 90, group: 'main' },
      { exerciseId: 'cable-lateral-raise', sets: 4, repRange: '15-20', restSec: 60, group: 'isolation' },
      { exerciseId: 'low-to-high-cable-crossover', sets: 3, repRange: '12-15', restSec: 60, group: 'isolation' },
      { exerciseId: 'skull-crushers', sets: 3, repRange: '8-12', restSec: 75, group: 'isolation' },
      { exerciseId: 'rope-pushdown', sets: 3, repRange: '12-15', restSec: 60, group: 'isolation' },
      { exerciseId: 'hanging-leg-raise', sets: 3, repRange: '10-15', restSec: 60, group: 'abs' },
      { exerciseId: 'ab-wheel-rollout', sets: 3, repRange: '8-12', restSec: 60, group: 'abs' }
    ],
    cardio: {
      type: 'مشي منحدر على السير (LISS)',
      durationMin: 30,
      notes: 'انحدار 10-12%، سرعة 5.5-6 كم/س'
    }
  },
  {
    id: 'day-6',
    dayNumber: 6,
    arabicLabel: 'اليوم السادس',
    name: {
      en: 'Pull 2 (Back Thickness & Density)',
      ar: 'سحب 2 (كثافة وسُمك الظهر)'
    },
    focus: {
      en: 'Mid-Back, Upper Lats, Rear Delts & Forearms',
      ar: 'وسط الظهر، أعلى المجنص، كتف خلفي وساعد'
    },
    description: {
      en: 'Rowing heavy for back density with neutral pulldowns, rear delts, and loaded carries.',
      ar: 'سحب أرضي وجهاز لكثافة الظهر مع كتف خلفي وباي وحمل أوزان للساعد.'
    },
    exercises: [
      { exerciseId: 't-bar-row', sets: 4, repRange: '8-10', restSec: 120, group: 'main' },
      { exerciseId: 'close-grip-lat-pulldown', sets: 3, repRange: '10-12', restSec: 90, group: 'main' },
      { exerciseId: 'one-arm-dumbbell-row', sets: 3, repRange: '10-12', restSec: 90, group: 'main' },
      { exerciseId: 'straight-arm-pulldown', sets: 3, repRange: '12-15', restSec: 60, group: 'isolation' },
      { exerciseId: 'rear-delt-fly', sets: 3, repRange: '15-20', restSec: 60, group: 'isolation' },
      { exerciseId: 'hammer-curl', sets: 3, repRange: '10-12', restSec: 60, group: 'isolation' },
      { exerciseId: 'preacher-curl', sets: 3, repRange: '10-12', restSec: 60, group: 'isolation' },
      { exerciseId: 'db-triceps-kickback', sets: 3, repRange: '12-15', restSec: 75, group: 'isolation' },
      { exerciseId: 'reverse-wrist-curl', sets: 3, repRange: '15-20', restSec: 60, group: 'forearms' },
      { exerciseId: 'farmers-walk', sets: 3, repRange: '30-40 m', restSec: 75, group: 'forearms' }
    ],
    cardio: {
      type: 'مشي منحدر على السير (LISS)',
      durationMin: 30,
      notes: 'انحدار 10-12%، سرعة 5.5-6 كم/س'
    }
  },
  {
    id: 'day-7',
    dayNumber: 7,
    arabicLabel: 'اليوم السابع',
    name: {
      en: 'Legs 2 (Hamstrings & Glutes Focus)',
      ar: 'رجل 2 (خلفيات وأرداف)'
    },
    focus: {
      en: 'Hamstrings, Glutes & Abs',
      ar: 'فخذ خلفي، أرداف وبطن'
    },
    description: {
      en: 'Posterior chain loading with Romanian deadlifts, hip thrusts, and deep hamstring flexion.',
      ar: 'تركيز كامل على السلسلة الخلفية: ديدليفت روماني وهيب ثرست وعزل للخلفيات.'
    },
    exercises: [
      { exerciseId: 'romanian-deadlift', sets: 4, repRange: '6-10', restSec: 150, group: 'main' },
      { exerciseId: 'hack-squat', sets: 3, repRange: '8-12', restSec: 120, group: 'main' },
      { exerciseId: 'seated-leg-curl', sets: 3, repRange: '10-15', restSec: 90, group: 'isolation' },
      { exerciseId: 'hip-thrust', sets: 3, repRange: '8-12', restSec: 100, group: 'main' },
      { exerciseId: 'seated-calf-raise', sets: 4, repRange: '12-20', restSec: 60, group: 'isolation' },
      { exerciseId: 'reverse-crunch', sets: 3, repRange: '12-15', restSec: 60, group: 'abs' },
      { exerciseId: 'side-plank', sets: 3, repRange: '30 s per side', restSec: 45, group: 'abs' }
    ]
  }
];

export const WEEKS_INFO = [
  { weekNo: 1, labelAr: 'الأسبوع الأول' },
  { weekNo: 2, labelAr: 'الأسبوع الثاني' },
  { weekNo: 3, labelAr: 'الأسبوع الثالث' },
  { weekNo: 4, labelAr: 'الأسبوع الرابع' }
];
