import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { WorkoutLogService } from '../../services/workout-log.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="max-w-[480px] mx-auto px-4 py-4 pb-28">
      
      <!-- Page Header -->
      <div class="flex items-center gap-2 mb-5">
        <a 
          routerLink="/workout" 
          class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#E5E7EB] text-[#111827] active:scale-95 transition-all shadow-soft"
          aria-label="الرجوع للتمرين">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>
        <h1 class="text-xl font-black text-[#111827] tracking-tight">
          الإعدادات
        </h1>
      </div>

      <!-- Success Notification Toast -->
      @if (noticeMessage()) {
        <div class="mb-4 p-3.5 rounded-2xl bg-[#DCFCE7] border border-[#16A34A]/30 text-[#16A34A] font-bold text-xs flex items-center gap-2 shadow-soft">
          <span>✓</span>
          <span>{{ noticeMessage() }}</span>
        </div>
      }

      <div class="space-y-4">
        
        <!-- ITEM 1: شهر جديد (Start New Month) -->
        <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-soft">
          <div class="flex items-start gap-3 mb-3">
            <div class="w-9 h-9 rounded-xl bg-[#FFF4ED] text-[#F26B1D] border border-[#F26B1D]/20 flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 class="text-sm font-black text-[#111827]">
                شهر جديد
              </h2>
              <p class="text-xs text-[#6B7280] leading-relaxed mt-0.5">
                بدء دورة تدريبية لشهر جديد. يتم أرشفة الشهر الحالي وتصفير السجلات لتبدأ من جديد مع الاحتفاظ بالأوزان المستهدفة.
              </p>
            </div>
          </div>

          <button 
            type="button"
            (click)="showNewMonthConfirm.set(true)"
            class="w-full min-h-[46px] rounded-xl bg-[#F26B1D] hover:bg-[#E05A0C] text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>بدء شهر جديد</span>
          </button>
        </div>

        <!-- ITEM 2: مسح كل البيانات (Reset All Data) -->
        <div class="bg-white border border-red-200/80 rounded-2xl p-4 shadow-soft">
          <div class="flex items-start gap-3 mb-3">
            <div class="w-9 h-9 rounded-xl bg-red-50 text-red-600 border border-red-200/60 flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <div>
              <h2 class="text-sm font-black text-red-600">
                مسح كل البيانات
              </h2>
              <p class="text-xs text-[#6B7280] leading-relaxed mt-0.5">
                حذف شامل لجميع الأوزان والسجلات والمكملات المحفوظة على هذا الجهاز والبدء من الصفر تماماً.
              </p>
            </div>
          </div>

          <button 
            type="button"
            (click)="startResetFlow()"
            class="w-full min-h-[46px] rounded-xl bg-white hover:bg-red-50 text-red-600 border border-red-300 font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
            </svg>
            <span>مسح كل البيانات</span>
          </button>
        </div>

      </div>

      <!-- CONFIRMATION MODAL 1: بدء شهر جديد -->
      @if (showNewMonthConfirm()) {
        <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="w-full max-w-sm bg-white rounded-3xl p-5 border border-[#E5E7EB] shadow-2xl text-center animate-in fade-in zoom-in-95 duration-150">
            <div class="w-12 h-12 rounded-2xl bg-[#FFF4ED] text-[#F26B1D] mx-auto mb-3 flex items-center justify-center border border-[#F26B1D]/20">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 class="text-base font-black text-[#111827] mb-1.5">
              تأكيد بدء شهر جديد؟
            </h3>
            <p class="text-xs text-[#6B7280] leading-relaxed mb-4">
              سيتم تصفير سجلات التمرين الحالية للبدء في الأسبوع الأول من الشهر الجديد.
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button 
                type="button"
                (click)="showNewMonthConfirm.set(false)"
                class="min-h-[44px] py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#111827]">
                إلغاء
              </button>
              <button 
                type="button"
                (click)="confirmNewMonth()"
                class="min-h-[44px] py-2.5 rounded-xl bg-[#F26B1D] hover:bg-[#E05A0C] text-xs font-bold text-white shadow-sm">
                نعم، ابدأ شهر جديد
              </button>
            </div>
          </div>
        </div>
      }

      <!-- CONFIRMATION MODAL 2: مسح كل البيانات (خطوة 1) -->
      @if (resetStep() === 1) {
        <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="w-full max-w-sm bg-white rounded-3xl p-5 border border-red-200 shadow-2xl text-center animate-in fade-in zoom-in-95 duration-150">
            <div class="w-12 h-12 rounded-2xl bg-red-50 text-red-600 mx-auto mb-3 flex items-center justify-center border border-red-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 class="text-base font-black text-red-600 mb-1.5">
              تحذير: الخطوة 1 من 2
            </h3>
            <p class="text-xs text-[#6B7280] leading-relaxed mb-4">
              هل أنت متأكد تماماً من رغبتك في مسح كل البيانات؟ هذه العملية ستحذف كافة التمارين والأوزان المسجلة.
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button 
                type="button"
                (click)="resetStep.set(0)"
                class="min-h-[44px] py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#111827]">
                تراجع
              </button>
              <button 
                type="button"
                (click)="resetStep.set(2)"
                class="min-h-[44px] py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white shadow-sm">
                متابعة للمسح
              </button>
            </div>
          </div>
        </div>
      }

      <!-- CONFIRMATION MODAL 3: مسح كل البيانات (خطوة 2 نهائية) -->
      @if (resetStep() === 2) {
        <div class="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="w-full max-w-sm bg-white rounded-3xl p-5 border-2 border-red-500 shadow-2xl text-center animate-in fade-in zoom-in-95 duration-150">
            <div class="w-12 h-12 rounded-2xl bg-red-100 text-red-700 mx-auto mb-3 flex items-center justify-center border border-red-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
              </svg>
            </div>
            <h3 class="text-base font-black text-red-600 mb-1.5">
              تأكيد نهائي لا رجعة فيه!
            </h3>
            <p class="text-xs text-red-700 font-medium leading-relaxed mb-4">
              اضغط أدناه لمسح الذاكرة بالكامل والبدء من الصفر.
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button 
                type="button"
                (click)="resetStep.set(0)"
                class="min-h-[44px] py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-[#111827]">
                إلغاء
              </button>
              <button 
                type="button"
                (click)="confirmFullReset()"
                class="min-h-[44px] py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-black text-white shadow-sm">
                مسح نهائي الآن
              </button>
            </div>
          </div>
        </div>
      }

    </div>
  `
})
export class SettingsComponent {
  private workoutLog = inject(WorkoutLogService);
  private router = inject(Router);

  public showNewMonthConfirm = signal<boolean>(false);
  public resetStep = signal<number>(0);
  public noticeMessage = signal<string | null>(null);

  confirmNewMonth(): void {
    this.workoutLog.startNewMonth();
    this.showNewMonthConfirm.set(false);
    this.noticeMessage.set('تم بدء شهر جديد بنجاح وتصفير السجلات.');
    setTimeout(() => this.noticeMessage.set(null), 3000);
  }

  startResetFlow(): void {
    this.resetStep.set(1);
  }

  confirmFullReset(): void {
    this.workoutLog.resetAllData();
    this.resetStep.set(0);
    this.noticeMessage.set('تم مسح جميع البيانات وإعادة التعيين بنجاح.');
    setTimeout(() => {
      this.router.navigate(['/workout']);
    }, 1000);
  }
}
