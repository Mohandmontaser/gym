export interface ExerciseImageMapping {
  dbId: string;
  name: string;
  images: [string, string];
}

export const EXERCISE_IMAGE_MAP: Record<string, ExerciseImageMapping> = {
  'barbell-bench-press': {
    dbId: 'Barbell_Bench_Press_-_Medium_Grip',
    name: 'Barbell Bench Press - Medium Grip',
    images: ['/images/exercises/barbell-bench-press/0.jpg', '/images/exercises/barbell-bench-press/1.jpg']
  },
  'incline-dumbbell-press': {
    dbId: 'Incline_Dumbbell_Press',
    name: 'Incline Dumbbell Press',
    images: ['/images/exercises/incline-dumbbell-press/0.jpg', '/images/exercises/incline-dumbbell-press/1.jpg']
  },
  'seated-dumbbell-shoulder-press': {
    dbId: 'Seated_Dumbbell_Press',
    name: 'Seated Dumbbell Press',
    images: ['/images/exercises/seated-dumbbell-shoulder-press/0.jpg', '/images/exercises/seated-dumbbell-shoulder-press/1.jpg']
  },
  'cable-fly': {
    dbId: 'Flat_Bench_Cable_Flyes',
    name: 'Flat Bench Cable Flyes',
    images: ['/images/exercises/cable-fly/0.jpg', '/images/exercises/cable-fly/1.jpg']
  },
  'lateral-raise': {
    dbId: 'Side_Lateral_Raise',
    name: 'Side Lateral Raise',
    images: ['/images/exercises/lateral-raise/0.jpg', '/images/exercises/lateral-raise/1.jpg']
  },
  'triceps-pushdown': {
    dbId: 'Triceps_Pushdown',
    name: 'Triceps Pushdown',
    images: ['/images/exercises/triceps-pushdown/0.jpg', '/images/exercises/triceps-pushdown/1.jpg']
  },
  'overhead-triceps-extension': {
    dbId: 'Cable_Rope_Overhead_Triceps_Extension',
    name: 'Cable Rope Overhead Triceps Extension',
    images: ['/images/exercises/overhead-triceps-extension/0.jpg', '/images/exercises/overhead-triceps-extension/1.jpg']
  },
  'cable-crunch': {
    dbId: 'Cable_Crunch',
    name: 'Cable Crunch',
    images: ['/images/exercises/cable-crunch/0.jpg', '/images/exercises/cable-crunch/1.jpg']
  },
  'plank': {
    dbId: 'Plank',
    name: 'Plank',
    images: ['/images/exercises/plank/0.jpg', '/images/exercises/plank/1.jpg']
  },
  'pull-ups': {
    dbId: 'Pullups',
    name: 'Pullups',
    images: ['/images/exercises/pull-ups/0.jpg', '/images/exercises/pull-ups/1.jpg']
  },
  'barbell-row': {
    dbId: 'Bent_Over_Barbell_Row',
    name: 'Bent Over Barbell Row',
    images: ['/images/exercises/barbell-row/0.jpg', '/images/exercises/barbell-row/1.jpg']
  },
  'seated-cable-row': {
    dbId: 'Seated_Cable_Rows',
    name: 'Seated Cable Rows',
    images: ['/images/exercises/seated-cable-row/0.jpg', '/images/exercises/seated-cable-row/1.jpg']
  },
  'face-pull': {
    dbId: 'Face_Pull',
    name: 'Face Pull',
    images: ['/images/exercises/face-pull/0.jpg', '/images/exercises/face-pull/1.jpg']
  },
  'barbell-curl': {
    dbId: 'Barbell_Curl',
    name: 'Barbell Curl',
    images: ['/images/exercises/barbell-curl/0.jpg', '/images/exercises/barbell-curl/1.jpg']
  },
  'incline-dumbbell-curl': {
    dbId: 'Alternate_Incline_Dumbbell_Curl',
    name: 'Alternate Incline Dumbbell Curl',
    images: ['/images/exercises/incline-dumbbell-curl/0.jpg', '/images/exercises/incline-dumbbell-curl/1.jpg']
  },
  'wrist-curl': {
    dbId: 'Palms-Up_Wrist_Curl_Over_A_Bench',
    name: 'Palms-Up Wrist Curl Over A Bench',
    images: ['/images/exercises/wrist-curl/0.jpg', '/images/exercises/wrist-curl/1.jpg']
  },
  'reverse-ez-curl': {
    dbId: 'Reverse_Barbell_Curl',
    name: 'Reverse Barbell Curl',
    images: ['/images/exercises/reverse-ez-curl/0.jpg', '/images/exercises/reverse-ez-curl/1.jpg']
  },
  'back-squat': {
    dbId: 'Barbell_Full_Squat',
    name: 'Barbell Full Squat',
    images: ['/images/exercises/back-squat/0.jpg', '/images/exercises/back-squat/1.jpg']
  },
  'leg-press': {
    dbId: 'Leg_Press',
    name: 'Leg Press',
    images: ['/images/exercises/leg-press/0.jpg', '/images/exercises/leg-press/1.jpg']
  },
  'bulgarian-split-squat': {
    dbId: 'Split_Squats',
    name: 'Split Squats',
    images: ['/images/exercises/bulgarian-split-squat/0.jpg', '/images/exercises/bulgarian-split-squat/1.jpg']
  },
  'leg-extension': {
    dbId: 'Leg_Extensions',
    name: 'Leg Extensions',
    images: ['/images/exercises/leg-extension/0.jpg', '/images/exercises/leg-extension/1.jpg']
  },
  'lying-leg-curl': {
    dbId: 'Lying_Leg_Curls',
    name: 'Lying Leg Curls',
    images: ['/images/exercises/lying-leg-curl/0.jpg', '/images/exercises/lying-leg-curl/1.jpg']
  },
  'standing-calf-raise': {
    dbId: 'Standing_Calf_Raises',
    name: 'Standing Calf Raises',
    images: ['/images/exercises/standing-calf-raise/0.jpg', '/images/exercises/standing-calf-raise/1.jpg']
  },
  'overhead-press-barbell': {
    dbId: 'Standing_Military_Press',
    name: 'Standing Military Press',
    images: ['/images/exercises/overhead-press-barbell/0.jpg', '/images/exercises/overhead-press-barbell/1.jpg']
  },
  'flat-dumbbell-press': {
    dbId: 'Dumbbell_Bench_Press',
    name: 'Dumbbell Bench Press',
    images: ['/images/exercises/flat-dumbbell-press/0.jpg', '/images/exercises/flat-dumbbell-press/1.jpg']
  },
  'incline-barbell-press': {
    dbId: 'Barbell_Incline_Bench_Press_-_Medium_Grip',
    name: 'Barbell Incline Bench Press - Medium Grip',
    images: ['/images/exercises/incline-barbell-press/0.jpg', '/images/exercises/incline-barbell-press/1.jpg']
  },
  'decline-cable-press': {
    dbId: 'Cable_Iron_Cross',
    name: 'Standing High-to-Low Decline Cable Press',
    images: ['/images/exercises/decline-cable-press/0.jpg', '/images/exercises/decline-cable-press/1.jpg']
  },
  'cable-lateral-raise': {
    dbId: 'Cable_Seated_Lateral_Raise',
    name: 'Cable Seated Lateral Raise',
    images: ['/images/exercises/cable-lateral-raise/0.jpg', '/images/exercises/cable-lateral-raise/1.jpg']
  },
  'low-to-high-cable-crossover': {
    dbId: 'Low_Cable_Crossover',
    name: 'Low Cable Crossover',
    images: ['/images/exercises/low-to-high-cable-crossover/0.jpg', '/images/exercises/low-to-high-cable-crossover/1.jpg']
  },
  'skull-crushers': {
    dbId: 'EZ-Bar_Skullcrusher',
    name: 'EZ-Bar Skullcrusher',
    images: ['/images/exercises/skull-crushers/0.jpg', '/images/exercises/skull-crushers/1.jpg']
  },
  'rope-pushdown': {
    dbId: 'Triceps_Pushdown_-_Rope_Attachment',
    name: 'Triceps Pushdown - Rope Attachment',
    images: ['/images/exercises/rope-pushdown/0.jpg', '/images/exercises/rope-pushdown/1.jpg']
  },
  'hanging-leg-raise': {
    dbId: 'Hanging_Leg_Raise',
    name: 'Hanging Leg Raise',
    images: ['/images/exercises/hanging-leg-raise/0.jpg', '/images/exercises/hanging-leg-raise/1.jpg']
  },
  'ab-wheel-rollout': {
    dbId: 'Ab_Roller',
    name: 'Ab Roller',
    images: ['/images/exercises/ab-wheel-rollout/0.jpg', '/images/exercises/ab-wheel-rollout/1.jpg']
  },
  't-bar-row': {
    dbId: 'T-Bar_Row_with_Handle',
    name: 'T-Bar Row with Handle',
    images: ['/images/exercises/t-bar-row/0.jpg', '/images/exercises/t-bar-row/1.jpg']
  },
  'db-triceps-kickback': {
    dbId: 'Tricep_Dumbbell_Kickback',
    name: 'Tricep Dumbbell Kickback',
    images: ['/images/exercises/db-triceps-kickback/0.jpg', '/images/exercises/db-triceps-kickback/1.jpg']
  },
  'close-grip-lat-pulldown': {
    dbId: 'Close-Grip_Front_Lat_Pulldown',
    name: 'Close-Grip Front Lat Pulldown',
    images: ['/images/exercises/close-grip-lat-pulldown/0.jpg', '/images/exercises/close-grip-lat-pulldown/1.jpg']
  },
  'one-arm-dumbbell-row': {
    dbId: 'One-Arm_Dumbbell_Row',
    name: 'One-Arm Dumbbell Row',
    images: ['/images/exercises/one-arm-dumbbell-row/0.jpg', '/images/exercises/one-arm-dumbbell-row/1.jpg']
  },
  'straight-arm-pulldown': {
    dbId: 'Straight-Arm_Pulldown',
    name: 'Straight-Arm Pulldown',
    images: ['/images/exercises/straight-arm-pulldown/0.jpg', '/images/exercises/straight-arm-pulldown/1.jpg']
  },
  'rear-delt-fly': {
    dbId: 'Cable_Rear_Delt_Fly',
    name: 'Cable Rear Delt Fly',
    images: ['/images/exercises/rear-delt-fly/0.jpg', '/images/exercises/rear-delt-fly/1.jpg']
  },
  'hammer-curl': {
    dbId: 'Alternate_Hammer_Curl',
    name: 'Alternate Hammer Curl',
    images: ['/images/exercises/hammer-curl/0.jpg', '/images/exercises/hammer-curl/1.jpg']
  },
  'preacher-curl': {
    dbId: 'Preacher_Curl',
    name: 'Preacher Curl',
    images: ['/images/exercises/preacher-curl/0.jpg', '/images/exercises/preacher-curl/1.jpg']
  },
  'reverse-wrist-curl': {
    dbId: 'Palms-Down_Wrist_Curl_Over_A_Bench',
    name: 'Palms-Down Wrist Curl Over A Bench',
    images: ['/images/exercises/reverse-wrist-curl/0.jpg', '/images/exercises/reverse-wrist-curl/1.jpg']
  },
  'farmers-walk': {
    dbId: 'Farmers_Walk',
    name: 'Farmers Walk',
    images: ['/images/exercises/farmers-walk/0.jpg', '/images/exercises/farmers-walk/1.jpg']
  },
  'romanian-deadlift': {
    dbId: 'Romanian_Deadlift',
    name: 'Romanian Deadlift',
    images: ['/images/exercises/romanian-deadlift/0.jpg', '/images/exercises/romanian-deadlift/1.jpg']
  },
  'hack-squat': {
    dbId: 'Hack_Squat',
    name: 'Hack Squat',
    images: ['/images/exercises/hack-squat/0.jpg', '/images/exercises/hack-squat/1.jpg']
  },
  'seated-leg-curl': {
    dbId: 'Seated_Leg_Curl',
    name: 'Seated Leg Curl',
    images: ['/images/exercises/seated-leg-curl/0.jpg', '/images/exercises/seated-leg-curl/1.jpg']
  },
  'hip-thrust': {
    dbId: 'Barbell_Hip_Thrust',
    name: 'Barbell Hip Thrust',
    images: ['/images/exercises/hip-thrust/0.jpg', '/images/exercises/hip-thrust/1.jpg']
  },
  'seated-calf-raise': {
    dbId: 'Seated_Calf_Raise',
    name: 'Seated Calf Raise',
    images: ['/images/exercises/seated-calf-raise/0.jpg', '/images/exercises/seated-calf-raise/1.jpg']
  },
  'reverse-crunch': {
    dbId: 'Reverse_Crunch',
    name: 'Reverse Crunch',
    images: ['/images/exercises/reverse-crunch/0.jpg', '/images/exercises/reverse-crunch/1.jpg']
  },
  'side-plank': {
    dbId: 'Side_Bridge',
    name: 'Side Bridge',
    images: ['/images/exercises/side-plank/0.jpg', '/images/exercises/side-plank/1.jpg']
  },
  'cardio-liss': {
    dbId: 'Walking_Treadmill',
    name: 'Walking Treadmill',
    images: ['/images/exercises/cardio-liss/0.jpg', '/images/exercises/cardio-liss/1.jpg']
  },
  'cardio-hiit-bike': {
    dbId: 'Air_Bike',
    name: 'Air Bike',
    images: ['/images/exercises/cardio-hiit-bike/0.jpg', '/images/exercises/cardio-hiit-bike/1.jpg']
  }
};
