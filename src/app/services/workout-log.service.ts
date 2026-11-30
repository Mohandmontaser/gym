import { Injectable, signal, computed, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { MonthData, DayWorkoutLog, ExerciseLog, SetLog, CardioLog } from '../models';

@Injectable({
  providedIn: 'root'
})
export class WorkoutLogService {
  private storage = inject(StorageService);

  private readonly CURRENT_MONTH_KEY = 'active_month';
  private readonly ARCHIVED_MONTHS_KEY = 'archived_months';

  public currentMonth = signal<MonthData>(this.loadOrCreateInitialMonth());
  public selectedWeek = signal<number>(1); // 1, 2, 3, or 4
  public selectedDayId = signal<string | null>(null);
  public archivedMonths = signal<MonthData[]>([]);

  public isCurrentWeekDeload = computed(() => {
    const month = this.currentMonth();
    const week = this.selectedWeek();
    return !!month.deloadWeeks[week];
  });

  constructor() {
    this.loadArchivedMonths();
  }

  private loadOrCreateInitialMonth(): MonthData {
    const saved = this.storage.getItem<MonthData | null>(this.CURRENT_MONTH_KEY, null);
    if (saved && saved.id) {
      if (!saved.deloadWeeks) saved.deloadWeeks = { 1: false, 2: false, 3: false, 4: false };
      if (!saved.logs) saved.logs = {};
      return saved;
    }

    const initial: MonthData = {
      id: `month_${Date.now()}`,
      name: 'الشهر 1',
      startDate: new Date().toISOString(),
      archived: false,
      deloadWeeks: { 1: false, 2: false, 3: false, 4: false },
      logs: {}
    };
    this.storage.setItem(this.CURRENT_MONTH_KEY, initial);
    return initial;
  }

  private loadArchivedMonths(): void {
    const archives = this.storage.getItem<MonthData[]>(this.ARCHIVED_MONTHS_KEY, []);
    this.archivedMonths.set(archives);
  }

  public setWeek(weekNo: number): void {
    if (weekNo >= 1 && weekNo <= 4) {
      this.selectedWeek.set(weekNo);
    }
  }

  public setSelectedDay(dayId: string): void {
    if (dayId) {
      this.selectedDayId.set(dayId);
    }
  }

  public toggleDeload(weekNo: number): void {
    const m = { ...this.currentMonth() };
    m.deloadWeeks = { ...m.deloadWeeks, [weekNo]: !m.deloadWeeks[weekNo] };
    this.saveMonth(m);
  }

  public getLogKey(weekNo: number, dayId: string): string {
    return `w${weekNo}_${dayId}`;
  }

  public getDayLog(weekNo: number, dayId: string): DayWorkoutLog {
    const key = this.getLogKey(weekNo, dayId);
    const month = this.currentMonth();
    if (month.logs[key]) {
      return month.logs[key];
    }
    return {
      completed: false,
      exercises: {}
    };
  }

  public getExerciseLog(weekNo: number, dayId: string, exerciseId: string, defaultSetsCount: number = 3): ExerciseLog {
    const dayLog = this.getDayLog(weekNo, dayId);
    if (dayLog.exercises && dayLog.exercises[exerciseId]) {
      return dayLog.exercises[exerciseId];
    }

    const isDeload = !!this.currentMonth().deloadWeeks[weekNo];
    const targetSetCount = isDeload ? Math.max(1, Math.round(defaultSetsCount * 0.5)) : defaultSetsCount;

    const initialSets: SetLog[] = [];
    for (let i = 1; i <= targetSetCount; i++) {
      initialSets.push({
        setNumber: i,
        weight: 0,
        reps: 0,
        done: false
      });
    }

    return {
      sets: initialSets,
      note: ''
    };
  }

  public saveExerciseLog(weekNo: number, dayId: string, exerciseId: string, exLog: ExerciseLog): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };

    day.exercises = {
      ...day.exercises,
      [exerciseId]: exLog
    };

    m.logs = {
      ...m.logs,
      [key]: day
    };

    this.saveMonth(m);
  }

  public updateSet(weekNo: number, dayId: string, exerciseId: string, setIndex: number, updates: Partial<SetLog>): void {
    const exLog = this.getExerciseLog(weekNo, dayId, exerciseId);
    const sets = [...exLog.sets];
    if (sets[setIndex]) {
      sets[setIndex] = { ...sets[setIndex], ...updates };
      this.saveExerciseLog(weekNo, dayId, exerciseId, { ...exLog, sets });
    }
  }

  public addSet(weekNo: number, dayId: string, exerciseId: string): void {
    const exLog = this.getExerciseLog(weekNo, dayId, exerciseId);
    const sets = [...exLog.sets];
    const prevSet = sets.length > 0 ? sets[sets.length - 1] : null;

    sets.push({
      setNumber: sets.length + 1,
      weight: prevSet ? prevSet.weight : 0,
      reps: prevSet ? prevSet.reps : 0,
      rpe: prevSet ? prevSet.rpe : undefined,
      done: false
    });

    this.saveExerciseLog(weekNo, dayId, exerciseId, { ...exLog, sets });
  }

  public removeSet(weekNo: number, dayId: string, exerciseId: string, setIndex: number): void {
    const exLog = this.getExerciseLog(weekNo, dayId, exerciseId);
    if (exLog.sets.length <= 1) return; // Keep at least 1 set
    const sets = exLog.sets.filter((_, idx) => idx !== setIndex).map((s, idx) => ({ ...s, setNumber: idx + 1 }));
    this.saveExerciseLog(weekNo, dayId, exerciseId, { ...exLog, sets });
  }

  public copyPreviousSet(weekNo: number, dayId: string, exerciseId: string, targetIndex: number): void {
    if (targetIndex <= 0) return;
    const exLog = this.getExerciseLog(weekNo, dayId, exerciseId);
    const prevSet = exLog.sets[targetIndex - 1];
    if (prevSet && exLog.sets[targetIndex]) {
      this.updateSet(weekNo, dayId, exerciseId, targetIndex, {
        weight: prevSet.weight,
        reps: prevSet.reps,
        rpe: prevSet.rpe
      });
    }
  }

  public getLastWeekExerciseLog(currentWeek: number, dayId: string, exerciseId: string): ExerciseLog | null {
    if (currentWeek <= 1) return null;
    const prevWeekNo = currentWeek - 1;
    const prevDayLog = this.getDayLog(prevWeekNo, dayId);
    if (prevDayLog.exercises && prevDayLog.exercises[exerciseId]) {
      return prevDayLog.exercises[exerciseId];
    }
    return null;
  }

  public copyLastWeekExercise(currentWeek: number, dayId: string, exerciseId: string): boolean {
    const lastWeekLog = this.getLastWeekExerciseLog(currentWeek, dayId, exerciseId);
    if (!lastWeekLog || !lastWeekLog.sets || lastWeekLog.sets.length === 0) return false;

    const clonedSets: SetLog[] = lastWeekLog.sets.map(s => ({
      ...s,
      done: false
    }));

    this.saveExerciseLog(currentWeek, dayId, exerciseId, {
      sets: clonedSets,
      note: lastWeekLog.note || ''
    });
    return true;
  }

  public updateWarmup(weekNo: number, dayId: string, cardioDone: boolean, setsDone: boolean): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };
    day.warmupCardioDone = cardioDone;
    day.warmupSetsDone = setsDone;
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public updateCardio(weekNo: number, dayId: string, cardioLog: CardioLog): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };
    day.cardioLog = cardioLog;
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public startWorkout(weekNo: number, dayId: string): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };
    if (!day.startedAt) {
      day.startedAt = new Date().toISOString();
    }
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public markWorkoutFinished(weekNo: number, dayId: string): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };

    const now = new Date();
    day.completed = true;
    day.completedAt = now.toISOString();
    if (day.startedAt) {
      const start = new Date(day.startedAt).getTime();
      const diffMin = Math.max(1, Math.round((now.getTime() - start) / 60000));
      day.durationMinutes = diffMin;
    } else {
      day.durationMinutes = 45;
    }
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public undoWorkoutFinished(weekNo: number, dayId: string): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };

    day.completed = false;
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public toggleWorkoutCompleted(weekNo: number, dayId: string): void {
    const m = { ...this.currentMonth() };
    const key = this.getLogKey(weekNo, dayId);
    const day = m.logs[key] ? { ...m.logs[key] } : { completed: false, exercises: {} };

    const now = new Date();
    day.completed = !day.completed;
    if (day.completed) {
      day.completedAt = now.toISOString();
      if (day.startedAt) {
        const start = new Date(day.startedAt).getTime();
        const diffMin = Math.max(1, Math.round((now.getTime() - start) / 60000));
        day.durationMinutes = diffMin;
      } else {
        day.durationMinutes = 45;
      }
    }
    m.logs = { ...m.logs, [key]: day };
    this.saveMonth(m);
  }

  public isSetPR(exerciseId: string, weight: number, reps: number): boolean {
    if (weight <= 0 || reps <= 0) return false;
    const est1rm = weight * (1 + reps / 30);

    let maxWeight = 0;
    let max1rm = 0;

    const checkLog = (exLog: ExerciseLog) => {
      for (const s of exLog.sets) {
        if (s.weight > maxWeight) maxWeight = s.weight;
        const s1rm = s.weight * (1 + s.reps / 30);
        if (s1rm > max1rm) max1rm = s1rm;
      }
    };

    for (const dayLog of Object.values(this.currentMonth().logs)) {
      if (dayLog.exercises && dayLog.exercises[exerciseId]) {
        checkLog(dayLog.exercises[exerciseId]);
      }
    }

    for (const archive of this.archivedMonths()) {
      for (const dayLog of Object.values(archive.logs)) {
        if (dayLog.exercises && dayLog.exercises[exerciseId]) {
          checkLog(dayLog.exercises[exerciseId]);
        }
      }
    }

    return weight >= maxWeight && est1rm >= max1rm;
  }

  public getExerciseFourWeekComparison(dayId: string, exerciseId: string): { setNumber: number; w1?: SetLog; w2?: SetLog; w3?: SetLog; w4?: SetLog }[] {
    const w1Log = this.getExerciseLog(1, dayId, exerciseId);
    const w2Log = this.getExerciseLog(2, dayId, exerciseId);
    const w3Log = this.getExerciseLog(3, dayId, exerciseId);
    const w4Log = this.getExerciseLog(4, dayId, exerciseId);

    const maxSets = Math.max(
      w1Log.sets.length,
      w2Log.sets.length,
      w3Log.sets.length,
      w4Log.sets.length,
      3
    );

    const rows: { setNumber: number; w1?: SetLog; w2?: SetLog; w3?: SetLog; w4?: SetLog }[] = [];
    for (let i = 0; i < maxSets; i++) {
      rows.push({
        setNumber: i + 1,
        w1: w1Log.sets[i] && w1Log.sets[i].reps > 0 ? w1Log.sets[i] : undefined,
        w2: w2Log.sets[i] && w2Log.sets[i].reps > 0 ? w2Log.sets[i] : undefined,
        w3: w3Log.sets[i] && w3Log.sets[i].reps > 0 ? w3Log.sets[i] : undefined,
        w4: w4Log.sets[i] && w4Log.sets[i].reps > 0 ? w4Log.sets[i] : undefined
      });
    }
    return rows;
  }

  public getFourWeekComparison(exerciseId: string, dayId?: string): { setNumber: number; w1?: SetLog; w2?: SetLog; w3?: SetLog; w4?: SetLog }[] {
    if (dayId) {
      return this.getExerciseFourWeekComparison(dayId, exerciseId);
    }
    const days = ['day-1', 'day-2', 'day-3', 'day-5', 'day-6', 'day-7'];
    for (const d of days) {
      const res = this.getExerciseFourWeekComparison(d, exerciseId);
      if (res.some(r => r.w1 || r.w2 || r.w3 || r.w4)) {
        return res;
      }
    }
    return this.getExerciseFourWeekComparison(days[0], exerciseId);
  }

  /**
   * "شهر جديد": Clears current month logs after confirmation
   */
  public startNewMonth(): void {
    const current = this.currentMonth();
    current.archived = true;

    const archives = [current, ...this.archivedMonths()];
    this.archivedMonths.set(archives);
    this.storage.setItem(this.ARCHIVED_MONTHS_KEY, archives);

    const monthNum = archives.length + 1;
    const newMonth: MonthData = {
      id: `month_${Date.now()}`,
      name: `الشهر ${monthNum}`,
      startDate: new Date().toISOString(),
      archived: false,
      deloadWeeks: { 1: false, 2: false, 3: false, 4: false },
      logs: {}
    };

    this.saveMonth(newMonth);
    this.selectedWeek.set(1);
  }

  /**
   * "مسح كل البيانات": Full reset
   */
  public resetAllData(): void {
    this.storage.clearAll();
    const blankMonth: MonthData = {
      id: `month_${Date.now()}`,
      name: 'الشهر 1',
      startDate: new Date().toISOString(),
      archived: false,
      deloadWeeks: { 1: false, 2: false, 3: false, 4: false },
      logs: {}
    };
    this.currentMonth.set(blankMonth);
    this.archivedMonths.set([]);
    this.selectedWeek.set(1);
    this.storage.setItem(this.CURRENT_MONTH_KEY, blankMonth);
  }

  public saveMonth(m: MonthData): void {
    this.currentMonth.set(m);
    this.storage.setItemDebounced(this.CURRENT_MONTH_KEY, m, 100);
  }
}
