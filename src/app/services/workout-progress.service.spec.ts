import { TestBed } from '@angular/core/testing';
import { WorkoutProgressService } from './workout-progress.service';
import { ProgramDay, DayWorkoutLog, MonthData } from '../models';

describe('WorkoutProgressService', () => {
  let service: WorkoutProgressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorkoutProgressService);
  });

  describe('calculateExerciseProgress', () => {
    it('should calculate exercise percent correctly: 3 checked out of 4 prescribed = 75%', () => {
      const res = service.calculateExerciseProgress(3, 4);
      expect(res.percent).toBe(75);
      expect(res.isDone).toBe(false);
      expect(res.countedCount).toBe(3);
    });

    it('should calculate 100% when all prescribed sets are checked', () => {
      const res = service.calculateExerciseProgress(4, 4);
      expect(res.percent).toBe(100);
      expect(res.isDone).toBe(true);
      expect(res.countedCount).toBe(4);
    });

    it('should never count above 100% when user adds extra sets (e.g. 6 checked out of 4 prescribed)', () => {
      const res = service.calculateExerciseProgress(6, 4);
      expect(res.percent).toBe(100);
      expect(res.isDone).toBe(true);
      expect(res.countedCount).toBe(4);
    });

    it('extra sets added should never lower percent (e.g. 3 checked when 4 prescribed, even if 8 total sets exist)', () => {
      const res = service.calculateExerciseProgress(3, 4);
      expect(res.percent).toBe(75);
      expect(res.countedCount).toBe(3);
    });

    it('should handle 0 checked sets as 0%', () => {
      const res = service.calculateExerciseProgress(0, 3);
      expect(res.percent).toBe(0);
      expect(res.isDone).toBe(false);
      expect(res.countedCount).toBe(0);
    });
  });

  describe('calculateDayProgress (Overridden flexible completion rules)', () => {
    // 10 prescribed sets total across 2 exercises (ex1: 5 sets, ex2: 5 sets)
    const mock10SetDay: ProgramDay = {
      id: 'day-1',
      dayNumber: 1,
      arabicLabel: 'اليوم الأول',
      name: { en: 'Push 1', ar: 'دفع 1' },
      focus: { en: 'Chest', ar: 'صدر' },
      description: { en: 'Chest', ar: 'صدر' },
      exercises: [
        { exerciseId: 'ex1', sets: 5, repRange: '5-8', restSec: 90 },
        { exerciseId: 'ex2', sets: 5, repRange: '8-10', restSec: 60 }
      ]
    };

    it('should return null for Rest Day (Day 4)', () => {
      const restDay: ProgramDay = {
        id: 'day-4',
        dayNumber: 4,
        arabicLabel: 'اليوم الرابع',
        name: { en: 'Rest', ar: 'راحة' },
        focus: { en: 'Rest', ar: 'راحة' },
        description: { en: 'Rest', ar: 'راحة' },
        exercises: []
      };
      const res = service.calculateDayProgress(restDay);
      expect(res).toBeNull();
    });

    it('should calculate day percent based on total counted sets: 9 out of 10 sets = 90%', () => {
      const dayLog90: DayWorkoutLog = {
        completed: false,
        exercises: {
          ex1: {
            sets: [
              { setNumber: 1, weight: 50, reps: 8, done: true },
              { setNumber: 2, weight: 50, reps: 8, done: true },
              { setNumber: 3, weight: 50, reps: 8, done: true },
              { setNumber: 4, weight: 50, reps: 8, done: true },
              { setNumber: 5, weight: 50, reps: 8, done: true }
            ]
          },
          ex2: {
            sets: [
              { setNumber: 1, weight: 20, reps: 10, done: true },
              { setNumber: 2, weight: 20, reps: 10, done: true },
              { setNumber: 3, weight: 20, reps: 10, done: true },
              { setNumber: 4, weight: 20, reps: 10, done: true },
              { setNumber: 5, weight: 20, reps: 10, done: false } // 1 set uncompleted
            ]
          }
        }
      };

      const res = service.calculateDayProgress(mock10SetDay, dayLog90);
      expect(res).not.toBeNull();
      expect(res!.totalPrescribedSets).toBe(10);
      expect(res!.totalCountedSets).toBe(9);
      expect(res!.percent).toBe(90);
      expect(res!.isDone).toBe(false); // not completed yet
      expect(res!.isStarted).toBe(true);
    });

    it('should mark day as finished at 90% via the button (dayLog.completed = true)', () => {
      const dayLogFinishedAt90: DayWorkoutLog = {
        completed: true, // User tapped "خلّصت التمرين"
        exercises: {
          ex1: {
            sets: [
              { setNumber: 1, weight: 50, reps: 8, done: true },
              { setNumber: 2, weight: 50, reps: 8, done: true },
              { setNumber: 3, weight: 50, reps: 8, done: true },
              { setNumber: 4, weight: 50, reps: 8, done: true },
              { setNumber: 5, weight: 50, reps: 8, done: true }
            ]
          },
          ex2: {
            sets: [
              { setNumber: 1, weight: 20, reps: 10, done: true },
              { setNumber: 2, weight: 20, reps: 10, done: true },
              { setNumber: 3, weight: 20, reps: 10, done: true },
              { setNumber: 4, weight: 20, reps: 10, done: true },
              { setNumber: 5, weight: 20, reps: 10, done: false }
            ]
          }
        }
      };

      const res = service.calculateDayProgress(mock10SetDay, dayLogFinishedAt90);
      expect(res!.percent).toBe(90);
      expect(res!.isDone).toBe(true); // Finished!
      expect(res!.isManualFinished).toBe(true);
    });

    it('should support undo: when user undoes manual finish, day returns to in-progress if percent < 100%', () => {
      const dayLogReopened: DayWorkoutLog = {
        completed: false, // User tapped "تراجع"
        exercises: {
          ex1: {
            sets: [
              { setNumber: 1, weight: 50, reps: 8, done: true },
              { setNumber: 2, weight: 50, reps: 8, done: true },
              { setNumber: 3, weight: 50, reps: 8, done: true },
              { setNumber: 4, weight: 50, reps: 8, done: true },
              { setNumber: 5, weight: 50, reps: 8, done: true }
            ]
          },
          ex2: {
            sets: [
              { setNumber: 1, weight: 20, reps: 10, done: true },
              { setNumber: 2, weight: 20, reps: 10, done: true },
              { setNumber: 3, weight: 20, reps: 10, done: true },
              { setNumber: 4, weight: 20, reps: 10, done: true },
              { setNumber: 5, weight: 20, reps: 10, done: false }
            ]
          }
        }
      };

      const res = service.calculateDayProgress(mock10SetDay, dayLogReopened);
      expect(res!.percent).toBe(90);
      expect(res!.isDone).toBe(false); // Reopened!
    });

    it('should auto-finish day when percent reaches 100% even without tapping button', () => {
      const dayLog100: DayWorkoutLog = {
        completed: false,
        exercises: {
          ex1: {
            sets: [
              { setNumber: 1, weight: 50, reps: 8, done: true },
              { setNumber: 2, weight: 50, reps: 8, done: true },
              { setNumber: 3, weight: 50, reps: 8, done: true },
              { setNumber: 4, weight: 50, reps: 8, done: true },
              { setNumber: 5, weight: 50, reps: 8, done: true }
            ]
          },
          ex2: {
            sets: [
              { setNumber: 1, weight: 20, reps: 10, done: true },
              { setNumber: 2, weight: 20, reps: 10, done: true },
              { setNumber: 3, weight: 20, reps: 10, done: true },
              { setNumber: 4, weight: 20, reps: 10, done: true },
              { setNumber: 5, weight: 20, reps: 10, done: true }
            ]
          }
        }
      };

      const res = service.calculateDayProgress(mock10SetDay, dayLog100);
      expect(res!.percent).toBe(100);
      expect(res!.isDone).toBe(true);
      expect(res!.isAutoFinished).toBe(true);
    });
  });

  describe('calculateWeekProgress', () => {
    const makeDay = (id: string, num: number, setsCount: number): ProgramDay => ({
      id,
      dayNumber: num,
      arabicLabel: `اليوم ${num}`,
      name: { en: `Day ${num}`, ar: `يوم ${num}` },
      focus: { en: '', ar: '' },
      description: { en: '', ar: '' },
      exercises: [{ exerciseId: `ex_${num}`, sets: setsCount, repRange: '10', restSec: 60 }]
    });

    const mockAllDays: ProgramDay[] = [
      makeDay('day-1', 1, 4),
      makeDay('day-2', 2, 4),
      makeDay('day-3', 3, 4),
      {
        id: 'day-4',
        dayNumber: 4,
        arabicLabel: 'اليوم الرابع',
        name: { en: 'Rest', ar: 'راحة' },
        focus: { en: '', ar: '' },
        description: { en: '', ar: '' },
        exercises: []
      },
      makeDay('day-5', 5, 4),
      makeDay('day-6', 6, 4),
      makeDay('day-7', 7, 4)
    ];

    it('should calculate week percent as plain average of the 6 training days (e.g. 100, 100, 100, 50, 0, 0 = 58%)', () => {
      const mockMonth: MonthData = {
        id: 'm1',
        name: 'M1',
        startDate: '',
        archived: false,
        deloadWeeks: {},
        logs: {
          'w1_day-1': { completed: true, exercises: { ex_1: { sets: [{ setNumber: 1, weight: 10, reps: 10, done: true }, { setNumber: 2, weight: 10, reps: 10, done: true }, { setNumber: 3, weight: 10, reps: 10, done: true }, { setNumber: 4, weight: 10, reps: 10, done: true }] } } },
          'w1_day-2': { completed: true, exercises: { ex_2: { sets: [{ setNumber: 1, weight: 10, reps: 10, done: true }, { setNumber: 2, weight: 10, reps: 10, done: true }, { setNumber: 3, weight: 10, reps: 10, done: true }, { setNumber: 4, weight: 10, reps: 10, done: true }] } } },
          'w1_day-3': { completed: true, exercises: { ex_3: { sets: [{ setNumber: 1, weight: 10, reps: 10, done: true }, { setNumber: 2, weight: 10, reps: 10, done: true }, { setNumber: 3, weight: 10, reps: 10, done: true }, { setNumber: 4, weight: 10, reps: 10, done: true }] } } },
          'w1_day-5': { completed: false, exercises: { ex_5: { sets: [{ setNumber: 1, weight: 10, reps: 10, done: true }, { setNumber: 2, weight: 10, reps: 10, done: true }, { setNumber: 3, weight: 10, reps: 10, done: false }, { setNumber: 4, weight: 10, reps: 10, done: false }] } } }
        }
      };

      const res = service.calculateWeekProgress(1, mockAllDays, mockMonth);
      // (100 + 100 + 100 + 50 + 0 + 0) / 6 = 350 / 6 = 58.33 -> 58%
      expect(res.percent).toBe(58);
      expect(res.isDone).toBe(false);
    });

    it('week is finished when all 6 training days are finished (even if some days were finished with < 100%)', () => {
      // 10 sets each across days, some finished at 90% via button
      const tenSetDays = mockAllDays.map(d => ({
        ...d,
        exercises: d.exercises.map(e => ({ ...e, sets: 10 }))
      }));

      const mockMonthFlexibleFinish: MonthData = {
        id: 'm1',
        name: 'M1',
        startDate: '',
        archived: false,
        deloadWeeks: {},
        logs: {
          // Day 1: 10/10 = 100%
          'w1_day-1': { completed: true, exercises: { ex_1: { sets: Array(10).fill({ done: true }) } } },
          // Day 2: 10/10 = 100%
          'w1_day-2': { completed: true, exercises: { ex_2: { sets: Array(10).fill({ done: true }) } } },
          // Day 3: 9/10 = 90% (user finished manually)
          'w1_day-3': { completed: true, exercises: { ex_3: { sets: [...Array(9).fill({ done: true }), { done: false }] } } },
          // Day 5: 10/10 = 100%
          'w1_day-5': { completed: true, exercises: { ex_5: { sets: Array(10).fill({ done: true }) } } },
          // Day 6: 9/10 = 90% (user finished manually)
          'w1_day-6': { completed: true, exercises: { ex_6: { sets: [...Array(9).fill({ done: true }), { done: false }] } } },
          // Day 7: 10/10 = 100%
          'w1_day-7': { completed: true, exercises: { ex_7: { sets: Array(10).fill({ done: true }) } } }
        }
      };

      const res = service.calculateWeekProgress(1, tenSetDays, mockMonthFlexibleFinish);
      // (100 + 100 + 90 + 100 + 90 + 100) / 6 = 580 / 6 = 96.67 -> 97%
      expect(res.percent).toBe(97);
      expect(res.isDone).toBe(true); // Week is finished!
    });
  });
});
