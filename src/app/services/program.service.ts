import { Injectable } from '@angular/core';
import { Exercise, ProgramDay, MuscleGroup, SetLog } from '../models';
import { EXERCISES_DATA } from '../data/exercises.data';
import { PROGRAM_DAYS } from '../data/program.data';

export interface ProgressionResult {
  shouldProgress: boolean;
  suggestedIncrement: number; // kg
  messageKey: string;
  reason?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProgramService {
  private readonly exercises = EXERCISES_DATA;
  private readonly days = PROGRAM_DAYS;

  public getAllExercises(): Exercise[] {
    return this.exercises;
  }

  public getExerciseById(id: string): Exercise | undefined {
    return this.exercises.find(e => e.id === id);
  }

  public getAllProgramDays(): ProgramDay[] {
    return this.days;
  }

  public getProgramDayById(id: string): ProgramDay | undefined {
    return this.days.find(d => d.id === id);
  }

  public getDayById(id: string): ProgramDay | undefined {
    return this.getProgramDayById(id);
  }

  public getDaysForExercise(exerciseId: string): ProgramDay[] {
    return this.days.filter(d => d.exercises.some(e => e.exerciseId === exerciseId));
  }

  /**
   * Parse the top of a rep range string (e.g. '5-8' -> 8, '8-10' -> 10, '12-15' -> 15, '45-60 s' -> 60)
   */
  public parseTopRep(repRange: string): number {
    if (!repRange) return 8;
    const clean = repRange.replace(/[^0-9-]/g, '');
    const parts = clean.split('-');
    if (parts.length >= 2) {
      const top = parseInt(parts[1], 10);
      if (!isNaN(top)) return top;
    }
    const single = parseInt(parts[0], 10);
    return isNaN(single) ? 8 : single;
  }

  /**
   * Check if a muscle category is considered lower body (+5 kg) or upper body (+2.5 kg)
   */
  public isLowerBodyExercise(exercise: Exercise): boolean {
    const lowerGroups: MuscleGroup[] = ['quads', 'hamstrings', 'glutes', 'calves'];
    if (lowerGroups.includes(exercise.category)) return true;
    return exercise.muscles.primary.some(m => lowerGroups.includes(m));
  }

  /**
   * Progression logic requirement:
   * If all sets hit the top of the rep range last week, suggest:
   * +2.5 kg (upper body) / +5 kg (lower body).
   */
  public calculateProgression(exercise: Exercise, previousSets?: SetLog[], prescribedRepRange?: string): ProgressionResult {
    if (!previousSets || previousSets.length === 0) {
      return {
        shouldProgress: false,
        suggestedIncrement: 0,
        messageKey: 'حافظ على الوزن والتركيز'
      };
    }

    const repRange = prescribedRepRange || exercise.defaultRepRange;
    const topRep = this.parseTopRep(repRange);

    const validSets = previousSets.filter(s => s.reps > 0);
    if (validSets.length === 0) {
      return {
        shouldProgress: false,
        suggestedIncrement: 0,
        messageKey: 'حافظ على الوزن والتركيز'
      };
    }

    const allHitTop = validSets.every(s => s.reps >= topRep);
    if (allHitTop) {
      const isLower = this.isLowerBodyExercise(exercise);
      const inc = isLower ? 5 : 2.5;
      return {
        shouldProgress: true,
        suggestedIncrement: inc,
        messageKey: `زود +${inc} كجم الأسبوع ده!`
      };
    }

    return {
      shouldProgress: false,
      suggestedIncrement: 0,
      messageKey: 'حافظ على نفس الوزن وحاول تقفل التكرارات'
    };
  }
}
