import { Injectable } from '@angular/core';
import { ProgramDay, DayWorkoutLog, MonthData } from '../models';

export interface ExerciseProgress {
  checkedCount: number;
  prescribedCount: number;
  countedCount: number;
  percent: number;
  isDone: boolean;
}

export interface DayProgress {
  percent: number;
  totalCountedSets: number;
  totalPrescribedSets: number;
  isDone: boolean; // Finished flag (manual) OR percent == 100
  isAutoFinished: boolean; // percent == 100
  isManualFinished: boolean; // dayLog.completed === true && percent < 100
  isStarted: boolean;
}

export interface WeekProgress {
  percent: number; // Plain average of the 6 training-day percents
  isDone: boolean; // All 6 training days are finished (either way)
  trainingDayPercents: Record<string, number>;
}

@Injectable({
  providedIn: 'root'
})
export class WorkoutProgressService {
  /**
   * Exercise percent = min(checked sets, prescribed sets) / prescribed sets x 100.
   * Extra sets added by user never lower the percent and never count above 100%.
   */
  public calculateExerciseProgress(checkedSets: number, prescribedSets: number): ExerciseProgress {
    if (prescribedSets <= 0) {
      return {
        checkedCount: checkedSets,
        prescribedCount: 0,
        countedCount: 0,
        percent: 100,
        isDone: true
      };
    }
    const countedCount = Math.min(Math.max(0, checkedSets), prescribedSets);
    const percent = Math.round((countedCount / prescribedSets) * 100);
    return {
      checkedCount: checkedSets,
      prescribedCount: prescribedSets,
      countedCount,
      percent,
      isDone: percent === 100
    };
  }

  /**
   * Day percent = total counted sets / total prescribed sets of that day x 100, rounded.
   * Day is finished if: manually marked completed OR percent reaches 100%.
   * Rest day (Day 4) has no percent -> returns null.
   */
  public calculateDayProgress(day: ProgramDay, dayLog?: DayWorkoutLog): DayProgress | null {
    if (!day || day.id === 'day-4' || !day.exercises || day.exercises.length === 0) {
      return null;
    }

    let totalPrescribedSets = 0;
    let totalCountedSets = 0;

    for (const ref of day.exercises) {
      totalPrescribedSets += ref.sets;
      const exLog = dayLog?.exercises?.[ref.exerciseId];
      const checkedSets = exLog ? exLog.sets.filter(s => s.done).length : 0;
      totalCountedSets += Math.min(checkedSets, ref.sets);
    }

    if (totalPrescribedSets === 0) {
      return null;
    }

    const percent = Math.round((totalCountedSets / totalPrescribedSets) * 100);
    const isAutoFinished = percent === 100;
    const isManualFinished = !!dayLog?.completed;
    const isDone = isAutoFinished || isManualFinished;
    const isStarted = totalCountedSets > 0 || isDone;

    return {
      percent,
      totalCountedSets,
      totalPrescribedSets,
      isDone,
      isAutoFinished,
      isManualFinished,
      isStarted
    };
  }

  /**
   * Week percent = the plain average of the 6 training-day percents (every day weighs the same).
   * Example: days at 100, 100, 100, 50, 0, 0 = 58%.
   * A week is "finished" when all 6 training days are finished (either way).
   * Rest day (Day 4) is not counted anywhere.
   */
  public calculateWeekProgress(weekNo: number, allDays: ProgramDay[], monthData?: MonthData): WeekProgress {
    const trainingDays = allDays.filter(d => d.id !== 'day-4' && d.exercises && d.exercises.length > 0);
    const trainingDayPercents: Record<string, number> = {};

    let sum = 0;
    let allFinished = trainingDays.length > 0;

    for (const day of trainingDays) {
      const key = `w${weekNo}_${day.id}`;
      const dayLog = monthData?.logs?.[key];
      const dp = this.calculateDayProgress(day, dayLog);
      const dayPct = dp ? dp.percent : 0;
      trainingDayPercents[day.id] = dayPct;
      sum += dayPct;
      if (!dp || !dp.isDone) {
        allFinished = false;
      }
    }

    const count = trainingDays.length > 0 ? trainingDays.length : 6;
    const percent = Math.round(sum / count);

    return {
      percent,
      isDone: allFinished,
      trainingDayPercents
    };
  }
}
