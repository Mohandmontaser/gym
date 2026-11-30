import { Exercise } from '../models';

export const EXERCISES_DATA: Exercise[] = [
  // --- SATURDAY / PUSH 1 ---
  {
    id: 'barbell-bench-press',
    name: {
      en: 'Barbell Bench Press',
      ar: 'بنش برس بالبار المستوي'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders', 'triceps']
    },
    equipment: 'barbell',
    category: 'chest',
    defaultSets: 4,
    defaultRepRange: '5-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Lie flat on the bench with your eyes directly under the racked barbell.',
        'Grip the bar slightly wider than shoulder-width, squeeze your shoulder blades together and plant your feet firmly on the ground.',
        'Unrack the bar and hold it with arms locked over your chest.',
        'Lower the bar with control to your lower-mid sternum, keeping elbows tucked at roughly 45-75 degrees.',
        'Press the bar explosively back to the starting position without bouncing off your chest.'
      ],
      ar: [
        'نام مستوي على البنش واضبط عينيك مباشرة تحت البار.',
        'امسك البار بمسافة أوسع شوية من عرض كتفك، ضم لوحي الكتف لورا وثبت رجليك كويس في الأرض.',
        'ارفع البار وثبته فوق صدرك مع فرد ذراعيك.',
        'انزل بالبار بالراحة وبتحكم لمنتصف الصدر، مع زاوية كوع حوالي 45-70 درجة.',
        'ادفع البار بقوة لفوق لنقطة البداية من غير ما ترزع البار في صدرك.'
      ]
    },
    cues: {
      en: ['Retract and depress scapula', 'Leg drive throughout the movement', 'Bend the bar cue for lat engagement'],
      ar: ['ضم كتفك لورا ونزله لتحت', 'اضغط برجلك في الأرض', 'تخيل إنك بتثني البار عشان تشغل المجنص']
    },
    mistakes: {
      en: ['Flaring elbows out at 90 degrees', 'Bouncing the barbell off the sternum', 'Lifting hips off the bench'],
      ar: ['فتح الكوع لبرة بزاوية 90 درجة يضغط على الكتف', 'نطر البار من على الصدر', 'رفع الوسط من على البنش']
    },
    alternatives: {
      easier: { name: 'Dumbbell Bench Press', note: 'Better freedom of movement and stabilizer recruitment' },
      harder: { name: 'Paused Barbell Bench Press', note: 'Pause 2 seconds at chest level' }
    },
    image: '/images/exercises/barbell-bench-press/0.jpg',
    video: {
      provider: 'youtube',
      id: 'rT7DgCr-3pg',
      title: 'How To Bench Press For Maximum Chest Growth',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/rT7DgCr-3pg'
    }
  },
  {
    id: 'incline-dumbbell-press',
    name: {
      en: 'Incline Dumbbell Press',
      ar: 'تجميع دمبل على بنش عالي'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders', 'triceps']
    },
    equipment: 'dumbbell',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '8-10',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Set an adjustable bench to a 30-45 degree incline.',
        'Kick the dumbbells up with your knees to shoulder height and lean back.',
        'Retract your shoulder blades and keep your core braced.',
        'Press the dumbbells upwards in a slight converging arc, stopping just before touching at the top.',
        'Lower slowly under control until you feel a deep stretch in your upper chest.'
      ],
      ar: [
        'اضبط البنش على زاوية 30 لـ 45 درجة (ما تخليهوش عالي أوي عشان ما يقلبش كتف).',
        'ارفع الدمبلز بركبك لمستوى كتفك وارجع بضهرك.',
        'ثبت لوحي كتفك للخلف وشد عضلات بطنك.',
        'ادفع الدمبلز لأعلى في مسار مقوس خفيف لفوق من غير ما تخبطهم في بعض.',
        'انزل بالراحة وبتحكم لحد ما تحس بإطالة واضحة في أعلى الصدر.'
      ]
    },
    cues: {
      en: ['Keep bench angle moderate (30 deg preferred)', 'Lead with your chest', 'Control the 3-second eccentric'],
      ar: ['زاوية البنش 30 درجة أحسن زاوية لأعلى الصدر', 'صدرك مرفوع دايماً', 'انزل في 3 ثواني بهدوء']
    },
    mistakes: {
      en: ['Setting incline too steep (>45 deg shifts load to front delts)', 'Clanking dumbbells together at top', 'Incomplete range of motion'],
      ar: ['رفع البنش أكتر من 45 درجة بيحمل على الكتف الأمامي مش الصدر', 'خبط الدمبلز في بعض في القمة', 'نصف عدة وعدم النزول للنهاية']
    },
    alternatives: {
      easier: { name: 'Incline Smith Machine Press' },
      harder: { name: 'Incline Dumbbell Press with 3s eccentric' }
    },
    image: '/images/exercises/incline-dumbbell-press/0.jpg',
    video: {
      provider: 'youtube',
      id: '8iPEnn-ltC8',
      title: 'How To Incline Dumbbell Bench Press',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/8iPEnn-ltC8'
    }
  },
  {
    id: 'seated-dumbbell-shoulder-press',
    name: {
      en: 'Seated Dumbbell Shoulder Press',
      ar: 'ضغط كتف بالدمبل جالس'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: ['triceps']
    },
    equipment: 'dumbbell',
    category: 'shoulders',
    defaultSets: 3,
    defaultRepRange: '8-10',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Sit on an upright bench with back support angled slightly back (75-80 degrees).',
        'Hoist dumbbells to shoulder level with elbows slightly angled forward in the scapular plane.',
        'Brace your core and press the weights overhead until arms are extended.',
        'Lower under strict control back to ear/shoulder level.'
      ],
      ar: [
        'اقعد على بنش مستند الضهر بزاوية حوالي 75-80 درجة.',
        'ارفع الدمبلز لمستوى الكتف وخلي كوعك مايل لقدام سنة (في مستوى لوح الكتف).',
        'شد بطنك وادفع الوزن لأعلى لحد ما تفرد دراعك بدون قفل الكوع بعنف.',
        'انزل بتحكم تام لمستوى ودنك أو أول كتفك.'
      ]
    },
    cues: {
      en: ['Elbows in the scapular plane (not flared wide)', 'Do not arch lower back excessively'],
      ar: ['كوعك مايل للأمام شوية مش مفتوح 180 درجة', 'ما تقوسش ضهرك لتحت']
    },
    mistakes: {
      en: ['Hyperextending lumbar spine', 'Bouncing weights at bottom'],
      ar: ['تقويس أسفل الظهر بشدة', 'نط الأوزان من تحت']
    },
    alternatives: {
      easier: { name: 'Machine Shoulder Press' },
      harder: { name: 'Standing Overhead Barbell Press' }
    },
    image: '/images/exercises/seated-dumbbell-shoulder-press/0.jpg',
    video: {
      provider: 'youtube',
      id: 'qEwKCR5JCog',
      title: 'Dumbbell Shoulder Press Proper Form',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/qEwKCR5JCog'
    }
  },
  {
    id: 'cable-fly',
    name: {
      en: 'Cable Fly / Pec Deck',
      ar: 'تفتيح كابل للصدر / جهاز بيج ديك'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders']
    },
    equipment: 'cable',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 75,
    isCompound: false,
    steps: {
      en: [
        'Set pulleys to chest height. Grab handles and take a small step forward in a staggered stance.',
        'Maintain a slight, fixed bend in your elbows throughout the movement.',
        'Bring your hands together in front of your chest in a hugging motion, squeezing the pectorals.',
        'Open arms slowly to feel a deep chest stretch without letting shoulders roll forward.'
      ],
      ar: [
        'اضبط بكرات الكابل على مستوى الصدر. امسك المقابض وخد خطوة خفيفة للأمام.',
        'حافظ على ثنية خفيفة وثابتة في كوعك طول التمرين.',
        'ضم إيديك للأمام في حركة زي الحضن، واعتصر عضلات الصدر في القمة ثانية.',
        'ارجع بالراحة للخلف لحد ما تحس بإطالة كويسة في الصدر من غير ما كتفك يرمي لقدام.'
      ]
    },
    cues: {
      en: ['Hug a big tree cue', 'Squeeze your chest at peak contraction', 'Hold peak for 1 second'],
      ar: ['تخيل إنك بتحضن شجرة كبيرة', 'اعصر الصدر كويس في القمة', 'ثبت ثانية في الانقباض']
    },
    mistakes: {
      en: ['Turning movement into a press by bending and straightening elbows', 'Excessive shoulder internal rotation'],
      ar: ['تحويل التمرين لضغط عن طريق ثني وفرد الكوع', 'لف الكتف للداخل بصورة مبالغ فيها']
    },
    alternatives: {
      easier: { name: 'Pec Deck Machine Fly' },
      harder: { name: 'Cable Fly with 2-second peak squeeze' }
    },
    image: '/images/exercises/cable-fly/0.jpg',
    video: {
      provider: 'youtube',
      id: '4m2P87-hH8k',
      title: 'How To Cable Fly / Crossover',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/4m2P87-hH8k'
    }
  },
  {
    id: 'lateral-raise',
    name: {
      en: 'Dumbbell Lateral Raise',
      ar: 'رفرفة جانبي بالدمبل'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: ['forearms']
    },
    equipment: 'dumbbell',
    category: 'shoulders',
    defaultSets: 4,
    defaultRepRange: '12-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Stand with feet shoulder-width apart, holding dumbbells at your sides with palms facing in.',
        'Hinge forward slightly at the hips (10-15 degrees) to align with side delt fiber angle.',
        'Raise arms out to sides leading with your elbows until parallel with floor.',
        'Pause momentarily at shoulder height and lower slowly.'
      ],
      ar: [
        'اقف ورجلك في عرض كتفك، وماسك الدمبلز على جنبك وكف إيدك باصص لجسمك.',
        'ميل بجذعك لقدام زاوية بسيطة جداً (10-15 درجة) لتوجيه الحمل على الكتف الجانبي بالظبط.',
        'ارفع دراعك للجنب بكوعك لفوق لحد مستوى كتفك.',
        'اثبت جزء من الثانية وانزل ببطء وتحكم.'
      ]
    },
    cues: {
      en: ['Lead with elbows, not wrists', 'Pour water cue (pinky slightly elevated)', 'Slight torso lean forward'],
      ar: ['الكوع هو اللي بيقود الحركة مش المعصم', 'ميل بسيط لقدام', 'تحكم في النزول وما ترميش الوزن']
    },
    mistakes: {
      en: ['Using heavy momentum / swinging hips', 'Shrugging traps up to ears', 'Raising arms too high above shoulders'],
      ar: ['المرجحة واستخدام الوسط لرفع وزن تقيل', 'رفع الترابيس للأعلى وقفل الرقبة', 'رفع الدراعين أعلى من مستوى الكتف']
    },
    alternatives: {
      easier: { name: 'Seated Lateral Raise' },
      harder: { name: 'Cable Lateral Raise (constant tension)' }
    },
    image: '/images/exercises/lateral-raise/0.jpg',
    video: {
      provider: 'youtube',
      id: '3VcKaXpzqRo',
      title: 'Stop Doing Lateral Raises Like This',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/3VcKaXpzqRo'
    }
  },
  {
    id: 'triceps-pushdown',
    name: {
      en: 'Triceps Straight-Bar Pushdown',
      ar: 'ترايسبس بوش داون بالبار'
    },
    muscles: {
      primary: ['triceps'],
      secondary: []
    },
    equipment: 'cable',
    category: 'triceps',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Attach a straight or EZ-bar to a high cable pulley.',
        'Pin your elbows tight by your ribcage with an overhand grip.',
        'Push the bar down smoothly until your arms are fully locked out at the bottom.',
        'Squeeze your triceps for one count, then return with control until forearms reach parallel.'
      ],
      ar: [
        'ركب بار مستقيم أو زجزاج على بكرة الكابل العالية.',
        'ثبت كوعك بجانب ضلوعك وما تحركهوش خالص.',
        'ادفع البار لتحفل بالكامل لحد ما تفرد الترايسبس للآخر.',
        'اعصر الترايسبس ثانية تحت، وبعدين ارجع بتحكم لحد ما الساعد يكون موازي للأرض.'
      ]
    },
    cues: {
      en: ['Keep elbows glued to sides', 'Full lockout at bottom', 'Do not let shoulders roll forward'],
      ar: ['كوعك مسمار في جنبك', 'فرد كامل في الأسفل', 'ما تخليش كتافك تتحرك معاك']
    },
    mistakes: {
      en: ['Letting elbows drift forward and backward', 'Leaning whole body weight onto the bar'],
      ar: ['تحريك الكوع لقدام وورا واستخدام الزخم', 'التحميل بوزن جسمك كله على الكابل']
    },
    alternatives: {
      easier: { name: 'Resistance Band Pushdown' },
      harder: { name: 'Rope Pushdown with flared finish' }
    },
    image: '/images/exercises/triceps-pushdown/0.jpg',
    video: {
      provider: 'youtube',
      id: '2-LAMcpzODU',
      title: 'How To Tricep Pushdown For Bigger Triceps',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2-LAMcpzODU'
    }
  },
  {
    id: 'overhead-triceps-extension',
    name: {
      en: 'Overhead Cable / DB Triceps Extension',
      ar: 'ترايسبس أوفر هيد (فوق الراس)'
    },
    muscles: {
      primary: ['triceps'],
      secondary: []
    },
    equipment: 'cable',
    category: 'triceps',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Set a cable pulley at elbow height or hold a dumbbell overhead with both hands.',
        'Face away from the stack in a stable split stance.',
        'Keep upper arms close to your ears pointing forward and upwards.',
        'Extend elbows fully to lock out overhead, stretching the long head of the triceps.',
        'Lower back slowly behind your head for a deep stretch.'
      ],
      ar: [
        'اضبط الكابل على ارتفاع مناسب وامسك الحبل أو دمبل بكلتا اليدين فوق الرأس.',
        'اقف بوضعية رجل أمام ورجل خلف لتثبيت الجسم.',
        'خلي دراعاتك بجانب رأسك وثابتة للأعلى.',
        'افرد دراعك للأمام ولأعلى عشان تعصر الرأس الطويلة للترايسبس.',
        'انزل بالراحة ورا راسك لتحصل على أقصى إطالة.'
      ]
    },
    cues: {
      en: ['Deep stretch on the long head behind the head', 'Keep upper arms still'],
      ar: ['إطالة عميقة ورا الراس', 'ثبت الجزء العلوي من الدراع']
    },
    mistakes: {
      en: ['Flaring elbows excessively wide', 'Arching lumbar back severely'],
      ar: ['فتح الكوع واسع جداً لبرة', 'تقويس أسفل الظهر']
    },
    alternatives: {
      easier: { name: 'Seated Dumbbell Overhead Extension' },
      harder: { name: 'Incline Cable Overhead Extension' }
    },
    image: '/images/exercises/overhead-triceps-extension/0.jpg',
    video: {
      provider: 'youtube',
      id: '_gsUItkyXxQ',
      title: 'Overhead Tricep Extension Form Guide',
      channel: 'Sean Nalewanyj',
      embedUrl: 'https://www.youtube-nocookie.com/embed/_gsUItkyXxQ'
    }
  },
  {
    id: 'cable-crunch',
    name: {
      en: 'Kneeling Cable Crunch',
      ar: 'طحن البطن بالكابل راكعاً'
    },
    muscles: {
      primary: ['abs'],
      secondary: []
    },
    equipment: 'cable',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Attach a rope handle to a high cable pulley and kneel about 2-3 feet back.',
        'Hold the rope ends tucked against your ears or sides of your head.',
        'Fix your hips in place; do not sit back onto your heels during the rep.',
        'Contract your abs and curl your ribcage down towards your pelvis, rounding your spine.',
        'Slowly extend back up until your torso is parallel to the ground.'
      ],
      ar: [
        'ركب الحبل في البكرة العالية وانزل على ركبتك على بعد خطوة.',
        'امسك أطراف الحبل عند ودنك أو جنب راسك وثبتهم.',
        'ثبت وسطك وما تقعدش على كعوب رجليك وأنت بتنزل.',
        'اقفل عضلات بطنك وقوس ضهرك لتحت بحيث تقرب القفص الصدري لعظمة الحوض.',
        'ارجع بالراحة لفوق مع ثبات الحوض في مكانه.'
      ]
    },
    cues: {
      en: ['Flex the spine, do not just bend at hips', 'Keep hips high and stationary', 'Exhale completely at the crunch'],
      ar: ['اثني العمود الفقري مش بس مفصل الفخذ', 'وسطك عالي وثابت', 'خرج النفس كله وأنت بتعصر بطنك']
    },
    mistakes: {
      en: ['Sitting back onto heels (uses hip flexors)', 'Pulling with arm strength rather than contracting abs'],
      ar: ['القعدة على الكعب بيشغل عضلات الفخذ مش البطن', 'الشد بالدراع بدل عصر البطن']
    },
    alternatives: {
      easier: { name: 'Decline Bench Crunch' },
      harder: { name: 'Weighted Hanging Leg Raise' }
    },
    image: '/images/exercises/cable-crunch/0.jpg',
    video: {
      provider: 'youtube',
      id: '2fORO70ewSA',
      title: 'How To Do Kneeling Cable Crunches Properly',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2fORO70ewSA'
    }
  },
  {
    id: 'plank',
    name: {
      en: 'Isometric Plank',
      ar: 'تمرين البلانك للبطن والكور'
    },
    muscles: {
      primary: ['abs'],
      secondary: ['shoulders', 'glutes']
    },
    equipment: 'bodyweight',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '45-60 s',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Place forearms on the floor with elbows directly under shoulders.',
        'Extend legs straight behind you, resting on balls of your feet.',
        'Tuck your pelvis under (posterior pelvic tilt), squeeze glutes, and brace abs hard.',
        'Maintain a rigid straight line from heels to ears without sagging or piking hips.'
      ],
      ar: [
        'حط سواعدك على الأرض بحيث يكون الكوع تحت الكتف بالظبط.',
        'افرد رجليك لورا واستند على صوابع رجلك.',
        'شد عضلات بطنك وأردافك بقوة ولف الحوض للداخل خفيف.',
        'خلي جسمك كله مسطرة واحدة ثابتة من الكعب للراس بدون نزول الوسط.'
      ]
    },
    cues: {
      en: ['Active tension: pull elbows towards toes', 'Squeeze glutes rock hard', 'Breathe steadily'],
      ar: ['شد جسمك كأنك بتسحب كوعك لرجلك', 'اعصر الأرداف بقوة', 'تنفس بانتظام وما تكتمش نفسك']
    },
    mistakes: {
      en: ['Hips sagging towards the floor (hurts lower back)', 'Piking hips too high in the air'],
      ar: ['سقوط الوسط لتحت مما يضغط على القطنية', 'رفع الوسط عالي زيادة زي الهرم']
    },
    alternatives: {
      easier: { name: 'Knee Plank' },
      harder: { name: 'Long-Lever RKC Plank' }
    },
    image: '/images/exercises/plank/0.jpg',
    video: {
      provider: 'youtube',
      id: 'pSHjTRCQxIw',
      title: 'How To Plank Correctly (Avoid Back Pain)',
      channel: 'Bowflex',
      embedUrl: 'https://www.youtube-nocookie.com/embed/pSHjTRCQxIw'
    }
  },

  // --- SUNDAY / PULL 1 ---
  {
    id: 'pull-ups',
    name: {
      en: 'Pull-ups / Lat Pulldown',
      ar: 'عقلة (أو سحب عالي للظهر)'
    },
    muscles: {
      primary: ['back'],
      secondary: ['biceps', 'forearms']
    },
    equipment: 'bodyweight',
    category: 'back',
    defaultSets: 4,
    defaultRepRange: '6-10',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Grip pull-up bar slightly wider than shoulder width with palms facing away (overhand).',
        'Start from a dead hang with lats fully stretched and shoulders active.',
        'Depress your shoulder blades, pull your chest up towards the bar by driving elbows down and back.',
        'Clear the bar with your chin, hold for a split second, then lower smoothly to a full dead hang.'
      ],
      ar: [
        'امسك بار العقلة بمسافة أوسع من كتفك شوية وكف إيدك للأمام.',
        'ابدأ من التعليق الكامل مع إطالة الظهر وتثبيت لوحي الكتف.',
        'اسحب صدرك للأعلى بتوجيه الكوع للأسفل وللخلف باتجاه جيوبك.',
        'عدي دقنك فوق البار واثبت جزء من الثانية، بعدين انزل بالراحة لفرد الدراع كامل.'
      ]
    },
    cues: {
      en: ['Drive elbows into back pockets', 'Lead with your chest, not chin', 'Full stretch at bottom'],
      ar: ['وجه كوعك لجيوب بنطلونك الخلفية', 'صدرك هو اللي رايح للبار', 'انزل فرد كامل']
    },
    mistakes: {
      en: ['Kicking legs or swinging body (kipping)', 'Half reps without reaching full stretch or top clearance'],
      ar: ['المرجحة برجلك ونطر الجسم', 'نصف عدات بدون نزول كامل']
    },
    alternatives: {
      easier: { name: 'Wide-Grip Lat Pulldown' },
      harder: { name: 'Weighted Pull-ups (+5-10 kg)' }
    },
    image: '/images/exercises/pull-ups/0.jpg',
    video: {
      provider: 'youtube',
      id: 'eGo4IYlbE5g',
      title: 'How To Do Pull-ups Properly',
      channel: 'Calisthenicmovement',
      embedUrl: 'https://www.youtube-nocookie.com/embed/eGo4IYlbE5g'
    }
  },
  {
    id: 'barbell-row',
    name: {
      en: 'Bent-Over Barbell Row',
      ar: 'سحب بار منحني للظهر'
    },
    muscles: {
      primary: ['back'],
      secondary: ['biceps', 'forearms']
    },
    equipment: 'barbell',
    category: 'back',
    defaultSets: 4,
    defaultRepRange: '6-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Stand with feet hip-width apart, holding barbell with an overhand medium grip.',
        'Hinge at hips pushing butt back until torso is 45 degrees or nearly parallel to the floor.',
        'Keep spine neutral and core tightly braced.',
        'Row the bar up towards your belly button by driving elbows up and back.',
        'Squeeze your back at the top, then lower under control without rounding back.'
      ],
      ar: [
        'اقف ورجلك في عرض الحوض، وماسك البار بقبضة يد عادية أوسع من كتفك شوية.',
        'ارجع بمقعدتك لورا وميل بجذعك بزاوية حوالي 45 درجة أو موازي للأرض.',
        'حافظ على استقامة العمود الفقري وشد عضلات بطنك.',
        'اسحب البار باتجاه أسفل البطن / السرة بتوجيه كوعك لورا ولفوق.',
        'اعصر عضلات الظهر في القمة وانزل بتحكم بدون ما تحني ضهرك.'
      ]
    },
    cues: {
      en: ['Pull with elbows, not wrists', 'Keep torso steady (no jerking upward)', 'Bar grazes shins and thighs'],
      ar: ['اسحب بكوعك مش بمعصمك', 'ثبت جذعك وما ترجرجهوش لفوق مع السحب', 'البار قريب من رجلك']
    },
    mistakes: {
      en: ['Rounding the lower back', 'Standing too upright and turning it into a shrug', 'Using momentum to heave weight'],
      ar: ['تقويس أسفل الظهر بيعرضك للإصابة', 'الوقوف باستقامة زائدة يحول التمرين لترابيس', 'النطر بالوسط لرفع وزن مبالغ فيه']
    },
    alternatives: {
      easier: { name: 'Seated Cable Row' },
      harder: { name: 'Pendlay Row (from dead stop on floor)' }
    },
    image: '/images/exercises/barbell-row/0.jpg',
    video: {
      provider: 'youtube',
      id: 'FWJR5Ve8gkQ',
      title: 'How To Barbell Row For A Bigger Back',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/FWJR5Ve8gkQ'
    }
  },
  {
    id: 'seated-cable-row',
    name: {
      en: 'Seated Cable Row',
      ar: 'سحب كابل جالس أرضي'
    },
    muscles: {
      primary: ['back'],
      secondary: ['biceps']
    },
    equipment: 'cable',
    category: 'back',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Sit with feet firmly on footplates, knees slightly bent, holding V-bar attachment.',
        'Sit upright with chest proud and slight natural arch in lower back.',
        'Pull handle into lower abdomen while driving elbows back and squeezing shoulder blades together.',
        'Extend arms forward with control to feel a full lat stretch without excessive rounding.'
      ],
      ar: [
        'اقعد وثبت رجليك على المساند مع ثني الركبة خفيف، وامسك قبضة الـ V.',
        'افرد ضهرك وصدرك عالي مع استقامة العمود الفقري.',
        'اسحب المقبض باتجاه أسفل بطنك ووجه كوعك للخلف مع ضم لوحي الكتف.',
        'ارجع بالراحة وافرد دراعك للآخر عشان تحس بإطالة المجنص كاملة.'
      ]
    },
    cues: {
      en: ['Chest up, shoulders down', 'Full squeeze at contraction', 'Control the return stretch'],
      ar: ['صدرك فوق وكتافك لتحت', 'اعصر ضهرك ثانية كاملة', 'انزل وافرد بتحكم بدون انحناء زائد']
    },
    mistakes: {
      en: ['Swinging torso back and forth like a rowing boat', 'Shrugging shoulders into ears'],
      ar: ['المرجحة بالضهر لقدام ولورا', 'رفع الأكتاف لأعلى عند السحب']
    },
    alternatives: {
      easier: { name: 'T-Bar Row' },
      harder: { name: 'Single-Arm Cable Row' }
    },
    image: '/images/exercises/seated-cable-row/0.jpg',
    video: {
      provider: 'youtube',
      id: 'GZbfZ033f74',
      title: 'How To Seated Cable Row Properly',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/GZbfZ033f74'
    }
  },
  {
    id: 'face-pull',
    name: {
      en: 'Rope Face Pull',
      ar: 'فيس بول بالحبل للكتف الخلفي والترابيس'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: ['back']
    },
    equipment: 'cable',
    category: 'shoulders',
    defaultSets: 3,
    defaultRepRange: '15-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Set rope attachment at eye to chest height on a cable station.',
        'Grip rope ends with thumbs pointing back towards you.',
        'Step back to create tension and stand with balanced staggered feet.',
        'Pull rope towards your face, pulling hands apart and externally rotating shoulders so hands end beside ears.',
        'Hold the peak contraction for 1-2 seconds, then return slowly.'
      ],
      ar: [
        'ركب الحبل على الكابل في مستوى الصدر أو الرأس.',
        'امسك أطراف الحبل بحيث يكون إبهامك موجه للخلف باتجاهك.',
        'ارجع خطوة لورا عشان الكابل يشد واثبت رجليك.',
        'اسحب الحبل باتجاه وجهك مع فتح إيديك للخارج ولف الأكتاف لورا بحيث تكون إيدك جنب ودنك.',
        'اثبت ثانية أو اتنين في القمة وارجع بتحكم.'
      ]
    },
    cues: {
      en: ['Externally rotate shoulders at end', 'Drive thumbs backwards', 'Do not use excessive weight'],
      ar: ['لف كتفك للخارج في نهاية السحبة', 'وجه إبهامك لورا', 'الوزن خفيف والتركيز عالي']
    },
    mistakes: {
      en: ['Pulling downwards towards neck instead of face height', 'Using momentum and leaning backwards'],
      ar: ['السحب للرقبة أو الصدر بدل الوجه', 'المرجحة والرجوع بالضهر لورا']
    },
    alternatives: {
      easier: { name: 'Band Pull-Aparts' },
      harder: { name: 'Face Pull with 3-second isometric hold' }
    },
    image: '/images/exercises/face-pull/0.jpg',
    video: {
      provider: 'youtube',
      id: 'rep-qVOkqgk',
      title: 'How To Properly Face Pull For Better Posture',
      channel: 'Athlean-X',
      embedUrl: 'https://www.youtube-nocookie.com/embed/rep-qVOkqgk'
    }
  },
  {
    id: 'barbell-curl',
    name: {
      en: 'Barbell / EZ-Bar Curl',
      ar: 'تبادل / بايسبس بالبار الزجزاج'
    },
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms']
    },
    equipment: 'barbell',
    category: 'biceps',
    defaultSets: 3,
    defaultRepRange: '8-10',
    defaultRestSec: 75,
    isCompound: false,
    steps: {
      en: [
        'Stand tall holding EZ-bar with an underhand grip at shoulder width.',
        'Keep upper arms pinned comfortably to your sides.',
        'Curl the bar up towards upper chest by flexing elbows, without swinging hips.',
        'Squeeze biceps hard at top of movement, then lower over 3 seconds to full extension.'
      ],
      ar: [
        'اقف مستقيم وماسك البار الزجزاج بقبضة باصة لفوق في عرض كتفك.',
        'ثبت ذراعك العلوي بجانب جسمك.',
        'ارفع البار لأعلى بثني الكوع وعصر البايسبس بدون مرجحة بالوسط.',
        'اعصر الباي في القمة وانزل في 3 ثواني بهدوء لحد الفرد التام.'
      ]
    },
    cues: {
      en: ['Keep elbows pinned in place', 'Control negative (3 seconds)', 'Full stretch at bottom'],
      ar: ['ثبت كوعك في مكانه', 'انزل في 3 ثواني بالراحة', 'افرد ذراعك كاملاً تحت']
    },
    mistakes: {
      en: ['Swinging torso back to launch heavy bar', 'Letting elbows drift high forward taking tension off biceps'],
      ar: ['المرجحة بالضهر لتطليع الوزن', 'رفع الكوع لقدام عالي يريح البايسبس']
    },
    alternatives: {
      easier: { name: 'Dumbbell Biceps Curl' },
      harder: { name: 'Strict Wall EZ-Bar Curl' }
    },
    image: '/images/exercises/barbell-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'kwG2ipFRgfo',
      title: 'Bicep Curl Mistakes (EZ Bar Form)',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/kwG2ipFRgfo'
    }
  },
  {
    id: 'incline-dumbbell-curl',
    name: {
      en: 'Incline Dumbbell Curl',
      ar: 'بايسبس دمبل على بنش مائل'
    },
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms']
    },
    equipment: 'dumbbell',
    category: 'biceps',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Set bench to a 45-60 degree incline and sit back with dumbbells hanging straight down.',
        'Keep shoulders back and elbows behind your torso to maximize stretch on long head of biceps.',
        'Curl the weights upward while supinating wrists (turning palms up).',
        'Squeeze peak biceps contraction, then lower slowly to the deep hanging stretch.'
      ],
      ar: [
        'اضبط البنش على زاوية 45-60 درجة واقعد مستند بضهرك والدمبلز مدلدلة لتحت.',
        'كتفك لورا وكوعك ورا جسمك للحصول على أقصى إطالة للرأس الطويلة للباي.',
        'ارفع الدمبلز للأعلى مع لف كف الإيد للأعلى باتجاه السقف.',
        'اعصر الباي كويس فوق وانزل بالراحة لحد الإطالة الكاملة.'
      ]
    },
    cues: {
      en: ['Deep stretch at the bottom', 'Supinate as you curl', 'Keep upper arm still'],
      ar: ['إطالة ممتازة في الأسفل', 'لف كفك للسقف وأنت طالع', 'ثبت دراعك العلوي']
    },
    mistakes: {
      en: ['Pulling elbows forward to cheat weight up', 'Setting incline too flat straining shoulder joint'],
      ar: ['تحريك الكوع للأمام لتسهيل الوزن', 'تسطيح البنش زيادة عن اللزوم يضر الكتف']
    },
    alternatives: {
      easier: { name: 'Seated Dumbbell Curl' },
      harder: { name: 'Incline Curl with 2s pause at bottom stretch' }
    },
    image: '/images/exercises/incline-dumbbell-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'soxrZlIl35U',
      title: 'Incline Dumbbell Curl Form For Biceps Growth',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/soxrZlIl35U'
    }
  },
  {
    id: 'wrist-curl',
    name: {
      en: 'Seated Wrist Curl',
      ar: 'ريست / معصم جالس للساعد'
    },
    muscles: {
      primary: ['forearms'],
      secondary: []
    },
    equipment: 'barbell',
    category: 'forearms',
    defaultSets: 3,
    defaultRepRange: '12-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Sit on a bench resting forearms on your thighs or bench edge with palms facing up and wrists hanging over.',
        'Hold a light barbell or dumbbells securely in your fingers.',
        'Allow the bar to roll down into your fingers for a full forearm stretch.',
        'Curl the bar back up into your palms and flex your wrists upward as high as possible.'
      ],
      ar: [
        'اقعد على بنش وحط سواعدك على فخذك أو حافة البنش وكف إيدك باصص لفوق ومعصمك برة الحافة.',
        'امسك بار خفيف أو دمبلز بأطراف صوابعك.',
        'سيب البار ينزل لتحت لحد صوابعك عشان تاخد إطالة كاملة للساعد.',
        'ارفع البار واقفل معصمك لفوق لأقصى مدى ممكن واعصر الساعد.'
      ]
    },
    cues: {
      en: ['Controlled high reps', 'Allow finger roll for full range of motion', 'Keep forearms pinned'],
      ar: ['عدات كتيرة وبتحكم', 'خلي البار ينزل لحد صوابعك لإطالة كاملة', 'ثبت سواعدك على البنش']
    },
    mistakes: {
      en: ['Lifting forearms off bench', 'Using excessively heavy jerky weight'],
      ar: ['رفع الساعد من على البنش', 'استخدام وزن تقيل ينطر المعصم']
    },
    alternatives: {
      easier: { name: 'Dumbbell Single-Arm Wrist Curl' },
      harder: { name: 'Behind-the-Back Standing Wrist Curl' }
    },
    image: '/images/exercises/wrist-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: '298Xm8d6Ves',
      title: 'Forearm Wrist Curls Proper Form',
      channel: 'Sean Nalewanyj',
      embedUrl: 'https://www.youtube-nocookie.com/embed/298Xm8d6Ves'
    }
  },
  {
    id: 'reverse-ez-curl',
    name: {
      en: 'Reverse EZ-Bar Curl',
      ar: 'باي مقلوب بالبار الزجزاج للساعد والباي'
    },
    muscles: {
      primary: ['forearms'],
      secondary: ['biceps']
    },
    equipment: 'barbell',
    category: 'forearms',
    defaultSets: 3,
    defaultRepRange: '10-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Stand holding an EZ-bar with an overhand (pronated) grip at shoulder width.',
        'Keep elbows tucked tightly at your sides.',
        'Curl the bar upward using forearms (brachioradialis) and biceps until forearms are near vertical.',
        'Lower slowly under strict control to feel continuous tension.'
      ],
      ar: [
        'اقف وماسك البار الزجزاج بقبضة مقلوبة (كف إيدك باصص لتحت).',
        'ثبت كوعك بجانب جسمك.',
        'ارفع البار لأعلى بتشغيل عضلات الساعد الخارجية (البريكيورادياليس) والباي.',
        'انزل ببطء وتحكم لتحافظ على الشد المستمر في الساعد.'
      ]
    },
    cues: {
      en: ['Maintain rigid wrists (do not let wrists bend back)', 'Thumbs over bar if comfortable'],
      ar: ['خلي معصمك مستقيم وثابت وما تخليهوش يرجع لورا', 'تحكم في النزول']
    },
    mistakes: {
      en: ['Using too much weight causing wrist pain', 'Swinging torso'],
      ar: ['وزن تقيل جداً يضغط على المعصم', 'المرجحة']
    },
    alternatives: {
      easier: { name: 'Dumbbell Hammer Curl' },
      harder: { name: 'Cable Reverse Curl with bar attachment' }
    },
    image: '/images/exercises/reverse-ez-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'jA8O17sE9R8',
      title: 'How To Reverse Curl For Bigger Forearms',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/jA8O17sE9R8'
    }
  },

  // --- MONDAY / LEGS 1 ---
  {
    id: 'back-squat',
    name: {
      en: 'Barbell Back Squat',
      ar: 'سكوات بالبار الخلفي'
    },
    muscles: {
      primary: ['quads'],
      secondary: ['glutes', 'hamstrings']
    },
    equipment: 'barbell',
    category: 'quads',
    defaultSets: 4,
    defaultRepRange: '5-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Set bar at chest height, step under and rest it across upper traps (high bar) or rear delts (low bar).',
        'Unrack with feet shoulder-width apart, toes turned slightly out (15-30 degrees).',
        'Take a deep belly breath into your diaphragm, brace your core 360 degrees.',
        'Descend by breaking at hips and knees simultaneously until hip crease is below top of knees (parallel or below).',
        'Drive through whole foot to stand back up, pushing knees out over toes.'
      ],
      ar: [
        'اضبط البار في مستوى الصدر، ادخل تحته وثبته على الترابيس أو الكتف الخلفي.',
        'ارجع خطوتين للخلف وافتح رجلك في عرض كتفك وصوابعك مايلة لبرة خفيف.',
        'خد نفس عميق في بطنك واقفل الكور بإحكام.',
        'انزل بثني الركبة والحوض مع بعض لحد ما يكون فخذك موازي للأرض أو أعمق.',
        'ادفع بقوة بكعب ووسط رجلك واطلع لنقطة البداية مع توجيه الركبة باتجاه أصابع القدم.'
      ]
    },
    cues: {
      en: ['Brace core 360 degrees (Valsalva maneuver)', 'Knees track over toes', 'Drive floor away'],
      ar: ['اكتم النفس واقفل بطنك بقوة', 'الركبة في نفس اتجاه أصابع القدم', 'ادفع الأرض برجلك']
    },
    mistakes: {
      en: ['Knees caving inward (valgus collapse)', 'Rounding lower back in the hole (butt wink)', 'Heels lifting off ground'],
      ar: ['دخول الركب للداخل أثناء الصعود', 'تقويس أسفل الظهر في الأسفل', 'ارتفاع كعب القدم عن الأرض']
    },
    alternatives: {
      easier: { name: 'Goblet Squat / Leg Press' },
      harder: { name: 'Paused Barbell Squat (2s at bottom)' }
    },
    image: '/images/exercises/back-squat/0.jpg',
    video: {
      provider: 'youtube',
      id: 'bEv6CCg2BC8',
      title: 'How To Squat Correctly (Step By Step)',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/bEv6CCg2BC8'
    }
  },
  {
    id: 'leg-press',
    name: {
      en: '45-Degree Leg Press',
      ar: 'دفع رجل على الجهاز 45 درجة'
    },
    muscles: {
      primary: ['quads'],
      secondary: ['glutes']
    },
    equipment: 'machine',
    category: 'quads',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 120,
    isCompound: true,
    steps: {
      en: [
        'Sit firmly in the machine with lower back and hips pressed against padding.',
        'Place feet shoulder-width in middle of sled.',
        'Disengage safety locks and lower sled smoothly until knees form a 90-degree angle or slightly deeper without butt lifting.',
        'Press through whole foot to extend legs, stopping just short of hyperextending knees.'
      ],
      ar: [
        'اقعد في الجهاز مع تثبيت ظهرك ومقعدتك بالكامل في المسند.',
        'حط رجليك في منتصف المنصة بعرض كتفك.',
        'فك أمان الجهاز وانزل بالوزن بتحكم لحد ما ركبتك تعمل زاوية 90 درجة بدون ما وسطك يترفع من الكرسي.',
        'ادفع بكامل باطن القدم وافرد رجلك بدون قفل الركبة بعنف.'
      ]
    },
    cues: {
      en: ['Keep lower back glued to pad', 'Never lock knees out aggressively', 'Smooth deep descent'],
      ar: ['وسطك ثابت وملزوق في الكرسي', 'ما تقفلش ركبتك بقوة في النهاية', 'نزول عميق ومحكوم']
    },
    mistakes: {
      en: ['Pelvis lifting off seat rounding lower back', 'Violent knee lockout', 'Hands on knees pushing'],
      ar: ['رفع المؤخرة من الكرسي يعرض الفقرات القطنية للخطر', 'قفل الركبة للآخر بعنف', 'السند باليدين على الركبة']
    },
    alternatives: {
      easier: { name: 'Hack Squat Machine' },
      harder: { name: 'Single-Leg Press' }
    },
    image: '/images/exercises/leg-press/0.jpg',
    video: {
      provider: 'youtube',
      id: 'IZxyjW7MPJQ',
      title: 'How To Leg Press Properly',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/IZxyjW7MPJQ'
    }
  },
  {
    id: 'bulgarian-split-squat',
    name: {
      en: 'Bulgarian Split Squat',
      ar: 'سكوات بلغاري بالدمبل (رجل واحدة)'
    },
    muscles: {
      primary: ['quads'],
      secondary: ['glutes']
    },
    equipment: 'dumbbell',
    category: 'quads',
    defaultSets: 3,
    defaultRepRange: '8-10 per leg',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Stand about 2 feet in front of a flat bench, holding dumbbells at your sides.',
        'Place top of rear foot laces-down on the bench behind you.',
        'Lower hips down and slightly back until front thigh is parallel to ground.',
        'Keep front shin relatively vertical and chest tall.',
        'Drive through front foot heel/midfoot to return to top.'
      ],
      ar: [
        'اقف على بعد خطوتين قدام بنش مستوي، وماسك الدمبلز في إيديك.',
        'حط وش رجلك الخلفية على البنش وراك.',
        'انزل بحوضك لتحت وخلف خفيف لحد ما يكون الفخذ الأمامي موازي للأرض.',
        'حافظ على استقامة صدرك وثبات رجلك الأمامية.',
        'ادفع بكعب ووسط القدم الأمامية واطلع لفوق.'
      ]
    },
    cues: {
      en: ['80% weight on front leg, 20% on back leg', 'Drop back knee towards floor', 'Keep torso steady'],
      ar: ['80% من الوزن على الرجل الأمامية', 'انزل بركبتك الخلفية للأرض', 'ثبت جذعك وصدرك عالي']
    },
    mistakes: {
      en: ['Pushing off back foot too much', 'Front heel lifting off ground'],
      ar: ['الاعتماد والتحميل على الرجل الخلفية', 'رفع كعب الرجل الأمامية عن الأرض']
    },
    alternatives: {
      easier: { name: 'Bodyweight Split Squat (both feet on floor)' },
      harder: { name: 'Deficit Bulgarian Split Squat' }
    },
    image: '/images/exercises/bulgarian-split-squat/0.jpg',
    video: {
      provider: 'youtube',
      id: '2C-uNgKwPLE',
      title: 'How To Bulgarian Split Squat (Stop Hurting Your Knees)',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2C-uNgKwPLE'
    }
  },
  {
    id: 'leg-extension',
    name: {
      en: 'Leg Extension Machine',
      ar: 'تمديد ركبة على الجهاز (أماميات)'
    },
    muscles: {
      primary: ['quads'],
      secondary: []
    },
    equipment: 'machine',
    category: 'quads',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Adjust machine so pad sits on lower shins just above ankles and pivot point aligns with knee joint.',
        'Hold side handles tightly to anchor hips down into seat.',
        'Extend legs smoothly to full lockout, squeezing quads at the top for 1 full second.',
        'Lower with a 2-3 second controlled tempo back to starting position.'
      ],
      ar: [
        'اضبط الجهاز بحيث تكون وسادة الساق فوق الكاحل ومحور دوران الجهاز مع الركبة بالظبط.',
        'امسك المقابض الجانبية بإحكام لتثبيت مقعدتك في الكرسي.',
        'افرد رجليك بسلاسة لأعلى واعصر عضلات الفخذ الأمامية (الكوادز) ثانية كاملة فوق.',
        'انزل بتحكم في ثانيتين أو 3 ثواني.'
      ]
    },
    cues: {
      en: ['Hold peak quad squeeze for 1 second', 'Keep butt firmly on seat', 'Do not kick weight explosively'],
      ar: ['اعصر الكوادز ثانية كاملة في القمة', 'مقعدتك ثابتة في الكرسي', 'ما تشوطش الوزن بسرعة']
    },
    mistakes: {
      en: ['Kicking weight up using momentum', 'Allowing butt to rise off the seat'],
      ar: ['نطر الوزن للأعلى بقوة', 'ارتفاع المقعدة عن المقعد']
    },
    alternatives: {
      easier: { name: 'Bodyweight Sissy Squat' },
      harder: { name: 'Single-Leg Extension with 2-second hold' }
    },
    image: '/images/exercises/leg-extension/0.jpg',
    video: {
      provider: 'youtube',
      id: 'YyvSfV64228',
      title: 'How To Leg Extension For Huge Quads',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/YyvSfV64228'
    }
  },
  {
    id: 'lying-leg-curl',
    name: {
      en: 'Lying Leg Curl',
      ar: 'خلفيات نائم على الجهاز'
    },
    muscles: {
      primary: ['hamstrings'],
      secondary: ['calves']
    },
    equipment: 'machine',
    category: 'hamstrings',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 75,
    isCompound: false,
    steps: {
      en: [
        'Lie facedown on machine, aligning knee joints with machine pivot point.',
        'Hook lower calves under the padded lever just below calf muscles.',
        'Grip handles firmly and press hips down into pad to avoid arching back.',
        'Curl heels up towards glutes as far as possible, squeezing hamstrings at peak.',
        'Lower slowly under control, stopping just before weights touch stack.'
      ],
      ar: [
        'نام على بطنك على الجهاز واضبط محور دوران الجهاز مع ركبتك.',
        'حط وسادة الساق تحت عضلات السمانة وفوق الكاحل.',
        'امسك المقابض واضغط حوضك في المسند عشان ما تقوسش ضهرك.',
        'اسحب كعوب رجلك باتجاه مؤخرتك لأقصى مدى واعصر الخلفيات في القمة.',
        'انزل بالراحة وبتحكم قبل ما الأوزان تلمس بعض.'
      ]
    },
    cues: {
      en: ['Keep hips pressed flat into bench', 'Dorsiflex ankles (toes pulled towards shins)', 'Control eccentric'],
      ar: ['ثبت حوضك كويس في البنش', 'شد صوابع رجلك لأعلى', 'تحكم في نزول الوزن']
    },
    mistakes: {
      en: ['Hips lifting off bench when curling', 'Jerking the weight with lower back momentum'],
      ar: ['رفع الحوض من على البنش أثناء السحب', 'النطر بالقطنية لتحريك الوزن']
    },
    alternatives: {
      easier: { name: 'Seated Leg Curl' },
      harder: { name: 'Nordic Hamstring Curl' }
    },
    image: '/images/exercises/lying-leg-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: '1Tq3QdYUuHs',
      title: 'How To Lying Leg Curl Form',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/1Tq3QdYUuHs'
    }
  },
  {
    id: 'standing-calf-raise',
    name: {
      en: 'Standing Calf Raise',
      ar: 'سمانة واقف بالبار أو الجهاز'
    },
    muscles: {
      primary: ['calves'],
      secondary: []
    },
    equipment: 'machine',
    category: 'calves',
    defaultSets: 4,
    defaultRepRange: '10-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Place balls of feet on edge of step with heels hanging off; rest pads across shoulders.',
        'Keep legs straight with knees soft (not locked backwards).',
        'Lower heels as deep as comfortable to achieve a full Achilles and calf stretch (hold 1s).',
        'Press explosively through big toes onto balls of feet as high as possible.',
        'Hold the top peak contraction for 1 full second before descending.'
      ],
      ar: [
        'حط مشط رجلك على حافة الجهاز وسيب كعبك مدلدل، والوسادات على كتفك.',
        'خلي ركبتك شبه مفرودة بدون قفل خلفي عنيف.',
        'انزل بكعبك لأقصى إطالة مريحة للسمانة واثبت ثانية.',
        'ادفع بمشط رجلك واطلع لأعلى نقطة ممكنة.',
        'اثبت ثانية كاملة فوق في أقصى انقباض وبعدين انزل بهدوء.'
      ]
    },
    cues: {
      en: ['Pause at bottom stretch (kills elastic rebound)', 'Hold 1s at top contraction', 'Drive through big toe'],
      ar: ['اثبت ثانية تحت عشان تلغي ارتداد وتر أكيليس', 'اثبت ثانية فوق في القمة', 'ادفع من عند الصباع الكبير']
    },
    mistakes: {
      en: ['Bouncing fast at the bottom without muscle control', 'Bending knees and turning it into a squat'],
      ar: ['النط السريع والمرجحة', 'ثني الركب وتحويل التمرين لنصف سكوات']
    },
    alternatives: {
      easier: { name: 'Single-Leg Bodyweight Calf Raise' },
      harder: { name: 'Smith Machine Standing Calf Raise with 2s pause' }
    },
    image: '/images/exercises/standing-calf-raise/0.jpg',
    video: {
      provider: 'youtube',
      id: '-M4-G8p8fmc',
      title: 'How To Grow Calves (Proper Calf Raise Form)',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/-M4-G8p8fmc'
    }
  },

  // --- TUESDAY / PUSH 2 ---
  {
    id: 'overhead-press-barbell',
    name: {
      en: 'Overhead Press (Barbell)',
      ar: 'ضغط كتف بالبار واقف (OHP)'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: ['triceps', 'abs']
    },
    equipment: 'barbell',
    category: 'shoulders',
    defaultSets: 4,
    defaultRepRange: '6-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Set barbell at clavicle height. Grip bar just outside shoulders with forearms vertical.',
        'Unrack and take two steps back; squeeze glutes and brace abs tightly.',
        'Tilt head slightly back and press bar straight up, clearing chin.',
        'Once past forehead, bring head forward to lock out bar directly over midfoot.',
        'Lower bar with control back to upper chest.'
      ],
      ar: [
        'اضبط البار في مستوى الترقوة. امسك البار أوسع من كتفك شوية بحيث يكون الساعد عمودي.',
        'ارفع البار وارجع خطوتين؛ اعصر المقعدة وشد البطن بقوة.',
        'رجع راسك سنة لورا وادفع البار لأعلى خط مستقيم عدي دقنك.',
        'أول ما يعدي جبهتك، رجع راسك للوضع الطبيعي واقفل البار فوق نص رجلك.',
        'انزل بالبار بهدوء لحد أعلى الصدر.'
      ]
    },
    cues: {
      en: ['Glutes and abs rock solid', 'Straight bar path', 'Push your head through the window at top'],
      ar: ['شد بطنك وأردافك زي الصخر', 'مسار البار مستقيم عمودي', 'دخل راسك للأمام في القمة']
    },
    mistakes: {
      en: ['Excessive backwards leaning turning it into an incline press', 'Pressing bar out in front instead of straight up'],
      ar: ['الميل المبالغ فيه للخلف مما يضر القطنية', 'دفع البار للأمام بعيد عن الجسم']
    },
    alternatives: {
      easier: { name: 'Seated Dumbbell Shoulder Press' },
      harder: { name: 'Z-Press (seated flat on the floor)' }
    },
    image: '/images/exercises/overhead-press-barbell/0.jpg',
    video: {
      provider: 'youtube',
      id: '2yjwXTZQDDI',
      title: 'How To Overhead Press (Avoid Shoulder Pain)',
      channel: 'Alan Thrall',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2yjwXTZQDDI'
    }
  },
  {
    id: 'flat-dumbbell-press',
    name: {
      en: 'Flat Dumbbell Press',
      ar: 'تجميع دمبل مستوي للصدر'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders', 'triceps']
    },
    equipment: 'dumbbell',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Sit on a flat bench resting dumbbells on thighs.',
        'Lie back, using thighs to kick dumbbells up to chest position.',
        'Retract scapulae and plant feet firmly into floor.',
        'Press dumbbells upward in a slight arc until arms are extended over chest.',
        'Lower dumbbells with control until feeling a deep pectoral stretch at sides.'
      ],
      ar: [
        'اقعد على بنش مستوي وحط الدمبلز على فخذك.',
        'نام على ضهرك وارفع الدمبلز بركبك لمستوى صدرك.',
        'ضم لوحي كتفك للخلف وثبت رجليك كويس في الأرض.',
        'ادفع الدمبلز لفوق في مسار مقوس خفيف لحد فرد الدراع.',
        'انزل بالراحة لتحت لحد ما تحس بإطالة كويسة في الصدر.'
      ]
    },
    cues: {
      en: ['Elbows at 45-60 degree angle', 'Deep chest stretch at bottom', 'Keep shoulder blades squeezed'],
      ar: ['زاوية الكوع 45-60 درجة', 'إطالة كاملة للصدر في الأسفل', 'لوحي الكتف مضمومين']
    },
    mistakes: {
      en: ['Flaring elbows perpendicular to body', 'Bouncing elbows at bottom'],
      ar: ['فتح الكوع بزاوية 90 درجة يجهد الكتف', 'نطر الوزن من تحت']
    },
    alternatives: {
      easier: { name: 'Push-ups' },
      harder: { name: 'Paused Dumbbell Press' }
    },
    image: '/images/exercises/flat-dumbbell-press/0.jpg',
    video: {
      provider: 'youtube',
      id: 'VmB1G1K7v94',
      title: 'How To Dumbbell Bench Press Properly',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/VmB1G1K7v94'
    }
  },
  {
    id: 'incline-barbell-press',
    name: {
      en: 'Incline Barbell Bench Press',
      ar: 'بنش علوي بالبار'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders', 'triceps']
    },
    equipment: 'barbell',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '8-10',
    defaultRestSec: 120,
    isCompound: true,
    steps: {
      en: [
        'Set the incline bench to roughly 30 degrees and lie back with eyes under the racked bar.',
        'Retract your shoulder blades and plant your feet firmly on the floor.',
        'Unrack the bar and lower it with control to upper chest, just below collarbones.',
        'Press upward in a straight line until arms are extended.',
        'Lower smoothly with control without bouncing off the ribcage.'
      ],
      ar: [
        'اضبط البنش على 30 درجة، واستلقي والبار فوق عينك.',
        'شد لوحي الكتف لورا وثبّت رجلك على الأرض.',
        'فك البار وانزله ببطء لأعلى الصدر (تحت الترقوة شوية).',
        'ادفعه لفوق في خط مستقيم لحد ما تفرد دراعك.',
        'ارجع بتحكم من غير ما تخبّط البار في صدرك.'
      ]
    },
    cues: {
      en: [
        '30-degree incline maximizes upper clavicular head over front delts',
        'Tuck elbows at 45 degrees, avoid 90-degree flare',
        'Use safety pins or a spotter on heavy working sets'
      ],
      ar: [
        'زاوية 30 درجة أحسن من 45 لأنها بتشغل الصدر العلوي ومبترهقش الكتف.',
        'الكوع بزاوية 45 درجة من جسمك مش مفتوح خالص.',
        'اطلب مساعد أو استخدم سيفتي بار.'
      ]
    },
    mistakes: {
      en: [
        'Incline angle steeper than 45 degrees loading front delts',
        'Excessive lumbar arching reducing effective incline',
        'Bouncing bar off clavicle'
      ],
      ar: [
        'بنش مرفوع زيادة (أكتر من 45) يحول الحمل للكتف',
        'تقويس الضهر زيادة عن اللزوم',
        'نزول سريع ونطر البار من على الصدر'
      ]
    },
    alternatives: {
      easier: { name: 'Incline Smith Machine Press' },
      harder: { name: 'Incline Dumbbell Press' }
    },
    image: '/images/exercises/incline-barbell-press/0.jpg',
    video: {
      provider: 'youtube',
      title: 'Incline Barbell Bench Press Proper Form',
      searchQuery: 'بنش علوي بالبار شرح incline barbell bench press form'
    }
  },
  {
    id: 'decline-cable-press',
    name: {
      en: 'Decline Cable Bench Press',
      ar: 'بنش سفلي بالكابل'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders', 'triceps']
    },
    equipment: 'cable',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Set the cable pulleys to the highest position (above head height) on both sides and attach D-handles.',
        'Grasp both handles, stand firmly in the center, and take a step forward into a staggered stance to establish stable balance.',
        'Lean your torso slightly forward with your chest proud, core braced, and a soft fixed bend in your elbows.',
        'Press and sweep the handles downward and inward toward your lower chest and pelvis until hands meet, squeezing the lower pecs forcefully.',
        'Control the return back upward over 2-3 seconds, allowing a deep, controlled stretch across the lower chest before the next repetition.'
      ],
      ar: [
        'اضبط بكرات جهاز الكابل على أعلى مستوى (فوق مستوى راسك)، وركّب مقابض الـ D-handles.',
        'قف في منتصف الجهاز، وامسك المقبضين وخد خطوة للأمام في وضعية تباعد القدمين لتثبيت جسمك وتوفير الشد.',
        'ميّل جذعك للأمام بزاوية خفيفة، مع فرد الصدر وشد عضلات البطن وثني بسيط وثابت في الكوع.',
        'ادفع المقابض لأسفل وللداخل باتجاه أسفل البطن/الحوض حتى تتقارب إيديك وتعصر أسفل الصدر بقوة.',
        'ارجع ببطء وتحكم في 2 لـ 3 ثواني لمستوى البداية مع مقاومة الوزن وإحساس بتمدد كامل لعضلات الصدر السفلية.'
      ]
    },
    cues: {
      en: [
        'Drive hands downward and inward toward the lower sternum/hips',
        'Hold and squeeze the lower pecs for a full second at peak contraction',
        'Maintain a steady forward torso lean without swinging your body'
      ],
      ar: [
        'ادفع المقابض لأسفل وللداخل باتجاه عظام الحوض/أسفل الصدر.',
        'اثبت واعصر أسفل الصدر ثانية كاملة في أقصى نقطة انقباض.',
        'حافظ على ثبات زاوية ميل الجذع وتجنب المرجحة أو استخدام قوة الاندفاع.'
      ]
    },
    mistakes: {
      en: [
        'Swinging the body and using momentum to push the cables down',
        'Violently locking out elbows at the bottom position',
        'Shrugging shoulders up toward ears instead of keeping them depressed'
      ],
      ar: [
        'المرجحة واستخدام قوة اندفاع الجسم للدفع لأسفل بدل عضلات الصدر',
        'فرد وقفل مفصل الكوع بعنف في نهاية الحركة',
        'رفع الكتف ناحية الودن بدل تثبيت لوحي الكتف لأسفل'
      ]
    },
    alternatives: {
      easier: { name: 'كروس أوفر كابل خفيف (Light Cable Crossover)' },
      harder: { name: 'بنش سفلي بالدمبل (Decline Dumbbell Press)' }
    },
    image: '/images/exercises/decline-cable-press/0.jpg',
    video: {
      provider: 'youtube',
      title: 'Decline Cable Bench Press Proper Form',
      searchQuery: 'بنش سفلي بالكابل شرح decline cable chest press proper form'
    }
  },
  {
    id: 'cable-lateral-raise',
    name: {
      en: 'Cable Lateral Raise',
      ar: 'رفرفة جانبي بالكابل'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: []
    },
    equipment: 'cable',
    category: 'shoulders',
    defaultSets: 4,
    defaultRepRange: '15-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Set cable pulley at wrist or mid-shin height with a cuff or handle.',
        'Stand tall and hold cable with opposite hand, crossing in front of or behind body.',
        'Raise arm out to side leading with elbow until arm is parallel with floor.',
        'Lower smoothly under constant cable tension.'
      ],
      ar: [
        'اضبط بكرة الكابل عند مستوى الكاحل أو الركبة مع مقبض فردي.',
        'اقف مستقيم وامسك المقبض بالإيد العكسية وعدي الكابل من قدام جسمك أو وراك.',
        'ارفع دراعك للجنب بكوعك لفوق لحد مستوى الكتف.',
        'انزل بالراحة مع الحفاظ على شد الكابل المستمر.'
      ]
    },
    cues: {
      en: ['Constant tension throughout range', 'Lead with elbow', 'Slight lean away from machine'],
      ar: ['شد مستمر في كل زوايا الحركة', 'الكوع يقود الرفرفة', 'ميل خفيف بعيد عن الجهاز']
    },
    mistakes: {
      en: ['Using traps to jerk cable', 'Swinging torso sideways'],
      ar: ['استخدام الترابيس لنطر الكابل', 'الميل بالوسط للجنب']
    },
    alternatives: {
      easier: { name: 'Dumbbell Lateral Raise' },
      harder: { name: 'Behind-the-Back Cable Lateral Raise' }
    },
    image: '/images/exercises/cable-lateral-raise/0.jpg',
    video: {
      provider: 'youtube',
      id: 'PPrzBWZDOhA',
      title: 'How To Cable Lateral Raise For Wider Shoulders',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/PPrzBWZDOhA'
    }
  },
  {
    id: 'low-to-high-cable-crossover',
    name: {
      en: 'Low-to-High Cable Crossover',
      ar: 'تجميع كابل من أسفل لأعلى لأعلى الصدر'
    },
    muscles: {
      primary: ['chest'],
      secondary: ['shoulders']
    },
    equipment: 'cable',
    category: 'chest',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Set pulleys to the lowest position. Grab D-handles with palms facing forward and slightly up.',
        'Step forward slightly into a staggered stance with chest up.',
        'Bring handles upward and inward in an arc until hands meet at upper chest level.',
        'Squeeze upper chest fibers for 1 count, then lower back slowly to hip level.'
      ],
      ar: [
        'اضبط بكرات الكابل في أوطى نقطة في الأرض. امسك المقابض وكفك باصص لقدام ولفوق.',
        'خد خطوة لقدام وافرد صدرك.',
        'ارفع المقابض للأعلى وللداخل في مسار مقوس لحد ما يتقابلوا في مستوى أعلى الصدر.',
        'اعصر أعلى الصدر ثانية، وبعدين انزل بالراحة لمستوى الحوض.'
      ]
    },
    cues: {
      en: ['Scoop upward towards chin level', 'Squeeze clavicular head of pecs', 'Do not shrug shoulders'],
      ar: ['اغرف لفوق باتجاه مستوى الدقن', 'اعصر أعلى الصدر', 'ما ترفعش كتافك لودنك']
    },
    mistakes: {
      en: ['Turning into a front delt raise', 'Bending elbows and curling weight'],
      ar: ['تحويل التمرين لرفرفة كتف أمامي', 'ثني الكوع واستخدام البايسبس']
    },
    alternatives: {
      easier: { name: 'Incline Dumbbell Fly' },
      harder: { name: 'Low-to-High Crossover with 2-second peak squeeze' }
    },
    image: '/images/exercises/low-to-high-cable-crossover/0.jpg',
    video: {
      provider: 'youtube',
      id: '7hSgC3WwP68',
      title: 'Low To High Cable Fly Proper Form',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/7hSgC3WwP68'
    }
  },
  {
    id: 'skull-crushers',
    name: {
      en: 'Lying EZ-Bar Skull Crushers',
      ar: 'سكل كراشرز بالبار الزجزاج للتراي'
    },
    muscles: {
      primary: ['triceps'],
      secondary: []
    },
    equipment: 'barbell',
    category: 'triceps',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 75,
    isCompound: false,
    steps: {
      en: [
        'Lie on flat bench holding EZ-bar with hands inside shoulder width.',
        'Extend arms and angle upper arms slightly back (70 degrees rather than 90) to keep tension on triceps.',
        'Bend elbows to lower bar towards top of forehead or behind head.',
        'Extend elbows back up to starting position while keeping upper arms fixed.'
      ],
      ar: [
        'نام على بنش مستوي وماسك البار الزجزاج بقبضة ضيقة شوية.',
        'افرد دراعك وميل الدراع العلوي لورا سنة (زاوية 70 درجة) عشان يفضل الشد على التراي.',
        'اثني كوعك وانزل بالبار بهدوء باتجاه قمة رأسك أو ورا راسك.',
        'افرد كوعك لنقطة البداية مع ثبات الجزء العلوي من الدراع.'
      ]
    },
    cues: {
      en: ['Aim slightly behind head for elbow comfort', 'Keep elbows pointing forward (do not flare)', 'Lockout triceps'],
      ar: ['انزل ورا راسك شوية لحماية الكوع', 'كوعك متجه للأمام وما تفتحوش لبرة', 'افرد الترايسبس في القمة']
    },
    mistakes: {
      en: ['Flaring elbows wide', 'Allowing elbows to move forward and back turning into a press'],
      ar: ['فتح الكوع واسع لبرة', 'تحريك الكوع لقدام وورا وتحويله لضغط']
    },
    alternatives: {
      easier: { name: 'Dumbbell Skull Crushers' },
      harder: { name: 'Incline Bench Skull Crushers' }
    },
    image: '/images/exercises/skull-crushers/0.jpg',
    video: {
      provider: 'youtube',
      id: 'd_KZxkY_0aw',
      title: 'How To Skull Crushers Without Elbow Pain',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/d_KZxkY_0aw'
    }
  },
  {
    id: 'rope-pushdown',
    name: {
      en: 'Rope Triceps Pushdown',
      ar: 'ترايسبس بوش داون بالحبل'
    },
    muscles: {
      primary: ['triceps'],
      secondary: []
    },
    equipment: 'cable',
    category: 'triceps',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Attach rope to high pulley. Grip rope with neutral grip (palms facing).',
        'Tuck elbows at sides and lean slightly forward.',
        'Push down until arms lock out, then flare rope ends apart at bottom for peak contraction.',
        'Return slowly until forearms pass parallel.'
      ],
      ar: [
        'ركب الحبل في البكرة العالية وامسكه بقبضة متقابلة.',
        'ثبت كوعك بجانب جسمك وميل بجذعك للأمام سنة بسيطة.',
        'ادفع لتحت لحد فرد الدراع، وافتح أطراف الحبل لبرة في الأسفل لأقصى انقباض.',
        'ارجع بالراحة لحد ما يعدي الساعد خط التوازي.'
      ]
    },
    cues: {
      en: ['Spread rope apart at bottom', 'Keep upper arms motionless', 'Squeeze lateral head'],
      ar: ['افتح الحبل لبرة تحت', 'ثبت دراعك العلوي تماماً', 'اعصر الترايسبس الجانبية']
    },
    mistakes: {
      en: ['Rocking body back and forth', 'Letting elbows flare forward'],
      ar: ['المرجحة بالجسم', 'تحريك الكوع للأمام']
    },
    alternatives: {
      easier: { name: 'Straight Bar Pushdown' },
      harder: { name: 'Single-Arm Rope Pushdown' }
    },
    image: '/images/exercises/rope-pushdown/0.jpg',
    video: {
      provider: 'youtube',
      id: '6Fzep104f0s',
      title: 'Triceps Rope Pushdown Proper Form',
      channel: 'Sean Nalewanyj',
      embedUrl: 'https://www.youtube-nocookie.com/embed/6Fzep104f0s'
    }
  },
  {
    id: 'hanging-leg-raise',
    name: {
      en: 'Hanging Leg Raise',
      ar: 'رفع أرجل معلق على العقلة للبطن'
    },
    muscles: {
      primary: ['abs'],
      secondary: []
    },
    equipment: 'bodyweight',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '10-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Hang from a pull-up bar with an overhand grip and arms fully extended.',
        'Engage lats and tilt pelvis backwards slightly.',
        'Raise legs with slight knee bend until thighs are parallel to ground or higher, curling pelvis up.',
        'Lower slowly under control without swinging back and forth.'
      ],
      ar: [
        'اتعلق على بار العقلة بقبضة عادية ودراعاتك مفرودة.',
        'ثبت جسمك والمجنص ولف حوضك لورا خفيف.',
        'ارفع رجلك مع ثنية خفيفة في الركبة لحد ما تعدي مستوى الحوض، مع رفع الحوض لأعلى لعصر البطن.',
        'انزل بالراحة بدون ما ترجرج أو تمرجح جسمك.'
      ]
    },
    cues: {
      en: ['Posterior pelvic tilt cue', 'Curl pelvis upward to engage abs', 'Eliminate swing'],
      ar: ['لف الحوض للأعلى لعصر عضلات البطن مش بس الفخذ', 'امنع المرجحة تماماً', 'تحكم في النزول']
    },
    mistakes: {
      en: ['Swinging legs with momentum', 'Only lifting legs without curling pelvis (hip flexors only)'],
      ar: ['المرجحة بالنطر', 'رفع الرجل فقط من غير تدوير الحوض يشغل عضلات الفخذ بس']
    },
    alternatives: {
      easier: { name: 'Captain\'s Chair Knee Raise' },
      harder: { name: 'Toes to Bar (strict)' }
    },
    image: '/images/exercises/hanging-leg-raise/0.jpg',
    video: {
      provider: 'youtube',
      id: 'hdng3Nm1x_E',
      title: 'Hanging Leg Raises Form (Stop Swinging)',
      channel: 'Athlean-X',
      embedUrl: 'https://www.youtube-nocookie.com/embed/hdng3Nm1x_E'
    }
  },
  {
    id: 'ab-wheel-rollout',
    name: {
      en: 'Ab Wheel Rollout',
      ar: 'عجلة البطن (آب رول أوت)'
    },
    muscles: {
      primary: ['abs'],
      secondary: ['shoulders', 'back']
    },
    equipment: 'other',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Kneel on a soft mat holding ab wheel handles directly beneath shoulders.',
        'Round your upper back slightly and tuck pelvis under (hollow body posture).',
        'Roll the wheel forward slowly, extending body as far as possible while maintaining core brace.',
        'Pull back by flexing abs to return to starting position.'
      ],
      ar: [
        'انزل على ركبتك على فرشة وامسك مقابض عجلة البطن تحت كتفك مباشرة.',
        'قوس ضهرك العلوي خفيف ولف حوضك للداخل (وضعية الهولو بادي).',
        'دحرج العجلة للأمام بالراحة وافرد جسمك لأبعد نقطة تقدر تسيطر عليها.',
        'اسحب العجلة للخلف بعصر عضلات بطنك وارجع لنقطة البداية.'
      ]
    },
    cues: {
      en: ['Maintain hollow body posture', 'Do not let lower back arch or drop', 'Pull with abs'],
      ar: ['حافظ على وضعية الهولو بادي', 'ما تسيبش أسفل ضهرك يقوس ويسقط لتحت', 'اسحب ببطنك مش بإيدك']
    },
    mistakes: {
      en: ['Sagging lumbar spine causing back pain', 'Rolling back with hips instead of abs'],
      ar: ['سقوط أسفل الظهر لتحت يسبب ألم القطنية', 'الرجوع بالمقعدة لورا بدل عصر البطن']
    },
    alternatives: {
      easier: { name: 'Decline Bench Sit-up / Plank' },
      harder: { name: 'Standing Ab Wheel Rollout' }
    },
    image: '/images/exercises/ab-wheel-rollout/0.jpg',
    video: {
      provider: 'youtube',
      id: 'rqiTPdK1cWg',
      title: 'How To Ab Wheel Rollout (Build Unbreakable Abs)',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/rqiTPdK1cWg'
    }
  },

  // --- WEDNESDAY / PULL 2 ---
  {
    id: 't-bar-row',
    name: {
      en: 'T-Bar Row',
      ar: 'تي بار رو'
    },
    muscles: {
      primary: ['back'],
      secondary: ['shoulders', 'biceps']
    },
    equipment: 'machine',
    category: 'back',
    defaultSets: 4,
    defaultRepRange: '8-10',
    defaultRestSec: 120,
    isCompound: true,
    steps: {
      en: [
        'Straddle the platform with feet shoulder-width, hinge at hips with neutral spine.',
        'Grip handles firmly and set shoulders down and back.',
        'Pull weight toward lower chest with elbows tracking close to torso.',
        'Squeeze scapulae firmly together at peak contraction.',
        'Lower weights smoothly without rounding the lumbar spine.'
      ],
      ar: [
        'قف على الجهاز ورجلك بعرض الكتف، وانحني من الحوض وضهرك مستقيم.',
        'امسك المقبض ورجّع كتفك لورا قبل ما تسحب.',
        'اسحب الأوزان ناحية صدرك السفلي والكوع قريب من جسمك.',
        'اعصر لوحي الكتف ثانية.',
        'نزّل ببطء لحد ما تفرد دراعك من غير ما تدوّر ضهرك.'
      ]
    },
    cues: {
      en: [
        'Chest proud, spine neutral throughout the movement',
        'Pull with elbows rather than yanking with forearms',
        'Eliminate excessive hip drive or jerking'
      ],
      ar: [
        'صدرك لفوق وضهرك مستقيم طول الحركة.',
        'اسحب بكوعك مش بإيدك.',
        'من غير تأرجح بالجسم.'
      ]
    },
    mistakes: {
      en: [
        'Rounding upper or lower back during the pull',
        'Standing upright and using excessive body swing',
        'Bicep dominance instead of lat retraction'
      ],
      ar: [
        'تدوير الضهر وفقدان التقعر الطبيعي',
        'تأرجح الجسم واستخدام عزم الاندفاع',
        'سحب بالإيد بدل عضلات الضهر'
      ]
    },
    alternatives: {
      easier: { name: 'تجديف كابل جالس (Seated Cable Row)' },
      harder: { name: 'تجديف بار حر محني (Bent-Over Barbell Row)' }
    },
    image: '/images/exercises/t-bar-row/0.jpg',
    video: {
      provider: 'youtube',
      title: 'T-Bar Row Proper Form',
      searchQuery: 'تي بار رو شرح t-bar row proper form'
    }
  },
  {
    id: 'db-triceps-kickback',
    name: {
      en: 'Dumbbell Triceps Kickback',
      ar: 'ترايسبس دمبل كيك باك'
    },
    muscles: {
      primary: ['triceps'],
      secondary: ['shoulders']
    },
    equipment: 'dumbbell',
    category: 'triceps',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 75,
    isCompound: false,
    steps: {
      en: [
        'Place one hand and knee on a bench or hinge forward at hips with a flat back.',
        'Bend working elbow to 90 degrees with upper arm pinned parallel to torso.',
        'Extend forearm straight back until arm is fully straight.',
        'Squeeze triceps hard at peak contraction for one second.',
        'Return under control without moving the upper elbow.'
      ],
      ar: [
        'إيد وركبة على البنش، أو انحني من الحوض بضهر مستقيم والدمبل في إيدك التانية.',
        'الكوع مثني 90 درجة وملزوق في جنبك والدراع العلوي موازي للأرض.',
        'افرد دراعك لورا لحد ما يبقى مستقيم.',
        'اعصر الترايسبس ثانية في الآخر.',
        'ارجع ببطء من غير ما تحرك الكوع.'
      ]
    },
    cues: {
      en: [
        'Keep elbow strictly locked in place as the sole pivot point',
        'Focus on peak squeeze over heavy weight',
        'Perform unilaterally for symmetrical development'
      ],
      ar: [
        'استخدم وزن خفيف وتحكم كامل.',
        'الكوع ثابت ومش بيتحرك طول الحركة.',
        'اعمل كل ذراع على حدة.'
      ]
    },
    mistakes: {
      en: [
        'Swinging the torso to generate momentum',
        'Dropping elbow down during contraction',
        'Using excessive weight preventing full extension'
      ],
      ar: [
        'تأرجح الجسم ونطر الوزن',
        'تحريك الكوع لأعلى وأسفل',
        'استخدام وزن تقيل يمنع الفرد الكامل'
      ]
    },
    alternatives: {
      easier: { name: 'كيك باك بالكابل (Cable Triceps Kickback)' },
      harder: { name: 'ترايسبس فوق الراس بالدمبل (Overhead DB Triceps Extension)' }
    },
    image: '/images/exercises/db-triceps-kickback/0.jpg',
    video: {
      provider: 'youtube',
      title: 'Dumbbell Triceps Kickback Proper Form',
      searchQuery: 'ترايسبس دمبل كيك باك شرح dumbbell triceps kickback proper form'
    }
  },
  {
    id: 'close-grip-lat-pulldown',
    name: {
      en: 'Close-Grip Neutral Lat Pulldown',
      ar: 'سحب عالي قبضة ضيقة مقلوبة / متقابلة'
    },
    muscles: {
      primary: ['back'],
      secondary: ['biceps']
    },
    equipment: 'cable',
    category: 'back',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Attach a V-bar or neutral close-grip attachment to lat pulldown station.',
        'Secure thighs under pads and lean back slightly (10-15 degrees).',
        'Pull attachment down to upper chest by driving elbows down to your sides.',
        'Squeeze lats hard at bottom, then release slowly to full overhead stretch.'
      ],
      ar: [
        'ركب مقبض V أو قبضة متقابلة ضيقة في جهاز السحب العالي.',
        'ثبت فخذك تحت المساند وميل بجذعك للخلف زاوية خفيفة (10-15 درجة).',
        'اسحب المقبض باتجاه أعلى صدرك بتوجيه كوعك لأسفل وجوانب جسمك.',
        'اعصر المجنص تحت واطلع ببطء لحد الإطالة الكاملة فوق.'
      ]
    },
    cues: {
      en: ['Drive elbows down to hips', 'Full stretch at top', 'Slight lean only'],
      ar: ['وجه كوعك لجنبك وحوضك', 'إطالة كاملة فوق', 'ميل خفيف فقط مش مرجحة']
    },
    mistakes: {
      en: ['Leaning back too far turning it into a row', 'Yanking bar down with momentum'],
      ar: ['الميل المبالغ فيه للخلف مما يحول السحب العالي لسحب أرضي', 'نطر البار بالوزن']
    },
    alternatives: {
      easier: { name: 'Wide Grip Lat Pulldown' },
      harder: { name: 'Close Grip Chin-ups' }
    },
    image: '/images/exercises/close-grip-lat-pulldown/0.jpg',
    video: {
      provider: 'youtube',
      id: 'IknBb5kdoxE',
      title: 'Close Grip Lat Pulldown Technique',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/IknBb5kdoxE'
    }
  },
  {
    id: 'one-arm-dumbbell-row',
    name: {
      en: 'One-Arm Dumbbell Row',
      ar: 'منشار دمبل فردي للظهر'
    },
    muscles: {
      primary: ['back'],
      secondary: ['biceps', 'forearms']
    },
    equipment: 'dumbbell',
    category: 'back',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 90,
    isCompound: true,
    steps: {
      en: [
        'Place one knee and same-side hand on a flat bench for support.',
        'Keep other foot on floor, spine neutral and flat parallel to ground.',
        'Hold dumbbell in free hand and let it hang down with arm fully extended.',
        'Row dumbbell towards your hip pocket, leading with elbow.',
        'Squeeze lat at top and lower smoothly to full hanging stretch.'
      ],
      ar: [
        'حط ركبة وإيد على البنش للاستناد والثبات.',
        'ثبت الرجل التانية في الأرض وخلي ضهرك مفرود وموازي للأرض.',
        'امسك الدمبل بالإيد الحرة وسيبه مدلدل لتحت لإطالة كاملة.',
        'اسحب الدمبل باتجاه جيب بنطلونك الخلفي بكوعك.',
        'اعصر المجنص في القمة وانزل بتحكم للأسفل.'
      ]
    },
    cues: {
      en: ['Pull towards the hip, not up to armpit', 'Keep torso parallel to bench', 'Full stretch at bottom'],
      ar: ['اسحب باتجاه الحوض مش لتحت الإبط', 'جذعك موازي للأرض وما تلفش بجسمك', 'إطالة كاملة تحت']
    },
    mistakes: {
      en: ['Twisting torso violently to heave weight up', 'Pulling straight up into chest/shoulder'],
      ar: ['لف الجذع والكتف لنطر الوزن', 'السحب للصدر بدل الحوض يقلل تشغيل المجنص']
    },
    alternatives: {
      easier: { name: 'Cable Single-Arm Row' },
      harder: { name: 'Kroc Row (high-rep heavy dumbbell row)' }
    },
    image: '/images/exercises/one-arm-dumbbell-row/0.jpg',
    video: {
      provider: 'youtube',
      id: 'pYcpY20QaE8',
      title: 'How To Dumbbell Row (Stop Twisting Your Torso)',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/pYcpY20QaE8'
    }
  },
  {
    id: 'straight-arm-pulldown',
    name: {
      en: 'Straight-Arm Cable Pulldown',
      ar: 'سحب كابل بذراع مفرود للمجنص'
    },
    muscles: {
      primary: ['back'],
      secondary: ['triceps']
    },
    equipment: 'cable',
    category: 'back',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Attach a wide bar or rope to a high pulley. Stand back with a slight forward hip hinge.',
        'Grip bar with overhand grip, maintaining a slight, fixed bend in elbows.',
        'Pull bar down in an arc towards thighs by contracting lats.',
        'Squeeze lats tightly at bottom, then control bar back up to eye level.'
      ],
      ar: [
        'ركب بار عريض أو حبل في البكرة العالية. اقف وارجع خطوة لورا مع ميل خفيف بالحوض.',
        'امسك البار وحافظ على ثنية بسيطة جداً وثابتة في كوعك.',
        'اسحب البار لأسفل في مسار مقوس باتجاه فخذك بعصر عضلات المجنص.',
        'اعصر المجنص بقوة تحت وارجع بالراحة لمستوى عينيك لإطالة كاملة.'
      ]
    },
    cues: {
      en: ['Keep arms almost straight (fixed angle)', 'Drive bar towards hips', 'Feel deep lat stretch at top'],
      ar: ['حافظ على ثبات زاوية الكوع', 'اسحب البار باتجاه فخذك', 'حس بإطالة المجنص فوق']
    },
    mistakes: {
      en: ['Bending and extending elbows turning it into a tricep pushdown', 'Leaning torso up and down'],
      ar: ['ثني وفرد الكوع يحوله لترايسبس بوش داون', 'المرجحة بالجذع لأعلى ولأسفل']
    },
    alternatives: {
      easier: { name: 'Dumbbell Pullover' },
      harder: { name: 'Straight-Arm Rope Pulldown with peak flare' }
    },
    image: '/images/exercises/straight-arm-pulldown/0.jpg',
    video: {
      provider: 'youtube',
      id: 'Aj_n0sXn8hY',
      title: 'How To Straight Arm Pulldown For Lats',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Aj_n0sXn8hY'
    }
  },
  {
    id: 'rear-delt-fly',
    name: {
      en: 'Rear Delt Fly (Cable / Reverse Pec Deck)',
      ar: 'رفرفة كتف خلفي على الجهاز أو الكابل'
    },
    muscles: {
      primary: ['shoulders'],
      secondary: ['back']
    },
    equipment: 'machine',
    category: 'shoulders',
    defaultSets: 3,
    defaultRepRange: '15-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Sit facing pec-deck machine with chest pressed to pad, handles set at shoulder height.',
        'Grip handles with neutral or pronated grip and slight elbow bend.',
        'Pull arms back out to sides in horizontal plane using rear shoulder muscles.',
        'Squeeze rear delts at contraction and return slowly without letting weights slam.'
      ],
      ar: [
        'اقعد في مواجهة جهاز البيك ديك وصدرك مستند على الباد، والمقابض في مستوى كتفك.',
        'امسك المقابض مع ثنية خفيفة في الكوع.',
        'افتح دراعاتك للجنب ولورا في مسار أفقي بتشغيل عضلات الكتف الخلفي.',
        'اعصر الكتف الخلفي وارجع بالراحة وبتحكم.'
      ]
    },
    cues: {
      en: ['Lead with elbows outwards', 'Keep shoulders depressed', 'Do not pinch shoulder blades excessively (isolate rear delts)'],
      ar: ['افتح بكوعك للجنب', 'كتافك لتحت مش عند ودنك', 'ركز على الكتف الخلفي مش الترابيس']
    },
    mistakes: {
      en: ['Shrugging traps to move heavy weight', 'Using momentum and bouncing off chest pad'],
      ar: ['استخدام الترابيس لتحريك وزن تقيل', 'النطر بالصدر من على المسند']
    },
    alternatives: {
      easier: { name: 'Bent-Over Dumbbell Rear Delt Raise' },
      harder: { name: 'Cross-Body Cable Rear Delt Fly' }
    },
    image: '/images/exercises/rear-delt-fly/0.jpg',
    video: {
      provider: 'youtube',
      id: '0GSu6Z-Oj7U',
      title: 'How To Reverse Pec Deck For Rear Delts',
      channel: 'Sean Nalewanyj',
      embedUrl: 'https://www.youtube-nocookie.com/embed/0GSu6Z-Oj7U'
    }
  },
  {
    id: 'hammer-curl',
    name: {
      en: 'Dumbbell Hammer Curl',
      ar: 'شاكوش بالدمبل للباي والساعد'
    },
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms']
    },
    equipment: 'dumbbell',
    category: 'biceps',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Stand tall holding dumbbells at sides with a neutral grip (palms facing each other).',
        'Pin elbows tightly to your sides.',
        'Curl dumbbells upward towards shoulders while maintaining the neutral hammer grip.',
        'Squeeze brachialis and forearms at the top, then lower slowly with control.'
      ],
      ar: [
        'اقف مستقيم وماسك الدمبلز على جنبك بقبضة شاكوش (كف إيدك باصص لرجلك/لبعض).',
        'ثبت كوعك بجانب جسمك.',
        'ارفع الدمبلز لأعلى باتجاه الكتف مع الحفاظ على قبضة الشاكوش.',
        'اعصر العضلة العضدية والساعد فوق وانزل بهدوء وتحكم.'
      ]
    },
    cues: {
      en: ['Keep palms facing each other throughout', 'Lock elbows in place', 'Controlled descent'],
      ar: ['كفوفك باصة لبعض طول العداد', 'ثبت كوعك في مكانه', 'نزول محكوم وبطيء']
    },
    mistakes: {
      en: ['Swinging dumbbells using torso momentum', 'Letting elbows flare outward'],
      ar: ['المرجحة بالوسط', 'فتح الكوع لبرة']
    },
    alternatives: {
      easier: { name: 'Rope Cable Hammer Curl' },
      harder: { name: 'Incline Dumbbell Hammer Curl' }
    },
    image: '/images/exercises/hammer-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'zC3nLlEvin4',
      title: 'How To Hammer Curl Correctly',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/zC3nLlEvin4'
    }
  },
  {
    id: 'preacher-curl',
    name: {
      en: 'Preacher Curl (EZ-Bar or Machine)',
      ar: 'باي ارتكاز على جهاز أو بنش سكوت (بريتشر)'
    },
    muscles: {
      primary: ['biceps'],
      secondary: ['forearms']
    },
    equipment: 'machine',
    category: 'biceps',
    defaultSets: 3,
    defaultRepRange: '10-12',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Sit at preacher bench with armpits snug against top of pad.',
        'Rest triceps flat against pad and grasp EZ-bar with underhand grip.',
        'Curl bar upward towards shoulders, keeping upper arms glued to pad.',
        'Squeeze biceps peak, then lower slowly until arms are almost fully extended (do not hyperextend).'
      ],
      ar: [
        'اقعد على بنش البريتشر بحيث يكون إبطك مريح على أعلى المسند.',
        'ثبت الترايسبس بالكامل على المسند وامسك البار الزجزاج بقبضة باصة لفوق.',
        'ارفع البار لأعلى بعصر البايسبس مع ثبات دراعك تماماً على المسند.',
        'اعصر في القمة وانزل بالراحة لحد قبل الفرد التام بدرجة بسيطة لحماية أوتار الكوع.'
      ]
    },
    cues: {
      en: ['Keep triceps glued to pad', 'Do not bounce out of bottom stretch', 'Stop just before full hyperextension'],
      ar: ['دراعك ملزوق في الباد طول الوقت', 'ما تنطرش الوزن من تحت', 'انزل بتحكم وافرد بأمان']
    },
    mistakes: {
      en: ['Lifting elbows off pad', 'Hyperextending and slamming elbows at bottom risking tear'],
      ar: ['رفع الكوع من على المسند لتسهيل الوزن', 'فرد الكوع بعنف تحت يعرض الأوتار للإصابة']
    },
    alternatives: {
      easier: { name: 'Dumbbell Preacher Curl' },
      harder: { name: 'Spider Curl (chest on incline bench)' }
    },
    image: '/images/exercises/preacher-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'fIWP-FRFNU0',
      title: 'How To Preacher Curl For Bigger Biceps',
      channel: 'Jeremy Ethier',
      embedUrl: 'https://www.youtube-nocookie.com/embed/fIWP-FRFNU0'
    }
  },
  {
    id: 'reverse-wrist-curl',
    name: {
      en: 'Reverse Wrist Curl',
      ar: 'ريست معكوس للساعد بالبار'
    },
    muscles: {
      primary: ['forearms'],
      secondary: []
    },
    equipment: 'barbell',
    category: 'forearms',
    defaultSets: 3,
    defaultRepRange: '15-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Sit with forearms resting across thighs or bench edge with palms facing down (overhand).',
        'Hold a light barbell with wrists hanging slightly over knees.',
        'Lower bar by bending wrists down for a stretch.',
        'Curl wrists upward as high as possible, contracting forearm extensors.',
        'Lower smoothly with strict tempo.'
      ],
      ar: [
        'اقعد وسواعدك مستندة على فخذك أو البنش وكف إيدك باصص لتحت.',
        'امسك بار خفيف ومعصمك معدي حافة الركبة.',
        'انزل بالبار بثني المعصم لتحت لإطالة عضلات الساعد.',
        'ارفع معصمك لفوق لأعلى نقطة ممكنة واعصر الساعد العلوي.',
        'انزل بالراحة وبتحكم.'
      ]
    },
    cues: {
      en: ['Use light weight and high reps', 'Isolate wrist movement', 'Keep forearms stationary'],
      ar: ['وزن خفيف وعدات كتيرة', 'الحركة من المعصم فقط', 'ثبت سواعدك كويس']
    },
    mistakes: {
      en: ['Using too heavy weights hurting wrist joints', 'Lifting forearms off thighs'],
      ar: ['استخدام وزن تقيل يؤذي مفصل الرسغ', 'رفع الساعد عن الفخذ']
    },
    alternatives: {
      easier: { name: 'Dumbbell Reverse Wrist Curl' },
      harder: { name: 'Standing Reverse Wrist Curl behind back' }
    },
    image: '/images/exercises/reverse-wrist-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: '91W39VpS99o',
      title: 'How To Reverse Wrist Curls For Forearms',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/91W39VpS99o'
    }
  },
  {
    id: 'farmers-walk',
    name: {
      en: 'Farmer\'s Walk / Dead Hang',
      ar: 'مشية المزارع بالدمبلز (أو التعليق على العقلة)'
    },
    muscles: {
      primary: ['forearms'],
      secondary: ['abs', 'shoulders']
    },
    equipment: 'dumbbell',
    category: 'forearms',
    defaultSets: 3,
    defaultRepRange: '30-40 m / failure',
    defaultRestSec: 75,
    isCompound: true,
    steps: {
      en: [
        'Stand between two heavy dumbbells or kettlebells.',
        'Deadlift weights up with a straight back, standing tall with shoulders retracted.',
        'Walk in a straight line taking short, controlled, rhythmic steps.',
        'Keep posture completely upright, core braced, and grip squeezed tight without swaying.'
      ],
      ar: [
        'اقف بين دمبلين تقال أو كيتل بيلز.',
        'ارفع الأوزان بظهر مستقيم واصلب طولك مع شد كتافك لورا.',
        'امشي في خط مستقيم بخطوات قصيرة ومنتظمة ومحكومة.',
        'حافظ على استقامة جسمك وشد بطنك بقوة بدون تمايل أو اهتزاز.'
      ]
    },
    cues: {
      en: ['Crush grip on the handles', 'Stand proud, shoulders down and back', 'Short, quick, steady steps'],
      ar: ['اعصر المقبض في قبضة إيدك', 'صدرك عالي وكتافك مشدودة لورا', 'خطوات قصيرة وثابتة']
    },
    mistakes: {
      en: ['Slouching or slouching shoulders forward', 'Swaying violently side to side'],
      ar: ['تقويس الكتف للأمام', 'التمايل الشديد يمين وشمال']
    },
    alternatives: {
      easier: { name: 'Dead Hang from pull-up bar (30-45 s)' },
      harder: { name: 'Heavy Trap Bar Farmer\'s Carry' }
    },
    image: '/images/exercises/farmers-walk/0.jpg',
    video: {
      provider: 'youtube',
      id: 'Fkzz_5W44i8',
      title: 'Farmer\'s Walk Exercise Tutorial',
      channel: 'Alan Thrall',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Fkzz_5W44i8'
    }
  },

  // --- THURSDAY / LEGS 2 ---
  {
    id: 'romanian-deadlift',
    name: {
      en: 'Romanian Deadlift (Barbell / DB)',
      ar: 'ديدليفت روماني (RDL) للخلفيات والمقعدة'
    },
    muscles: {
      primary: ['hamstrings'],
      secondary: ['glutes', 'back']
    },
    equipment: 'barbell',
    category: 'hamstrings',
    defaultSets: 4,
    defaultRepRange: '6-10',
    defaultRestSec: 150,
    isCompound: true,
    steps: {
      en: [
        'Stand holding barbell at hip level with feet hip-width apart and soft knees.',
        'Push hips backward as if trying to touch the wall behind you with glutes.',
        'Keep barbell dragging directly against shins and thighs as torso hinges forward.',
        'Stop when you feel a deep hamstring stretch (usually mid-shin) while keeping spine straight.',
        'Drive hips forward and squeeze glutes to return to standing.'
      ],
      ar: [
        'اقف ماسك البار عند مستوى الحوض ورجلك في عرض الحوض مع ثنية ركبة طفيفة وثابتة.',
        'ارجع بمقعدتك لورا كأنك بتلمس الحيطة اللي وراك بالمؤخرة.',
        'خلي البار قريب جداً وبيمس قصبة رجلك وفخذك طول ما جذعك بيميل لقدام.',
        'اقف أول ما تحس بإطالة شديدة في الخلفيات (غالباً عند منتصف القصبة) مع استقامة ضهرك التامة.',
        'ادفع حوضك للأمام واعصر المقعدة لترجع مستقيم.'
      ]
    },
    cues: {
      en: ['Hinge at hips (butt to wall)', 'Bar stays in contact with legs', 'Neutral spine throughout'],
      ar: ['ارجع بوسطك لورا (مفصل الحوض)', 'البار لازق في رجلك', 'ضهرك مسطرة مستقيمة']
    },
    mistakes: {
      en: ['Rounding lower back', 'Turning into a squat by bending knees too much', 'Letting bar drift away from shins'],
      ar: ['تقويس أسفل الظهر خطر جداً', 'ثني الركبة زيادة وتحويله لسكوات', 'ابتعاد البار عن الساق']
    },
    alternatives: {
      easier: { name: 'Dumbbell Romanian Deadlift' },
      harder: { name: 'Single-Leg Romanian Deadlift' }
    },
    image: '/images/exercises/romanian-deadlift/0.jpg',
    video: {
      provider: 'youtube',
      id: 'jEy_czb3RKA',
      title: 'How To Romanian Deadlift (RDL) Properly',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/jEy_czb3RKA'
    }
  },
  {
    id: 'hack-squat',
    name: {
      en: 'Hack Squat (or High-Foot Leg Press)',
      ar: 'هاك سكوات (أو دفع رجل عالي بالقدمين)'
    },
    muscles: {
      primary: ['quads'],
      secondary: ['glutes']
    },
    equipment: 'machine',
    category: 'quads',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 120,
    isCompound: true,
    steps: {
      en: [
        'Step onto hack squat machine platform with shoulder pads snug against shoulders.',
        'Place feet shoulder-width in middle of platform.',
        'Release safety handles and descend smoothly until knees reach 90 degrees or below.',
        'Drive up forcefully through entire foot without locking knees out violently.'
      ],
      ar: [
        'اقف على منصة جهاز الهاك سكوات واضبط وسادات الكتف على كتفك.',
        'حط رجليك بعرض كتفك في منتصف المنصة.',
        'فك أمان الجهاز وانزل بنعومة وتحكم لحد ما ركبتك تنثني لـ 90 درجة أو أعمق.',
        'ادفع بقوة بكامل باطن القدم لفوق بدون قفل الركبة بعنف.'
      ]
    },
    cues: {
      en: ['Full back and head contact on pad', 'Drive through midfoot and heel', 'Deep knee flexion'],
      ar: ['ضهرك وراسك مستندين على المسند', 'ادفع بكعب وباطن القدم', 'نزول عميق ومحكوم']
    },
    mistakes: {
      en: ['Heels peeling off the platform', 'Partial shallow reps'],
      ar: ['ارتفاع الكعب عن المنصة', 'نصف عدات وسطحية']
    },
    alternatives: {
      easier: { name: 'High-Foot-Placement Leg Press' },
      harder: { name: 'Barbell Hack Squat' }
    },
    image: '/images/exercises/hack-squat/0.jpg',
    video: {
      provider: 'youtube',
      id: '0tn5K9NlCfo',
      title: 'How To Hack Squat Form Guide',
      channel: 'Scott Herman Fitness',
      embedUrl: 'https://www.youtube-nocookie.com/embed/0tn5K9NlCfo'
    }
  },
  {
    id: 'seated-leg-curl',
    name: {
      en: 'Seated Leg Curl',
      ar: 'خلفيات جالس على الجهاز'
    },
    muscles: {
      primary: ['hamstrings'],
      secondary: []
    },
    equipment: 'machine',
    category: 'hamstrings',
    defaultSets: 3,
    defaultRepRange: '10-15',
    defaultRestSec: 90,
    isCompound: false,
    steps: {
      en: [
        'Adjust back rest so knee aligns with pivot; lock thigh pad firmly down over thighs.',
        'Position lower pad behind ankles just below calf muscles.',
        'Curl legs downward and backward under the seat, squeezing hamstrings hard.',
        'Control the return stretch over 2-3 seconds until legs are nearly straight.'
      ],
      ar: [
        'اضبط مسند الظهر بحيث تكون ركبتك مع محور دوران الجهاز، واقفل وسادة الفخذ بإحكام.',
        'حط وسادة الساق ورا الكاحل تحت السمانة مباشرة.',
        'اسحب رجليك لتحت ولورا تحت الكرسي واعصر عضلات الفخذ الخلفية بقوة.',
        'ارجع بالراحة في ثانيتين أو 3 لحد ما تفرد رجلك تقريباً للحصول على إطالة كاملة.'
      ]
    },
    cues: {
      en: ['Thigh pad locked tight (prevents hip lifting)', 'Point toes up', 'Full contraction under seat'],
      ar: ['اقفل وسادة الفخذ كويس عشان حوضك ما يترفعش', 'شد صوابع رجلك لفوق', 'اعصر للآخر تحت الكرسي']
    },
    mistakes: {
      en: ['Letting weight slam at top', 'Loose thigh pad allowing hips to buck up'],
      ar: ['ترك الأوزان تخبط في الأعلى', 'عدم إحكام وسادة الفخذ مما يرفع الحوض']
    },
    alternatives: {
      easier: { name: 'Lying Leg Curl' },
      harder: { name: 'Single-Leg Seated Curl with 2s hold' }
    },
    image: '/images/exercises/seated-leg-curl/0.jpg',
    video: {
      provider: 'youtube',
      id: 'Orxowest56U',
      title: 'Seated Leg Curl Proper Technique',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/Orxowest56U'
    }
  },
  {
    id: 'hip-thrust',
    name: {
      en: 'Barbell Hip Thrust',
      ar: 'هيب ثرست بالبار للمقعدة'
    },
    muscles: {
      primary: ['glutes'],
      secondary: ['hamstrings']
    },
    equipment: 'barbell',
    category: 'glutes',
    defaultSets: 3,
    defaultRepRange: '8-12',
    defaultRestSec: 100,
    isCompound: true,
    steps: {
      en: [
        'Sit on floor with upper back against a sturdy bench, barbell padded over your hips.',
        'Plant feet flat on floor shoulder-width apart, shins vertical at top of movement.',
        'Drive through heels to extend hips upward until thighs and torso form a straight horizontal line.',
        'Squeeze glutes hard at the top with a posterior pelvic tilt and chin tucked.',
        'Lower hips under control back to floor.'
      ],
      ar: [
        'اقعد على الأرض وضهرك العلوي مستند على حافة بنش ثابت، وحط البار فوق حوضك مع اسفنجة حماية.',
        'ثبت رجليك في الأرض بعرض كتفك بحيث تكون قصبة الساق عمودية لما تطلع فوق.',
        'ادفع بكعب رجلك وارفع حوضك لفوق لحد ما فخذك وجذعك يعملوا خط أفقي مستقيم.',
        'اعصر المؤخرة بأقصى قوة في القمة مع تثبيت دقنك في صدرك.',
        'انزل بحوضك بتحكم للأرض.'
      ]
    },
    cues: {
      en: ['Drive through heels', 'Tuck chin into chest, gaze forward', 'Posterior pelvic tilt at top lockout'],
      ar: ['ادفع بكعب رجلك', 'خلي دقنك باصة لقدام مش للسقف', 'اعصر الأرداف في القمة ولف الحوض للداخل']
    },
    mistakes: {
      en: ['Arching lower back instead of squeezing glutes', 'Feet placed too far forward or back'],
      ar: ['تقويس أسفل الظهر بدل عصر المقعدة', 'وضع القدم بعيد زيادة أو قريب زيادة']
    },
    alternatives: {
      easier: { name: 'Glute Bridge on floor' },
      harder: { name: 'Single-Leg Hip Thrust' }
    },
    image: '/images/exercises/hip-thrust/0.jpg',
    video: {
      provider: 'youtube',
      id: 'SEdqd1n0cvg',
      title: 'How To Hip Thrust Correctly (Bret Contreras Guide)',
      channel: 'Bret Contreras',
      embedUrl: 'https://www.youtube-nocookie.com/embed/SEdqd1n0cvg'
    }
  },
  {
    id: 'seated-calf-raise',
    name: {
      en: 'Seated Calf Raise',
      ar: 'سمانة جالس على الجهاز (سوليوس)'
    },
    muscles: {
      primary: ['calves'],
      secondary: []
    },
    equipment: 'machine',
    category: 'calves',
    defaultSets: 4,
    defaultRepRange: '12-20',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Sit in machine with balls of feet on platform, lower thigh pad snug above knees.',
        'Disengage safety latch and lower heels down for a deep soleus stretch (hold 1s).',
        'Press through balls of feet and big toes to raise heels as high as possible.',
        'Hold top peak contraction for 1 second, then lower slowly.'
      ],
      ar: [
        'اقعد في الجهاز وحط مشط رجلك على المنصة، والوسادة فوق ركبتك مباشرة.',
        'فك أمان الجهاز وانزل بكعبك لتحت لأقصى إطالة للسمانة السفلية (السوليوس) واثبت ثانية.',
        'ادفع بمشط رجلك واطلع بكعبك لأعلى نقطة ممكنة.',
        'اثبت ثانية كاملة فوق في القمة وانزل ببطء.'
      ]
    },
    cues: {
      en: ['Deep stretch at bottom (hold 1s)', 'Full ankle extension at top', 'Strict tempo without bounce'],
      ar: ['إطالة عميقة تحت مع ثبات ثانية', 'طلوع كامل للأعلى', 'بدون أي نط أو ارتداد']
    },
    mistakes: {
      en: ['Bouncing fast off Achilles tendon', 'Using hands to lift knee pads'],
      ar: ['الارتداد السريع', 'استخدام الإيد لرفع الوسادة']
    },
    alternatives: {
      easier: { name: 'Seated Dumbbell Knee Calf Raise' },
      harder: { name: 'Seated Calf Raise with 3-second negative' }
    },
    image: '/images/exercises/seated-calf-raise/0.jpg',
    video: {
      provider: 'youtube',
      id: 'JbyjNymZOt0',
      title: 'Seated Calf Raise Proper Form',
      channel: 'Jeff Nippard',
      embedUrl: 'https://www.youtube-nocookie.com/embed/JbyjNymZOt0'
    }
  },
  {
    id: 'reverse-crunch',
    name: {
      en: 'Reverse Crunch',
      ar: 'طحن البطن المعكوس (ريفيرس كرانش)'
    },
    muscles: {
      primary: ['abs'],
      secondary: []
    },
    equipment: 'bodyweight',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '12-15',
    defaultRestSec: 60,
    isCompound: false,
    steps: {
      en: [
        'Lie flat on back on a mat, arms at your sides or holding the top of a bench.',
        'Bend knees 90 degrees and lift feet slightly off the floor.',
        'Contract lower abs to curl pelvis off the floor, bringing knees towards chest.',
        'Pause at the peak curl, then lower hips slowly back down under control without arching.'
      ],
      ar: [
        'نام على ضهرك على فرشة، ودراعاتك على جنبك أو ماسك طرف البنش.',
        'اثني ركبتك بزاوية 90 درجة وارفع رجلك شوية عن الأرض.',
        'اعصر عضلات بطنك السفلية وارفع حوضك ومقعدتك عن الأرض باتجاه صدرك.',
        'اثبت جزء من الثانية في القمة، وانزل ببطء وتحكم بدون تقويس أسفل الظهر.'
      ]
    },
    cues: {
      en: ['Lift pelvis with abs, not leg momentum', 'Keep knee angle fixed', 'Slow eccentric descent'],
      ar: ['ارفع الحوض بعضلات بطنك مش بنطر الرجل', 'ثبت زاوية الركبة', 'انزل بهدوء وتحكم']
    },
    mistakes: {
      en: ['Swinging legs back and forth using hip flexors', 'Pushing into floor with hands to force hips up'],
      ar: ['مرجحة الرجلين بالزخم', 'الضغط باليدين على الأرض بقوة لرفع الوسط']
    },
    alternatives: {
      easier: { name: 'Standard Floor Crunch' },
      harder: { name: 'Decline Bench Reverse Crunch' }
    },
    image: '/images/exercises/reverse-crunch/0.jpg',
    video: {
      provider: 'youtube',
      id: '7r3t_oT_o7o',
      title: 'How To Reverse Crunch Properly',
      channel: 'Athlean-X',
      embedUrl: 'https://www.youtube-nocookie.com/embed/7r3t_oT_o7o'
    }
  },
  {
    id: 'side-plank',
    name: {
      en: 'Side Plank',
      ar: 'بلانك جانبي للخواصر والكور'
    },
    muscles: {
      primary: ['abs'],
      secondary: ['glutes']
    },
    equipment: 'bodyweight',
    category: 'abs',
    defaultSets: 3,
    defaultRepRange: '30 s per side',
    defaultRestSec: 45,
    isCompound: false,
    steps: {
      en: [
        'Lie on your side with forearm flat on floor, elbow directly beneath shoulder.',
        'Stack feet on top of each other or place top foot slightly in front.',
        'Lift hips off floor until body forms a straight line from ankles to shoulders.',
        'Brace obliques and hold statically for prescribed time.'
      ],
      ar: [
        'نام على جنبك مع استناد ساعدك على الأرض بحيث يكون الكوع تحت الكتف مباشرة.',
        'حط رجليك فوق بعض أو رجل قدام رجل خفيف.',
        'ارفع حوضك ووسطك عن الأرض لحد ما جسمك يعمل خط مستقيم من الكاحل للكتف.',
        'شد عضلات بطنك الجانبية (الخواصر) واثبت للوقت المحدد.'
      ]
    },
    cues: {
      en: ['Hips high, do not sag', 'Straight line alignment', 'Breathe continuously'],
      ar: ['حوضك عالي وما تخليهوش يسقط', 'جسمك مسطرة مستقيمة', 'تنفس بانتظام']
    },
    mistakes: {
      en: ['Hips dropping towards the floor', 'Torso rotating forward or backward'],
      ar: ['سقوط الحوض للأسفل', 'دوران الجذع للأمام أو للخلف']
    },
    alternatives: {
      easier: { name: 'Knee Side Plank' },
      harder: { name: 'Side Plank with Leg Lift' }
    },
    image: '/images/exercises/side-plank/0.jpg',
    video: {
      provider: 'youtube',
      id: '_rdf_bZ_gO4',
      title: 'How To Side Plank Properly',
      channel: 'Bowflex',
      embedUrl: 'https://www.youtube-nocookie.com/embed/_rdf_bZ_gO4'
    }
  },

  // --- CARDIO ---
  {
    id: 'cardio-liss',
    name: {
      en: 'Incline Treadmill Walk (LISS)',
      ar: 'مشي على مشاية مائلة (كارديو LISS)'
    },
    muscles: {
      primary: ['cardio'],
      secondary: ['calves', 'glutes']
    },
    equipment: 'machine',
    category: 'cardio',
    defaultSets: 1,
    defaultRepRange: '30 min',
    defaultRestSec: 0,
    isCompound: false,
    steps: {
      en: [
        'Set treadmill incline between 10% and 12%.',
        'Set speed between 5.0 and 6.0 km/h.',
        'Walk with an upright posture swinging arms naturally without holding handrails.',
        'Aim to keep heart rate in Zone 2 (120-140 bpm) for steady fat oxidation.'
      ],
      ar: [
        'اضبط ميل المشاية الكهربائية بين 10% و 12%.',
        'اضبط السرعة بين 5.0 و 6.0 كم/ساعة.',
        'امشي بجسم مستقيم وحرك دراعك طبيعي وما تسندش بإيدك على مقابض المشاية.',
        'حافظ على نبضات قلبك في الزون 2 (120-140 نبضة/دقيقة) لحرق الدهون وبناء اللياقة.'
      ]
    },
    cues: {
      en: ['Do not hold onto handrails (burns more calories and preserves posture)', 'Breathe rhythmically', 'Maintain zone 2 heart rate'],
      ar: ['ما تسندش على المقابض عشان تحرق أكتر وتحافظ على استقامة ضهرك', 'تنفس بانتظام', 'نبض بين 120-140']
    },
    mistakes: {
      en: ['Holding on tightly to handrails and leaning back', 'Going too fast turning low intensity into high fatigue'],
      ar: ['المسك في المقابض والميل للخلف يقلل المجهود بنسبة كبيرة', 'الجري السريع وتشتيت الاستشفاء العضلي']
    },
    alternatives: {
      easier: { name: 'Outdoor Brisk Walking' },
      harder: { name: 'Stationary Bike LISS 40 min' }
    },
    image: '/images/exercises/cardio-liss/0.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Incline Treadmill Walking LISS Guide',
      searchQuery: 'incline treadmill walking for fat loss zone 2',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=incline+treadmill+walking+fat+loss'
    }
  },
  {
    id: 'cardio-hiit-bike',
    name: {
      en: 'Stationary Bike HIIT',
      ar: 'كارديو دراجة عالي الكثافة (HIIT)'
    },
    muscles: {
      primary: ['cardio'],
      secondary: ['quads']
    },
    equipment: 'machine',
    category: 'cardio',
    defaultSets: 8,
    defaultRepRange: '30s hard / 60s easy',
    defaultRestSec: 0,
    isCompound: false,
    steps: {
      en: [
        'Warm up for 3 minutes at light resistance.',
        'Sprint all-out (90-95% max effort) for 30 seconds against moderate-high resistance.',
        'Pedal gently at low resistance for 60 seconds of active recovery.',
        'Repeat for 8 total rounds (12 minutes), followed by a 2-minute cooldown.'
      ],
      ar: [
        'سخن 3 دقائق بمقاومة خفيفة على الدراجة.',
        'ادخل سبرينت بأقصى ما عندك (مجهود 90-95%) لمدة 30 ثانية مع مقاومة متوسطة-عالية.',
        'بدل بهدوء شديد لمقاومة خفيفة لمدة 60 ثانية استشفاء نشط.',
        'كرر 8 جولات (الإجمالي 12 دقيقة)، وبعدها دقيقتين تهدئة.'
      ]
    },
    cues: {
      en: ['True all-out effort on the 30s sprint', 'Gentle recovery on the 60s', 'Skip if leg recovery is lagging'],
      ar: ['مجهود كامل في الـ 30 ثانية السريعة', 'استشفاء هادي في الـ 60 ثانية', 'الغيه لو حسيت بتعب في استشفاء الرجل']
    },
    mistakes: {
      en: ['Doing HIIT right before leg day', 'Pacing the sprint too casually'],
      ar: ['عمل الكارديو العنيف قبل يوم الرجلين', 'التبديل ببطء في وقت السبرينت']
    },
    alternatives: {
      easier: { name: 'LISS Incline Treadmill' },
      harder: { name: 'Assault Air Bike 10 rounds' }
    },
    image: '/images/exercises/search/0.jpg',
    video: {
      provider: 'youtube',
      id: 'search',
      title: 'Stationary Bike HIIT Workout Guide',
      searchQuery: 'stationary bike hiit workout intervals',
      embedUrl: 'https://www.youtube-nocookie.com/embed/search?q=stationary+bike+hiit+intervals'
    }
  }
];
