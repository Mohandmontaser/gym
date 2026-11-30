import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkoutLogService } from '../../services/workout-log.service';

@Component({
  selector: 'app-warmup-checklist',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-3 shadow-soft">
      <div class="flex items-center gap-2 mb-2.5">
        <div class="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 class="text-xs font-bold uppercase tracking-wider text-[#111827]">
          قائمة الإحماء والتسخين
        </h3>
      </div>

      <div class="space-y-2">
        <!-- 1. Light Cardio -->
        <label class="flex items-start gap-3 p-2.5 rounded-xl bg-neutral-50 border border-[#E5E7EB] cursor-pointer select-none active:scale-[0.99] transition-all">
          <input 
            type="checkbox" 
            [checked]="dayLog.warmupCardioDone" 
            (change)="toggleCardio()"
            class="w-5 h-5 mt-0.5 rounded text-[#F26B1D] accent-[#F26B1D] border-[#E5E7EB] cursor-pointer" />
          <div class="flex-1">
            <span class="text-xs font-medium" [class.text-[#111827]]="!dayLog.warmupCardioDone" [class.text-[#6B7280]]="dayLog.warmupCardioDone" [class.line-through]="dayLog.warmupCardioDone">
              5 دقائق كارديو خفيف (تنشيط الدورة الدموية ورفع حرارة الجسم)
            </span>
          </div>
        </label>

        <!-- 2. Progressive Warm-Up Sets -->
        <label class="flex items-start gap-3 p-2.5 rounded-xl bg-neutral-50 border border-[#E5E7EB] cursor-pointer select-none active:scale-[0.99] transition-all">
          <input 
            type="checkbox" 
            [checked]="dayLog.warmupSetsDone" 
            (change)="toggleWarmupSets()"
            class="w-5 h-5 mt-0.5 rounded text-[#F26B1D] accent-[#F26B1D] border-[#E5E7EB] cursor-pointer" />
          <div class="flex-1">
            <span class="text-xs font-medium" [class.text-[#111827]]="!dayLog.warmupSetsDone" [class.text-[#6B7280]]="dayLog.warmupSetsDone" [class.line-through]="dayLog.warmupSetsDone">
              مجموعتان إحماء تدريجي قبل أول تمرين أساسي (50% ثم 70% من وزن التشغيل)
            </span>
          </div>
        </label>
      </div>
    </div>
  `
})
export class WarmupChecklistComponent {
  @Input({ required: true }) weekNo!: number;
  @Input({ required: true }) dayId!: string;

  public logService = inject(WorkoutLogService);

  get dayLog() {
    return this.logService.getDayLog(this.weekNo, this.dayId);
  }

  toggleCardio(): void {
    const current = !!this.dayLog.warmupCardioDone;
    this.logService.updateWarmup(this.weekNo, this.dayId, !current, !!this.dayLog.warmupSetsDone);
  }

  toggleWarmupSets(): void {
    const current = !!this.dayLog.warmupSetsDone;
    this.logService.updateWarmup(this.weekNo, this.dayId, !!this.dayLog.warmupCardioDone, !current);
  }
}
