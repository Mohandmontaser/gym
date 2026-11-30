import { Component, Input, OnInit, inject, signal, computed, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Exercise, SetLog, ExerciseLog } from '../../models';
import { WorkoutLogService } from '../../services/workout-log.service';
import { WorkoutProgressService } from '../../services/workout-progress.service';

@Component({
  selector: 'app-exercise-card-logger',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div 
      [id]="'ex-' + exercise.id"
      class="bg-white border rounded-2xl mb-3 shadow-soft overflow-hidden transition-all scroll-mt-20"
      [class.border-[#16A34A]]="isDone()"
      [class.bg-[#F0FDF4]/30]="isDone()"
      [class.border-[#E5E7EB]]="!isDone()">
      
      <!-- Card Header: Tap to expand/collapse sets -->
      <div 
        (click)="isExpanded.set(!isExpanded())"
        class="p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none hover:bg-neutral-50/70 transition-colors">
        
        <div class="flex items-center gap-3 min-w-0">
          <!-- Thumbnail with fallback -->
          <div class="relative shrink-0">
            <img 
              [src]="thumbnailUrl" 
              [alt]="exerciseName" 
              (error)="handleImageError($event)"
              loading="lazy"
              class="w-12 h-12 rounded-xl object-cover bg-neutral-100 border shrink-0"
              [class.border-[#16A34A]]="isDone()"
              [class.border-[#E5E7EB]]="!isDone()" />
            @if (isDone()) {
              <div class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center text-[10px] shadow-sm font-bold">
                ✓
              </div>
            }
          </div>

          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <h3 class="font-bold text-sm text-[#111827] truncate">
                {{ exerciseName }}
              </h3>
            </div>
            
            <p class="text-xs text-[#6B7280] font-medium mt-0.5 flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-[#111827]">{{ targetSetsCount }} × {{ repRange }}</span>
              <span>•</span>
              <span>{{ restSec }} ثانية راحة</span>
              <span>•</span>
              <!-- Sets Progress Display: e.g. "3/4" or "✓ 4/4 تم" -->
              <span 
                class="font-extrabold px-1.5 py-0.5 rounded text-[11px]"
                [class.text-[#16A34A]]="isDone()"
                [class.bg-[#DCFCE7]]="isDone()"
                [class.text-[#F26B1D]]="!isDone() && checkedCount() > 0"
                [class.bg-[#FFF4ED]]="!isDone() && checkedCount() > 0"
                [class.text-[#6B7280]]="checkedCount() === 0">
                @if (isDone()) {
                  <span>{{ checkedCount() }}/{{ targetSetsCount }} تم ✓</span>
                } @else {
                  <span>{{ checkedCount() }}/{{ targetSetsCount }}</span>
                }
              </span>
            </p>
          </div>
        </div>

        <!-- Right Side: Info Button & Expansion Chevron -->
        <div class="flex items-center gap-1.5 shrink-0" (click)="$event.stopPropagation()">
          <!-- Info Button (opens exercise page) -->
          <a 
            [routerLink]="['/exercise', exercise.id]" 
            [queryParams]="{ dayId: dayId, week: weekNo, from: 'workout' }"
            class="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-neutral-100 border border-[#E5E7EB] active:scale-95 transition-all"
            title="شرح التمرين"
            aria-label="شرح التمرين">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-[#F26B1D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </a>

          <!-- Expand / Collapse Chevron Button -->
          <button 
            type="button"
            (click)="isExpanded.set(!isExpanded()); $event.stopPropagation()"
            class="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-neutral-100 active:scale-95 transition-all"
            aria-label="عرض المجموعات">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              class="w-5 h-5 transition-transform duration-200" 
              [class.rotate-180]="isExpanded()"
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

      </div>

      <!-- Expanded Sets Section -->
      @if (isExpanded()) {
        <div class="px-3 pb-3 pt-1 border-t border-[#E5E7EB] bg-neutral-50/40">
          
          <div class="space-y-2.5 my-2">
            @for (set of sets(); track $index; let idx = $index) {
              <div 
                class="bg-white border rounded-xl p-2.5 transition-all"
                [class.border-[#16A34A]]="set.done"
                [class.bg-[#DCFCE7]/20]="set.done"
                [class.border-[#E5E7EB]]="!set.done">
                
                <div class="flex items-center justify-between gap-2">
                  <!-- Set number indicator -->
                  <div class="w-8 text-center shrink-0">
                    <span class="text-xs font-black" [class.text-[#16A34A]]="set.done" [class.text-[#6B7280]]="!set.done">
                      سيت {{ idx + 1 }}
                    </span>
                  </div>

                  <!-- Weight Stepper (±2.5 kg) -->
                  <div class="flex-1 flex items-center bg-neutral-50 rounded-lg border border-[#E5E7EB] p-0.5">
                    <button 
                      type="button"
                      (click)="stepWeight(idx, -2.5)" 
                      class="min-h-[44px] min-w-[36px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] active:scale-90 font-black text-lg select-none"
                      aria-label="تقليل الوزن">
                      −
                    </button>
                    <div class="flex-1 text-center">
                      <input 
                        type="number" 
                        step="0.5" 
                        inputmode="decimal"
                        [(ngModel)]="set.weight" 
                        (change)="saveSets()" 
                        class="w-full bg-transparent text-center font-bold text-sm text-[#111827] focus:outline-none" />
                      <span class="text-[10px] text-[#6B7280] font-semibold block -mt-1 leading-none">كجم</span>
                    </div>
                    <button 
                      type="button"
                      (click)="stepWeight(idx, 2.5)" 
                      class="min-h-[44px] min-w-[36px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] active:scale-90 font-black text-lg select-none"
                      aria-label="زيادة الوزن">
                      +
                    </button>
                  </div>

                  <!-- Reps Stepper (±1 rep) -->
                  <div class="flex-1 flex items-center bg-neutral-50 rounded-lg border border-[#E5E7EB] p-0.5">
                    <button 
                      type="button"
                      (click)="stepReps(idx, -1)" 
                      class="min-h-[44px] min-w-[36px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] active:scale-90 font-black text-lg select-none"
                      aria-label="تقليل التكرارات">
                      −
                    </button>
                    <div class="flex-1 text-center">
                      <input 
                        type="number" 
                        step="1" 
                        inputmode="numeric"
                        [(ngModel)]="set.reps" 
                        (change)="saveSets()" 
                        class="w-full bg-transparent text-center font-bold text-sm text-[#111827] focus:outline-none" />
                      <span class="text-[10px] text-[#6B7280] font-semibold block -mt-1 leading-none">تكرار</span>
                    </div>
                    <button 
                      type="button"
                      (click)="stepReps(idx, 1)" 
                      class="min-h-[44px] min-w-[36px] flex items-center justify-center text-[#6B7280] hover:text-[#111827] active:scale-90 font-black text-lg select-none"
                      aria-label="زيادة التكرارات">
                      +
                    </button>
                  </div>

                  <!-- Big Check Button (Toggles done & triggers Rest Timer) -->
                  <button 
                    type="button"
                    (click)="toggleSetDone(idx)" 
                    class="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center shrink-0 active:scale-95 transition-all shadow-sm"
                    [class.bg-[#16A34A]]="set.done"
                    [class.text-white]="set.done"
                    [class.bg-neutral-100]="!set.done"
                    [class.text-[#9CA3AF]]="!set.done"
                    [class.border]="!set.done"
                    [class.border-[#E5E7EB]]="!set.done"
                    aria-label="تحديد المجموعة كمنتهية">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </button>
                </div>

                <!-- Last Week Reference Text -->
                <div class="mt-1.5 flex items-center justify-between text-[11px] text-[#6B7280] px-1">
                  <span>
                    الأسبوع اللي فات: 
                    <strong class="text-[#111827]">{{ getLastWeekText(idx) }}</strong>
                  </span>

                  @if (sets().length > 1) {
                    <button 
                      type="button"
                      (click)="removeSet(idx)"
                      class="text-neutral-400 hover:text-red-600 transition-colors py-0.5 px-1.5 text-[10px] font-semibold"
                      aria-label="حذف المجموعة">
                      ✕
                    </button>
                  }
                </div>

              </div>
            }
          </div>

          <!-- + Add Set Button -->
          <div class="mt-2.5 flex items-center justify-between">
            <button 
              type="button"
              (click)="addNewSet()" 
              class="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-neutral-100 text-xs font-bold text-[#F26B1D] border border-[#F26B1D]/30 flex items-center gap-1.5 active:scale-95 transition-all shadow-soft">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clip-rule="evenodd" />
              </svg>
              <span>+ إضافة سيت (مجموعة)</span>
            </button>
          </div>

        </div>
      }

    </div>
  `
})
export class ExerciseCardLoggerComponent implements OnInit {
  @Input({ required: true }) exercise!: Exercise;
  @Input({ required: true }) weekNo: number = 1;
  @Input({ required: true }) dayId: string = '';
  @Input() targetSetsCount: number = 3;
  @Input() repRange: string = '8-10';
  @Input() restSec: number = 90;
  @Output() changed = new EventEmitter<void>();

  private workoutLog = inject(WorkoutLogService);
  private route = inject(ActivatedRoute);
  private progressService = inject(WorkoutProgressService);

  public isExpanded = signal<boolean>(false);
  public sets = signal<SetLog[]>([]);
  public lastWeekSets = signal<SetLog[]>([]);

  public checkedCount = computed(() => {
    return this.sets().filter(s => s.done).length;
  });

  public isDone = computed(() => {
    const prog = this.progressService.calculateExerciseProgress(this.checkedCount(), this.targetSetsCount);
    return prog.isDone;
  });

  ngOnInit(): void {
    this.loadData();
    const scrollEx = this.route.snapshot.queryParamMap.get('scrollEx');
    if (scrollEx && scrollEx === this.exercise.id) {
      this.isExpanded.set(true);
    }
  }

  get exerciseName(): string {
    return this.exercise.name.ar;
  }

  get thumbnailUrl(): string {
    return `/images/exercises/${this.exercise.id}/0.jpg`;
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img && !img.src.includes('fallbacks')) {
      img.src = '/images/fallbacks/exercise-default.svg';
    }
  }

  private loadData(): void {
    const lastWeekLog = this.workoutLog.getLastWeekExerciseLog(this.weekNo, this.dayId, this.exercise.id);
    if (lastWeekLog && lastWeekLog.sets) {
      this.lastWeekSets.set(lastWeekLog.sets);
    } else {
      this.lastWeekSets.set([]);
    }

    const exLog = this.workoutLog.getExerciseLog(this.weekNo, this.dayId, this.exercise.id, this.targetSetsCount);
    const sets = exLog.sets && exLog.sets.length > 0 ? [...exLog.sets] : [];

    if (this.lastWeekSets().length > 0) {
      for (let i = 0; i < sets.length; i++) {
        if (sets[i].weight === 0 && sets[i].reps === 0 && this.lastWeekSets()[i]) {
          sets[i].weight = this.lastWeekSets()[i].weight;
          sets[i].reps = this.lastWeekSets()[i].reps;
        }
      }
    }

    this.sets.set(sets);
  }

  public getLastWeekText(idx: number): string {
    const prev = this.lastWeekSets()[idx];
    if (prev && (prev.weight > 0 || prev.reps > 0)) {
      return `${prev.weight} كجم × ${prev.reps}`;
    }
    return '—';
  }

  public stepWeight(idx: number, delta: number): void {
    const current = [...this.sets()];
    if (current[idx]) {
      const nextWeight = Math.max(0, Math.round((current[idx].weight + delta) * 10) / 10);
      current[idx] = { ...current[idx], weight: nextWeight };
      this.sets.set(current);
      this.saveSets();
    }
  }

  public stepReps(idx: number, delta: number): void {
    const current = [...this.sets()];
    if (current[idx]) {
      const nextReps = Math.max(0, current[idx].reps + delta);
      current[idx] = { ...current[idx], reps: nextReps };
      this.sets.set(current);
      this.saveSets();
    }
  }

  public toggleSetDone(idx: number): void {
    const current = [...this.sets()];
    if (current[idx]) {
      const nextDone = !current[idx].done;
      current[idx] = { ...current[idx], done: nextDone };
      this.sets.set(current);
      this.saveSets();
    }
  }

  public addNewSet(): void {
    const current = [...this.sets()];
    const last = current.length > 0 ? current[current.length - 1] : null;
    current.push({
      setNumber: current.length + 1,
      weight: last ? last.weight : 20,
      reps: last ? last.reps : 10,
      done: false
    });
    this.sets.set(current);
    this.saveSets();
  }

  public removeSet(idx: number): void {
    if (this.sets().length <= 1) return;
    const current = this.sets().filter((_, i) => i !== idx).map((s, i) => ({ ...s, setNumber: i + 1 }));
    this.sets.set(current);
    this.saveSets();
  }

  public saveSets(): void {
    const exLog: ExerciseLog = {
      sets: this.sets(),
      note: ''
    };
    this.workoutLog.saveExerciseLog(this.weekNo, this.dayId, this.exercise.id, exLog);
    this.changed.emit();
  }
}
