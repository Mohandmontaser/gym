export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'cardio';

export type EquipmentType = 
  | 'barbell'
  | 'dumbbell'
  | 'cable'
  | 'machine'
  | 'bodyweight'
  | 'other';

export interface ExerciseMediaVideo {
  provider: 'youtube' | 'search';
  id?: string;
  title?: string;
  channel?: string;
  searchQuery?: string;
  embedUrl?: string;
}

export interface ExerciseAlternative {
  id?: string;
  name: string;
  note?: string;
}

export interface Exercise {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  muscles: {
    primary: MuscleGroup[];
    secondary: MuscleGroup[];
  };
  equipment: EquipmentType;
  category: MuscleGroup;
  defaultSets: number;
  defaultRepRange: string;
  defaultRestSec: number;
  isCompound: boolean;
  steps: {
    en: string[];
    ar: string[];
  };
  cues: {
    en: string[];
    ar: string[];
  };
  mistakes: {
    en: string[];
    ar: string[];
  };
  alternatives: {
    easier?: ExerciseAlternative;
    harder?: ExerciseAlternative;
  };
  image: string;
  video: ExerciseMediaVideo;
}

export interface ProgramExerciseRef {
  exerciseId: string;
  sets: number;
  repRange: string;
  restSec: number;
  notes?: string;
  group?: 'main' | 'isolation' | 'abs' | 'forearms';
}

export interface ProgramDay {
  id: string; // 'day-1' .. 'day-7'
  dayNumber: number; // 1 to 7
  arabicLabel: string; // 'اليوم الأول' .. 'اليوم السابع'
  name: {
    en: string;
    ar: string;
  };
  focus: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  exercises: ProgramExerciseRef[];
  cardio?: {
    type: string;
    durationMin: number;
    notes?: string;
    optional?: boolean;
    weekCondition?: string;
  };
}

export interface SetLog {
  setNumber: number;
  weight: number;
  reps: number;
  rpe?: number;
  done: boolean;
}

export interface ExerciseLog {
  sets: SetLog[];
  note?: string;
}

export interface CardioLog {
  type: string;
  durationMin: number;
  distanceKm?: number;
  avgHr?: number;
  completed: boolean;
}

export interface DayWorkoutLog {
  startedAt?: string; // ISO
  completedAt?: string; // ISO
  durationMinutes?: number;
  completed: boolean;
  warmupCardioDone?: boolean;
  warmupSetsDone?: boolean;
  exercises: Record<string, ExerciseLog>; // key: exerciseId
  cardioLog?: CardioLog;
}

export interface MonthData {
  id: string; // e.g. "month-1"
  name: string; // e.g. "Month 1"
  startDate: string; // ISO
  archived: boolean;
  deloadWeeks: Record<number, boolean>; // 1, 2, 3, 4 -> isDeload
  // Log key: `w${weekNo}_${dayId}` e.g. 'w1_day-1'
  logs: Record<string, DayWorkoutLog>;
}

export interface Supplement {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  dose: {
    en: string;
    ar: string;
  };
  timing: {
    en: string;
    ar: string;
  };
  howToTake?: {
    en: string;
    ar: string;
  };
  warnings?: {
    en: string;
    ar: string;
  };
  optional?: boolean;
  defaultDailyTarget?: boolean;
}

export interface Recipe {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  prepTimeMin: number;
  ingredients: {
    en: string[];
    ar: string[];
  };
  steps: {
    en: string[];
    ar: string[];
  };
  image: string;
  video: ExerciseMediaVideo;
  tips?: {
    en: string;
    ar: string;
  };
}

export interface DailySupplementCheck {
  date: string; // YYYY-MM-DD
  taken: Record<string, boolean>; // supplementId -> boolean
}
