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
});
