import { describe, it, expect } from 'vitest';
import { ProgramService } from './program.service';
import { Exercise, SetLog } from '../models';

describe('ProgramService & Progression Logic', () => {
  const service = new ProgramService();

  const mockUpperExercise: Exercise = {
    id: 'barbell-bench-press',
    name: { en: 'Barbell Bench Press', ar: 'بنش برس' },
    muscles: { primary: ['chest'], secondary: ['triceps'] },
    equipment: 'barbell',
    category: 'chest',
    defaultSets: 4,
    defaultRepRange: '5-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: { en: [], ar: [] },
    cues: { en: [], ar: [] },
    mistakes: { en: [], ar: [] },
    alternatives: {},
    image: '',
    video: { provider: 'youtube', title: '' }
  };

  const mockLowerExercise: Exercise = {
    id: 'back-squat',
    name: { en: 'Back Squat', ar: 'سكوات' },
    muscles: { primary: ['quads'], secondary: ['glutes'] },
    equipment: 'barbell',
    category: 'quads',
    defaultSets: 4,
    defaultRepRange: '5-8',
    defaultRestSec: 150,
    isCompound: true,
    steps: { en: [], ar: [] },
    cues: { en: [], ar: [] },
    mistakes: { en: [], ar: [] },
    alternatives: {},
    image: '',
    video: { provider: 'youtube', title: '' }
  };

  it('should parse top rep correctly from various strings', () => {
    expect(service.parseTopRep('5-8')).toBe(8);
    expect(service.parseTopRep('8-12')).toBe(12);
    expect(service.parseTopRep('12-15')).toBe(15);
    expect(service.parseTopRep('15-20')).toBe(20);
    expect(service.parseTopRep('10')).toBe(10);
  });

  it('should identify lower body exercises correctly', () => {
    expect(service.isLowerBodyExercise(mockLowerExercise)).toBe(true);
    expect(service.isLowerBodyExercise(mockUpperExercise)).toBe(false);
  });

  it('should suggest +2.5 kg for upper body when all sets hit top of rep range', () => {
    const sets: SetLog[] = [
      { setNumber: 1, weight: 60, reps: 8, done: true },
      { setNumber: 2, weight: 60, reps: 8, done: true },
      { setNumber: 3, weight: 60, reps: 8, done: true },
      { setNumber: 4, weight: 60, reps: 8, done: true }
    ];

    const result = service.calculateProgression(mockUpperExercise, sets, '5-8');
    expect(result.shouldProgress).toBe(true);
    expect(result.suggestedIncrement).toBe(2.5);
  });

  it('should suggest +5.0 kg for lower body when all sets hit top of rep range', () => {
    const sets: SetLog[] = [
      { setNumber: 1, weight: 80, reps: 8, done: true },
      { setNumber: 2, weight: 80, reps: 8, done: true },
      { setNumber: 3, weight: 80, reps: 8, done: true }
    ];

    const result = service.calculateProgression(mockLowerExercise, sets, '5-8');
    expect(result.shouldProgress).toBe(true);
    expect(result.suggestedIncrement).toBe(5.0);
  });

  it('should NOT suggest progression if even one set failed to hit top rep', () => {
    const sets: SetLog[] = [
      { setNumber: 1, weight: 60, reps: 8, done: true },
      { setNumber: 2, weight: 60, reps: 7, done: true },
      { setNumber: 3, weight: 60, reps: 8, done: true }
    ];

    const result = service.calculateProgression(mockUpperExercise, sets, '5-8');
    expect(result.shouldProgress).toBe(false);
    expect(result.suggestedIncrement).toBe(0);
  });

  it('should return all 7 program days with Day 4 as Rest day', () => {
    const days = service.getAllProgramDays();
    expect(days.length).toBe(7);
    expect(days[0].id).toBe('day-1');
    expect(days[1].id).toBe('day-2');
    expect(days[2].id).toBe('day-3');
    expect(days[3].id).toBe('day-4');
    expect(days[3].exercises.length).toBe(0); // Rest day
    expect(days[4].id).toBe('day-5');
    expect(days[5].id).toBe('day-6');
    expect(days[6].id).toBe('day-7');
  });

  describe('New & Updated Program Exercises (v1.5.0)', () => {
    it('Day 2 (Pull 1) should include db-triceps-kickback after incline curl and before forearms', () => {
      const day2 = service.getDayById('day-2')!;
      expect(day2).toBeDefined();
      const exIds = day2.exercises.map(e => e.exerciseId);
      expect(exIds).toContain('db-triceps-kickback');
      
      const kickbackIdx = exIds.indexOf('db-triceps-kickback');
      const inclineCurlIdx = exIds.indexOf('incline-dumbbell-curl');
      const wristCurlIdx = exIds.indexOf('wrist-curl');
      expect(kickbackIdx).toBeGreaterThan(inclineCurlIdx);
      expect(kickbackIdx).toBeLessThan(wristCurlIdx);

      const totalSets = day2.exercises.reduce((acc, e) => acc + e.sets, 0);
      expect(totalSets).toBe(29);
    });

    it('Day 5 (Push 2) should have 10 exercises, including incline-barbell-press and decline-cable-press without dips', () => {
      const day5 = service.getDayById('day-5')!;
      expect(day5).toBeDefined();
      const exIds = day5.exercises.map(e => e.exerciseId);
      expect(exIds).toEqual([
        'overhead-press-barbell',
        'incline-barbell-press',
        'flat-dumbbell-press',
        'decline-cable-press',
        'cable-lateral-raise',
        'low-to-high-cable-crossover',
        'skull-crushers',
        'rope-pushdown',
        'hanging-leg-raise',
        'ab-wheel-rollout'
      ]);
      expect(exIds).not.toContain('dips');
      const totalSets = day5.exercises.reduce((acc, e) => acc + e.sets, 0);
      expect(totalSets).toBe(32);
    });

    it('Day 6 (Pull 2) should have 10 exercises, including t-bar-row and db-triceps-kickback without chest-supported-row', () => {
      const day6 = service.getDayById('day-6')!;
      expect(day6).toBeDefined();
      const exIds = day6.exercises.map(e => e.exerciseId);
      expect(exIds).toEqual([
        't-bar-row',
        'close-grip-lat-pulldown',
        'one-arm-dumbbell-row',
        'straight-arm-pulldown',
        'rear-delt-fly',
        'hammer-curl',
        'preacher-curl',
        'db-triceps-kickback',
        'reverse-wrist-curl',
        'farmers-walk'
      ]);
      expect(exIds).not.toContain('chest-supported-row');
      const totalSets = day6.exercises.reduce((acc, e) => acc + e.sets, 0);
      expect(totalSets).toBe(31);
    });

    it('getDaysForExercise should return both Day 2 and Day 6 for db-triceps-kickback', () => {
      const days = service.getDaysForExercise('db-triceps-kickback');
      expect(days.length).toBe(2);
      expect(days.map(d => d.id)).toEqual(['day-2', 'day-6']);
    });

    it('should have all 4 new exercises defined in exercise library with full Arabic details and zero traces of removed exercises', () => {
      const allEx = service.getAllExercises();
      const allIds = allEx.map(e => e.id);
      expect(allIds).toContain('incline-barbell-press');
      expect(allIds).toContain('decline-cable-press');
      expect(allIds).toContain('t-bar-row');
      expect(allIds).toContain('db-triceps-kickback');
      expect(allIds).not.toContain('dips');
      expect(allIds).not.toContain('chest-supported-row');

      // Verify decline cable press
      const decline = service.getExerciseById('decline-cable-press')!;
      expect(decline.name.ar).toBe('بنش سفلي بالكابل');
      expect(decline.steps.ar.length).toBe(5);
      expect(decline.category).toBe('chest');

      // Verify incline barbell press
      const incline = service.getExerciseById('incline-barbell-press')!;
      expect(incline.name.ar).toBe('بنش علوي بالبار');
      expect(incline.steps.ar.length).toBe(5);
      expect(incline.category).toBe('chest');

      // Verify kickback
      const kickback = service.getExerciseById('db-triceps-kickback')!;
      expect(kickback.name.ar).toBe('ترايسبس دمبل كيك باك');
      expect(kickback.steps.ar.length).toBe(5);
      expect(kickback.category).toBe('triceps');

      // Verify t-bar row
      const tbar = service.getExerciseById('t-bar-row')!;
      expect(tbar.name.ar).toBe('تي بار رو');
      expect(tbar.steps.ar.length).toBe(5);
      expect(tbar.category).toBe('back');
    });
  });
});
