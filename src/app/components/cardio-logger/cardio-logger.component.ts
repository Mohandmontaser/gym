import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkoutLogService } from '../../services/workout-log.service';
import { CardioLog } from '../../models';

@Component({
  selector: 'app-cardio-logger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
      <div class="flex items-center justify-between mb-2.5">
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 border border-sky-200/60 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-[#111827]">
            تسجيل الكارديو
          </h3>
        </div>

        <label class="flex items-center gap-2 cursor-pointer select-none">
          <input 
            type="checkbox" 
            [(ngModel)]="cardio.completed" 
            (ngModelChange)="saveCardio()"
            class="w-5 h-5 rounded text-[#16A34A] accent-[#16A34A] border-[#E5E7EB] cursor-pointer" />
          <span class="text-xs font-bold" [class.text-[#16A34A]]="cardio.completed" [class.text-[#6B7280]]="!cardio.completed">
            تم الإنجاز ✓
          </span>
        </label>
      </div>

      <!-- Prescribed Cardio Hint / Preset -->
      @if (prescribedType) {
        <div class="mb-3 px-3 py-2 rounded-xl bg-neutral-50 border border-[#E5E7EB] text-xs">
          <div class="font-bold text-[#111827]">{{ prescribedType }}</div>
          @if (prescribedNotes) {
            <div class="text-[11px] text-[#6B7280] mt-0.5">{{ prescribedNotes }}</div>
          }
        </div>
      }

      <div class="grid grid-cols-2 gap-2">
        <!-- Duration (min) -->
        <div>
          <label class="block text-[10px] uppercase font-bold text-[#6B7280] mb-1">
            المدة (دقائق)
          </label>
          <input 
            type="number" 
            inputmode="numeric"
            min="0"
            [(ngModel)]="cardio.durationMin"
            (ngModelChange)="saveCardio()"
            placeholder="30"
            class="w-full min-h-[44px] px-3 py-2 rounded-xl bg-neutral-50 border border-[#E5E7EB] text-sm font-bold text-[#111827] focus:outline-none focus:border-[#F26B1D]" />
        </div>

        <!-- Distance (km) -->
        <div>
          <label class="block text-[10px] uppercase font-bold text-[#6B7280] mb-1">
            المسافة (كم)
          </label>
          <input 
            type="number" 
            step="0.1" 
            inputmode="decimal"
            min="0"
            [(ngModel)]="cardio.distanceKm"
            (ngModelChange)="saveCardio()"
            placeholder="3.5"
            class="w-full min-h-[44px] px-3 py-2 rounded-xl bg-neutral-50 border border-[#E5E7EB] text-sm font-bold text-[#111827] focus:outline-none focus:border-[#F26B1D]" />
        </div>
      </div>
    </div>
  `
})
export class CardioLoggerComponent {
  @Input({ required: true }) weekNo!: number;
  @Input({ required: true }) dayId!: string;
  @Input() prescribedType?: string;
  @Input() prescribedNotes?: string;

  private logService = inject(WorkoutLogService);

  get cardio(): CardioLog {
    const day = this.logService.getDayLog(this.weekNo, this.dayId);
    return day.cardioLog || {
      completed: false,
      type: this.prescribedType || 'كارديو خفيف LISS',
      durationMin: 30,
      distanceKm: 0
    };
  }

  saveCardio(): void {
    this.logService.updateCardio(this.weekNo, this.dayId, this.cardio);
  }
}
