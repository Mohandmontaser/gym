import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimerService } from '../../services/timer.service';

@Component({
  selector: 'app-rest-timer-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (timer.isActive()) {
      <div class="fixed bottom-16 left-0 right-0 z-30 px-3 py-1.5 animate-slide-up pointer-events-none" dir="rtl">
        <div class="max-w-[460px] mx-auto bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-3 shadow-elevated pointer-events-auto">
          
          <!-- Top Row: Exercise Name & Countdown -->
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <div class="flex items-center gap-2 overflow-hidden">
              <span class="relative flex h-2.5 w-2.5 shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F26B1D] opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F26B1D]"></span>
              </span>
              <span class="text-xs font-bold text-[#111827] truncate">
                {{ timer.currentExerciseName() || 'مؤقت الراحة' }}
              </span>
            </div>

            <!-- Digital Countdown -->
            <div class="text-xl font-black font-mono tracking-tight" [class.text-[#F26B1D]]="timer.remainingSeconds() > 5" [class.text-amber-600]="timer.remainingSeconds() <= 5">
              {{ timer.formattedTime() }}
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="w-full bg-[#F3F4F6] h-2 rounded-full overflow-hidden mb-2.5">
            <div 
              class="h-full bg-[#F26B1D] transition-all duration-300 ease-linear rounded-full"
              [style.width.%]="timer.progressPercent()">
            </div>
          </div>

          <!-- Actions Row -->
          <div class="flex items-center justify-between gap-1.5">
            <div class="flex items-center gap-1.5">
              <!-- +30s Button -->
              <button 
                type="button"
                (click)="timer.addSeconds(30)" 
                class="min-h-[40px] px-3 py-1 text-xs font-bold rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111827] border border-[#E5E7EB] active:scale-95 transition-all">
                +30 ثانية
              </button>

              <!-- Pause / Resume Button -->
              <button 
                type="button"
                (click)="togglePause()" 
                class="min-h-[40px] px-3 py-1 text-xs font-bold rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111827] border border-[#E5E7EB] active:scale-95 transition-all flex items-center gap-1">
                @if (timer.isPaused()) {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#F26B1D]" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                  </svg>
                  <span>استئناف</span>
                } @else {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-neutral-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                  <span>إيقاف مؤقت</span>
                }
              </button>
            </div>

            <!-- Skip / Dismiss Button -->
            <button 
              type="button"
              (click)="timer.stopTimer()" 
              class="min-h-[40px] px-3 py-1 text-xs font-bold rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB] active:scale-95 transition-all flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
              <span>تخطي</span>
            </button>
          </div>

        </div>
      </div>
    }
  `,
  styles: [`
    @keyframes slideUp {
      from { transform: translateY(100%); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .animate-slide-up {
      animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  `]
})
export class RestTimerBarComponent {
  public timer = inject(TimerService);

  togglePause(): void {
    if (this.timer.isPaused()) {
      this.timer.resumeTimer();
    } else {
      this.timer.pauseTimer();
    }
  }
}
