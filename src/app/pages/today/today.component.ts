import { Component, OnInit, inject, signal, computed, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ProgramService } from '../../services/program.service';
import { WorkoutLogService } from '../../services/workout-log.service';
import { WorkoutProgressService, DayProgress, WeekProgress } from '../../services/workout-progress.service';
import { ProgramDay, Exercise } from '../../models';
import { WarmupChecklistComponent } from '../../components/warmup-checklist/warmup-checklist.component';
import { ExerciseCardLoggerComponent } from '../../components/exercise-card-logger/exercise-card-logger.component';
import { CardioLoggerComponent } from '../../components/cardio-logger/cardio-logger.component';

interface WeekTab {
  weekNo: number;
  ordinal: string; // 'الأول', 'الثاني', 'الثالث', 'الرابع'
}

interface DayItem {
  id: string;
  dayNumber: number;
  ordinal: string; // 'الأول' ... 'السابع'
  workoutName: string; // 'Push 1', 'Pull 1', etc.
  isRest: boolean;
}

@Component({
  selector: 'app-today',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    WarmupChecklistComponent,
    ExerciseCardLoggerComponent,
    CardioLoggerComponent
  ],
  template: `
    <div class="max-w-[480px] mx-auto px-4 py-4 pb-28">

      <!-- Toast Notification for Finishing / Actions -->
      @if (toastMessage()) {
        <div class="fixed top-16 left-1/2 -translate-x-1/2 z-50 animate-fade-in pointer-events-none max-w-[90vw]">
          <div class="bg-[#111827] text-white px-4 py-2.5 rounded-2xl shadow-elevated border border-neutral-700 text-xs font-black flex items-center gap-2">
            <span class="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
            <span>{{ toastMessage() }}</span>
          </div>
        </div>
      }

      <!-- 1. WEEK SELECTOR (4 equal-width cards in one row, no horizontal scrolling) -->
      <div class="mb-4">
        <div class="grid grid-cols-4 gap-2">
          @for (w of weeksList; track w.weekNo) {
            @let wp = getWeekProgress(w.weekNo);
            <button 
              type="button"
              (click)="selectWeek(w.weekNo)"
              class="min-h-[84px] p-3 rounded-2xl border flex flex-col items-center justify-between text-center select-none transition-all duration-200 active:scale-95"
              [class.ring-2]="selectedWeek() === w.weekNo"
              [class.ring-[#111827]]="selectedWeek() === w.weekNo"
              [class.border-[#111827]]="selectedWeek() === w.weekNo"
              [class.bg-[#16A34A]]="wp.isDone"
              [class.text-white]="wp.isDone"
              [class.border-[#16A34A]]="wp.isDone && selectedWeek() !== w.weekNo"
              [class.bg-white]="!wp.isDone"
              [class.border-[#E5E7EB]]="!wp.isDone && selectedWeek() !== w.weekNo">
              
              <!-- Stack: Muted 'الأسبوع' + Large Bold 'الأول' -->
              <div class="flex flex-col items-center leading-tight">
                <span class="text-[10px] font-bold leading-none mb-0.5" [class.text-white/80]="wp.isDone" [class.text-[#6B7280]]="!wp.isDone">
                  الأسبوع
                </span>
                <span class="text-xs font-black leading-tight" [class.text-white]="wp.isDone" [class.text-[#111827]]="!wp.isDone">
                  {{ w.ordinal }}
                </span>
              </div>

              <!-- Percent and Done Badge -->
              <div class="my-1 flex items-center justify-center gap-1">
                @if (wp.isDone) {
                  <div class="flex items-center gap-0.5 text-[11px] font-black text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/>
                    </svg>
                    <span>{{ wp.percent }}%</span>
                  </div>
                } @else {
                  <span class="text-xs font-black" [class.text-[#F26B1D]]="wp.percent > 0" [class.text-[#6B7280]]="wp.percent === 0">
                    {{ wp.percent }}%
                  </span>
                }
              </div>

              <!-- Thin 4px Progress Bar at Bottom of Card -->
              <div class="w-full h-1 bg-neutral-200/60 rounded-full overflow-hidden">
                <div 
                  class="h-full rounded-full transition-all duration-300"
                  [class.bg-white]="wp.isDone"
                  [class.bg-[#F26B1D]]="!wp.isDone && wp.percent > 0"
                  [class.bg-neutral-300]="!wp.isDone && wp.percent === 0"
                  [style.width.%]="wp.percent">
                </div>
              </div>
            </button>
          }
        </div>
      </div>

      <!-- 2. DAY SELECTOR (Horizontally scrollable strip of 7 cards with snap scrolling) -->
      <div id="days-strip-container" class="mb-4 -mx-4 px-4 overflow-x-auto scrollbar-none snap-x snap-mandatory flex gap-2 py-1">
        @for (d of daysList; track d.id) {
          @let dp = getDayProgressById(d.id);
          <button 
            type="button"
            [id]="'day-pill-' + d.id"
            (click)="selectDay(d.id)"
            class="w-[84px] min-w-[84px] h-[112px] p-2 rounded-2xl border flex flex-col items-center justify-between text-center shrink-0 snap-center select-none transition-all duration-200 active:scale-95 relative"
            [class.ring-2]="currentDayId() === d.id"
            [class.ring-[#111827]]="currentDayId() === d.id"
            [class.border-[#111827]]="currentDayId() === d.id"
            [class.bg-[#16A34A]]="dp?.isDone"
            [class.text-white]="dp?.isDone"
            [class.border-[#16A34A]]="dp?.isDone && currentDayId() !== d.id"
            [class.bg-white]="!dp?.isDone && !d.isRest"
            [class.border-[#F26B1D]]="!dp?.isDone && !d.isRest && dp && dp.percent > 0 && currentDayId() !== d.id"
            [class.border-[#E5E7EB]]="!dp?.isDone && (!dp || dp.percent === 0) && !d.isRest && currentDayId() !== d.id"
            [class.bg-neutral-100]="d.isRest && currentDayId() !== d.id"
            [class.text-[#6B7280]]="d.isRest && currentDayId() !== d.id"
            [class.border-neutral-200]="d.isRest && currentDayId() !== d.id">
            
            <!-- Stack: Muted 'اليوم' + Large Bold Ordinal 'الأول' -->
            <div class="flex flex-col items-center leading-tight">
              <span class="text-[10px] font-bold leading-none mb-0.5" [class.text-white/80]="dp?.isDone" [class.text-[#6B7280]]="!dp?.isDone">
                اليوم
              </span>
              <span class="text-xs font-black leading-tight" [class.text-white]="dp?.isDone" [class.text-[#111827]]="!dp?.isDone && !d.isRest" [class.text-[#4B5563]]="d.isRest">
                {{ d.ordinal }}
              </span>
            </div>

            <!-- Small Workout Name -->
            <div class="text-[11px] font-bold truncate max-w-full" [class.text-white/95]="dp?.isDone" [class.text-[#F26B1D]]="!dp?.isDone && dp && dp.percent > 0" [class.text-[#6B7280]]="!dp?.isDone && (!dp || dp.percent === 0)">
              {{ d.workoutName }}
            </div>

            <!-- Bottom: Circular Progress Ring / Status -->
            <div class="flex items-center justify-center">
              @if (d.isRest) {
                <!-- Rest Day Bed Icon -->
                <div class="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-[#6B7280]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>
                  </svg>
                </div>
              } @else if (dp?.isDone) {
                <!-- Finished State (Keeps real percent shown + Check icon) -->
                <div class="w-8 h-8 rounded-full bg-white/20 flex flex-col items-center justify-center text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span class="text-[8px] font-black -mt-0.5 leading-none">{{ dp?.percent }}%</span>
                </div>
              } @else {
                <!-- In Progress or Not Started Circular Ring -->
                <div class="relative w-8 h-8 flex items-center justify-center">
                  <svg class="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                    <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="2.5" fill="none" class="text-neutral-200" />
                    <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="2.5" fill="none"
                      stroke-linecap="round"
                      [style.stroke-dasharray]="75.4"
                      [style.stroke-dashoffset]="getCircleDashOffset(dp?.percent || 0)"
                      class="transition-all duration-300 stroke-current text-[#F26B1D]" />
                  </svg>
                  <span class="text-[9px] font-black absolute inset-0 flex items-center justify-center" [class.text-[#F26B1D]]="dp && dp.percent > 0" [class.text-[#9CA3AF]]="!dp || dp.percent === 0">
                    {{ dp ? dp.percent : 0 }}%
                  </span>
                </div>
              }
            </div>

            <!-- Small Underline Indicator for Selected Day -->
            @if (currentDayId() === d.id) {
              <div class="w-3 h-0.5 rounded-full absolute -bottom-1 bg-[#111827]"></div>
            }
          </button>
        }
      </div>

      <!-- 3. ONE-LINE SUMMARY FOR THE SELECTED DAY WITH LARGER PROGRESS BAR -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-3.5 mb-4 shadow-soft">
        @let dp = currentDayProgress();
        <div class="flex items-center justify-between text-xs font-black mb-1.5">
          <div class="flex items-center gap-2 text-[#111827]">
            <span class="w-2 h-2 rounded-full" 
              [class.bg-[#16A34A]]="dp?.isDone" 
              [class.bg-[#F26B1D]]="!dp?.isDone && dp && dp.percent > 0" 
              [class.bg-neutral-300]="!dp || dp.percent === 0">
            </span>
            <span>{{ daySummaryTitle }}</span>
          </div>

          @if (currentDayId() !== 'day-4') {
            <span class="font-black" [class.text-[#16A34A]]="dp?.isDone" [class.text-[#F26B1D]]="!dp?.isDone && dp && dp.percent > 0" [class.text-[#6B7280]]="!dp || dp.percent === 0">
              {{ dp ? dp.percent : 0 }}%
            </span>
          } @else {
            <span class="text-[#6B7280] font-bold">راحة واستشفاء</span>
          }
        </div>

        @if (currentDayId() !== 'day-4') {
          <div class="w-full h-2 bg-neutral-100 rounded-full overflow-hidden border border-[#E5E7EB]">
            <div 
              class="h-full transition-all duration-300 rounded-full"
              [class.bg-[#16A34A]]="dp?.isDone"
              [class.bg-[#F26B1D]]="!dp?.isDone"
              [style.width.%]="dp?.percent || 0">
            </div>
          </div>
        } @else {
          <p class="text-[11px] text-[#6B7280] leading-relaxed">
            استشفاء نشط — اتمشى 30-45 دقيقة (8-10 آلاف خطوة)، واشرب 3 لتر ماء وحقق هدف الـ 140 جرام بروتين.
          </p>
        }
      </div>

      <!-- 4. CONTENT AREA -->
      @if (currentDayId() === 'day-4') {
        <!-- Friendly Rest Day Card -->
        <div class="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center shadow-soft">
          <div class="w-16 h-16 rounded-2xl bg-neutral-100 text-[#6B7280] mx-auto mb-3 flex items-center justify-center border border-[#E5E7EB]">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-[#6B7280]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>
            </svg>
          </div>

          <h2 class="text-lg font-black text-[#111827] mb-1.5">
            يوم راحة واستشفاء
          </h2>

          <p class="text-sm font-bold text-[#F26B1D] mb-3">
            اتمشى 30-45 دقيقة (8-10 آلاف خطوة)
          </p>

          <p class="text-xs text-[#6B7280] leading-relaxed max-w-xs mx-auto">
            العضلات بتبني وتكبر في وقت الراحة! اشرب 3 لتر ماء، وحقق هدف الـ 140 جرام بروتين، ونام 7-8 ساعات متواصلين للاستشفاء الكامل للجهاز العصبي والمفاصل.
          </p>
        </div>
      } @else {
        <!-- Training Day Content -->

        <!-- Warm-up Checklist Card -->
        <app-warmup-checklist 
          [weekNo]="selectedWeek()" 
          [dayId]="currentDayId()" />

        <!-- Exercise Cards -->
        <div class="space-y-1 mb-4">
          @for (ref of currentDayExercises; track ref.exerciseId) {
            @if (getExercise(ref.exerciseId); as ex) {
              <app-exercise-card-logger 
                [exercise]="ex"
                [weekNo]="selectedWeek()"
                [dayId]="currentDayId()"
                [targetSetsCount]="ref.sets"
                [repRange]="ref.repRange"
                [restSec]="ref.restSec"
                (changed)="onSetChanged()" />
            }
          }
        </div>

        <!-- Cardio Checklist Card -->
        @if (currentDay?.cardio; as cardioInfo) {
          <app-cardio-logger 
            [weekNo]="selectedWeek()"
            [dayId]="currentDayId()"
            [prescribedType]="cardioInfo.type"
            [prescribedNotes]="cardioInfo.notes" />
        }

        <!-- 5. FINISH WORKOUT BUTTON & UNDO BANNER -->
        <div class="pt-2">
          @let dp = currentDayProgress();
          @if (dp?.isManualFinished || (dp?.isDone && dp && dp.percent < 100)) {
            <!-- Finished Manually with <100%: Show status card + Undo button -->
            <div class="bg-white border border-[#16A34A]/40 rounded-2xl p-4 shadow-soft flex items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold text-sm shrink-0">
                  ✓
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-black text-[#111827] truncate">
                    تم حفظ التمرين بنسبة {{ dp?.percent }}% ✓
                  </div>
                  <div class="text-[10px] text-[#6B7280] truncate">
                    لو حابب تكمل تمرين، اضغط تراجع وسجّل عادي
                  </div>
                </div>
              </div>

              <button 
                type="button"
                (click)="undoWorkout()"
                class="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-black text-[#111827] active:scale-95 transition-all border border-[#E5E7EB] shrink-0">
                تراجع ↺
              </button>
            </div>
          } @else {
            <!-- Finish Workout Button (ALWAYS enabled once at least 1 set is checked) -->
            <button 
              type="button"
              (click)="finishWorkout()"
              [disabled]="!canFinish()"
              class="w-full min-h-[52px] py-3.5 px-6 rounded-2xl font-black text-sm tracking-wide shadow-card flex items-center justify-center gap-2 active:scale-95 transition-all select-none"
              [class.bg-[#16A34A]]="canFinish()"
              [class.hover:bg-[#15803D]]="canFinish()"
              [class.text-white]="canFinish()"
              [class.bg-neutral-200]="!canFinish()"
              [class.text-[#9CA3AF]]="!canFinish()"
              [class.cursor-not-allowed]="!canFinish()">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>
                @if (canFinish()) {
                  خلّصت التمرين ✓ ({{ dp?.percent }}%)
                } @else {
                  سجّل مجموعة واحدة على الأقل لإنهاء التمرين
                }
              </span>
            </button>
          }
        </div>
      }

    </div>
  `
})
export class TodayComponent implements OnInit, AfterViewInit {
  private programService = inject(ProgramService);
  private workoutLog = inject(WorkoutLogService);
  private progressService = inject(WorkoutProgressService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public readonly weeksList: WeekTab[] = [
    { weekNo: 1, ordinal: 'الأول' },
    { weekNo: 2, ordinal: 'الثاني' },
    { weekNo: 3, ordinal: 'الثالث' },
    { weekNo: 4, ordinal: 'الرابع' }
  ];

  public readonly daysList: DayItem[] = [
    { id: 'day-1', dayNumber: 1, ordinal: 'الأول', workoutName: 'Push 1', isRest: false },
    { id: 'day-2', dayNumber: 2, ordinal: 'الثاني', workoutName: 'Pull 1', isRest: false },
    { id: 'day-3', dayNumber: 3, ordinal: 'الثالث', workoutName: 'Legs 1', isRest: false },
    { id: 'day-4', dayNumber: 4, ordinal: 'الرابع', workoutName: 'راحة', isRest: true },
    { id: 'day-5', dayNumber: 5, ordinal: 'الخامس', workoutName: 'Push 2', isRest: false },
    { id: 'day-6', dayNumber: 6, ordinal: 'السادس', workoutName: 'Pull 2', isRest: false },
    { id: 'day-7', dayNumber: 7, ordinal: 'السابع', workoutName: 'Legs 2', isRest: false }
  ];

  public selectedWeek = signal<number>(1);
  public currentDayId = signal<string>('day-1');
  public refreshKey = signal<number>(0);

  public toastMessage = signal<string | null>(null);
  private toastTimer: any;

  public readonly allDays = this.programService.getAllProgramDays();

  ngOnInit(): void {
    const queryParamMap = this.route.snapshot.queryParamMap;
    const paramDayId = queryParamMap.get('dayId');
    const paramWeek = queryParamMap.get('week');

    if (paramWeek) {
      const w = Number(paramWeek);
      if (w >= 1 && w <= 4) {
        this.selectedWeek.set(w);
        this.workoutLog.setWeek(w);
      }
    } else {
      this.selectedWeek.set(this.workoutLog.selectedWeek());
    }

    if (paramDayId) {
      this.currentDayId.set(paramDayId);
      this.workoutLog.setSelectedDay(paramDayId);
    } else if (this.workoutLog.selectedDayId()) {
      this.currentDayId.set(this.workoutLog.selectedDayId()!);
    } else {
      // Auto-select Week 1 and the first day that is not finished yet
      const unfinishedDay = this.allDays.find(d => {
        if (d.id === 'day-4') return false;
        const dp = this.getDayProgress(d);
        return !dp || !dp.isDone;
      });

      const defaultDay = unfinishedDay ? unfinishedDay.id : 'day-1';
      this.currentDayId.set(defaultDay);
      this.workoutLog.setSelectedDay(defaultDay);
    }

    // Subscribe to queryParamMap changes for in-app navigation/back-forward transitions
    this.route.queryParamMap.subscribe(params => {
      const qDayId = params.get('dayId');
      const qWeek = params.get('week');
      const scrollEx = params.get('scrollEx');

      if (qWeek) {
        const w = Number(qWeek);
        if (w >= 1 && w <= 4 && w !== this.selectedWeek()) {
          this.selectedWeek.set(w);
          this.workoutLog.setWeek(w);
          this.refreshKey.update(v => v + 1);
        }
      }

      if (qDayId && qDayId !== this.currentDayId()) {
        this.currentDayId.set(qDayId);
        this.workoutLog.setSelectedDay(qDayId);
        this.refreshKey.update(v => v + 1);
        this.scrollToSelectedDay(qDayId);
      }

      if (scrollEx && typeof document !== 'undefined') {
        this.scrollToExerciseCard(scrollEx);
      }
    });
  }

  ngAfterViewInit(): void {
    this.scrollToSelectedDay(this.currentDayId());

    const scrollEx = this.route.snapshot.queryParamMap.get('scrollEx');
    if (scrollEx && typeof document !== 'undefined') {
      this.scrollToExerciseCard(scrollEx);
    }
  }

  private scrollToExerciseCard(exerciseId: string): void {
    if (typeof document === 'undefined') return;

    setTimeout(() => {
      const el = document.getElementById('ex-' + exerciseId);
      if (el) {
        const headerOffset = 65;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });

        el.classList.add('ring-2', 'ring-[#F26B1D]', 'ring-offset-2');
        setTimeout(() => {
          el.classList.remove('ring-2', 'ring-[#F26B1D]', 'ring-offset-2');
        }, 1800);
      }
    }, 150);
  }

  public selectWeek(w: number): void {
    this.selectedWeek.set(w);
    this.workoutLog.setWeek(w);
    this.refreshKey.update(v => v + 1);
    this.scrollToSelectedDay(this.currentDayId());
  }

  public selectDay(dayId: string): void {
    this.currentDayId.set(dayId);
    this.workoutLog.setSelectedDay(dayId);
    this.refreshKey.update(v => v + 1);
    this.scrollToSelectedDay(dayId);
  }

  private scrollToSelectedDay(dayId: string): void {
    if (typeof document !== 'undefined') {
      setTimeout(() => {
        const container = document.getElementById('days-strip-container');
        const pill = document.getElementById('day-pill-' + dayId);
        if (container && pill) {
          const pillOffset = pill.offsetLeft;
          const pillWidth = pill.offsetWidth;
          const containerWidth = container.offsetWidth;
          container.scrollTo({
            left: pillOffset - (containerWidth / 2) + (pillWidth / 2),
            behavior: 'smooth'
          });
        }
      }, 50);
    }
  }

  public onSetChanged(): void {
    this.refreshKey.update(v => v + 1);
  }

  public getCircleDashOffset(percent: number): number {
    const circumference = 75.4;
    const clamped = Math.min(100, Math.max(0, percent));
    return circumference - (clamped / 100) * circumference;
  }

  public getDayProgress(day: ProgramDay): DayProgress | null {
    this.refreshKey();
    const dayLog = this.workoutLog.getDayLog(this.selectedWeek(), day.id);
    return this.progressService.calculateDayProgress(day, dayLog);
  }

  public getDayProgressById(dayId: string): DayProgress | null {
    const day = this.programService.getDayById(dayId);
    if (!day) return null;
    return this.getDayProgress(day);
  }

  public getWeekProgress(weekNo: number): WeekProgress {
    this.refreshKey();
    const month = this.workoutLog.currentMonth();
    return this.progressService.calculateWeekProgress(weekNo, this.allDays, month);
  }

  public currentDayProgress = computed(() => {
    this.refreshKey();
    const day = this.currentDay;
    if (!day) return null;
    const dayLog = this.workoutLog.getDayLog(this.selectedWeek(), day.id);
    return this.progressService.calculateDayProgress(day, dayLog);
  });

  get currentDay(): ProgramDay | undefined {
    return this.programService.getDayById(this.currentDayId());
  }

  get currentDayExercises() {
    return this.currentDay?.exercises || [];
  }

  get daySummaryTitle(): string {
    const item = this.daysList.find(d => d.id === this.currentDayId());
    if (!item) return '';
    return `اليوم ${item.ordinal}: ${item.workoutName}`;
  }

  getExercise(id: string): Exercise | undefined {
    return this.programService.getExerciseById(id);
  }

  public canFinish(): boolean {
    const dp = this.currentDayProgress();
    return !!dp && dp.totalCountedSets > 0;
  }

  public finishWorkout(): void {
    const dp = this.currentDayProgress();
    if (dp && dp.totalCountedSets > 0) {
      this.workoutLog.markWorkoutFinished(this.selectedWeek(), this.currentDayId());
      this.refreshKey.update(v => v + 1);
      this.showToast(`تم حفظ التمرين - ${dp.percent}%`);
    }
  }

  public undoWorkout(): void {
    this.workoutLog.undoWorkoutFinished(this.selectedWeek(), this.currentDayId());
    this.refreshKey.update(v => v + 1);
    this.showToast('تم التراجع وإعادة فتح التمرين للتسجيل');
  }

  private showToast(msg: string): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastMessage.set(msg);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3500);
  }
}
