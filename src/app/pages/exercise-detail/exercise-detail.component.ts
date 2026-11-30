import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ProgramService } from '../../services/program.service';
import { WorkoutLogService } from '../../services/workout-log.service';
import { Exercise, SetLog } from '../../models';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-exercise-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="max-w-[480px] mx-auto px-4 py-4 pb-28">
      
      <!-- Back Button Header -->
      <div class="flex items-center gap-2 mb-4">
        <button 
          type="button"
          (click)="goBack()" 
          class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white border border-[#E5E7EB] text-[#111827] hover:bg-neutral-50 active:scale-95 transition-all shadow-soft cursor-pointer"
          aria-label="الرجوع">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <h1 class="text-lg font-black text-[#111827] truncate">
          {{ name }}
        </h1>
      </div>

      @if (exercise) {
        
        <!-- 1. Images First: Side-by-side Start & End Position -->
        <div class="grid grid-cols-2 gap-2.5 mb-4">
          <!-- Start position image -->
          <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-[#E5E7EB] relative shadow-soft">
            <img 
              [src]="imgStart" 
              [alt]="name + ' وضع البداية'" 
              (error)="handleImageError($event)"
              loading="eager"
              class="w-full h-full object-cover" />
            <span class="absolute bottom-2 start-2 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
              البداية
            </span>
          </div>

          <!-- End position image -->
          <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-[#E5E7EB] relative shadow-soft">
            <img 
              [src]="imgEnd" 
              [alt]="name + ' وضع النهاية'" 
              (error)="handleImageError($event)"
              loading="eager"
              class="w-full h-full object-cover" />
            <span class="absolute bottom-2 start-2 bg-black/75 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
              النهاية
            </span>
          </div>
        </div>

        <!-- Exercise Info Badges -->
        <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
          <div class="flex flex-wrap items-center gap-1.5 mb-2">
            <span class="px-2.5 py-0.5 rounded-full bg-[#FFF4ED] text-[#F26B1D] border border-[#F26B1D]/20 text-[11px] font-bold">
              {{ exercise.category }}
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-[#6B7280] border border-[#E5E7EB] text-[11px] font-semibold">
              {{ exercise.equipment }}
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-[#6B7280] border border-[#E5E7EB] text-[11px] font-semibold">
              {{ exercise.defaultSets }} × {{ exercise.defaultRepRange }}
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-[#6B7280] border border-[#E5E7EB] text-[11px] font-semibold">
              {{ exercise.defaultRestSec }} ثانية راحة
            </span>
          </div>

          <div class="text-xs text-[#6B7280] flex flex-wrap gap-x-4 gap-y-1">
            <div>
              <strong class="text-[#111827]">العضلة الأساسية:</strong>
              {{ exercise.muscles.primary.join('، ') }}
            </div>
            @if (exercise.muscles.secondary.length > 0) {
              <div>
                <strong class="text-[#111827]">العضلات المساعدة:</strong>
                {{ exercise.muscles.secondary.join('، ') }}
              </div>
            }
          </div>
        </div>

        <!-- 2. "How to do it" (max 5 short steps) -->
        <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
          <h2 class="text-sm font-black text-[#111827] mb-3 flex items-center gap-2">
            <span class="w-6 h-6 rounded-lg bg-[#F26B1D] text-white flex items-center justify-center text-xs font-black">
              1
            </span>
            طريقة الأداء الصحيحة (خطوة بخطوة)
          </h2>

          <div class="space-y-2.5">
            @for (step of steps; track $index; let idx = $index) {
              <div class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-neutral-100 text-[#6B7280] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-[#E5E7EB]">
                  {{ idx + 1 }}
                </span>
                <p class="text-xs text-[#111827] font-medium leading-relaxed">
                  {{ step }}
                </p>
              </div>
            }
          </div>
        </div>

        <!-- 3. Key Tips (2-3 cues) -->
        @if (cues.length > 0) {
          <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
            <h2 class="text-sm font-black text-[#111827] mb-2.5 flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-[#16A34A] text-white flex items-center justify-center text-xs font-black">
                ✓
              </span>
              نصائح وتكنيك الأداء
            </h2>

            <ul class="space-y-1.5">
              @for (cue of cues; track cue) {
                <li class="flex items-start gap-2 text-xs text-[#111827] font-medium leading-relaxed">
                  <span class="text-[#16A34A] font-bold shrink-0 mt-0.5">•</span>
                  <span>{{ cue }}</span>
                </li>
              }
            </ul>
          </div>
        }

        <!-- 4. "Watch video" Button (loads embed only on tap) -->
        <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
          <h2 class="text-sm font-black text-[#111827] mb-2.5">
            فيديو توضيحي للتكنيك
          </h2>

          @if (!isVideoLoaded()) {
            <button 
              type="button"
              (click)="loadVideo()"
              class="w-full min-h-[48px] py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-red-500 fill-current" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
              <span>مشاهدة الفيديو</span>
            </button>
          } @else {
            <div class="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-md">
              @if (safeVideoUrl) {
                <iframe 
                  [src]="safeVideoUrl" 
                  title="فيديو شرح التمرين" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen
                  class="w-full h-full">
                </iframe>
              } @else {
                <div class="w-full h-full flex items-center justify-center p-4 text-center text-xs text-neutral-400">
                  <a [href]="youtubeSearchUrl" target="_blank" rel="noopener noreferrer" class="text-[#F26B1D] font-bold underline">
                    افتح البحث على يوتيوب: {{ exercise.name.ar }} شرح
                  </a>
                </div>
              }
            </div>
          }
        </div>

        <!-- 5. Collapsible "More tips" (mistakes & alternatives) -->
        <details class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft group">
          <summary class="font-bold text-xs text-[#111827] cursor-pointer select-none flex items-center justify-between list-none">
            <span class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#F26B1D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              المزيد من النصائح والأخطاء الشائعة
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#6B7280] group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>

          <div class="mt-3 pt-3 border-t border-[#E5E7EB] space-y-3">
            <!-- Mistakes -->
            <div>
              <h4 class="text-xs font-bold text-red-600 mb-1 flex items-center gap-1">
                ✕ أخطاء شائعة تجنبها
              </h4>
              <ul class="space-y-1">
                @for (mistake of mistakes; track mistake) {
                  <li class="text-xs text-[#6B7280] font-medium leading-relaxed">• {{ mistake }}</li>
                }
              </ul>
            </div>

            <!-- Alternatives -->
            @if (exercise.alternatives.easier || exercise.alternatives.harder) {
              <div>
                <h4 class="text-xs font-bold text-[#111827] mb-1">
                  بدائل التمرين
                </h4>
                <div class="space-y-1 text-xs text-[#6B7280]">
                  @if (exercise.alternatives.easier; as easier) {
                    <div>
                      <strong class="text-[#16A34A]">بديل أسهل:</strong>
                      {{ easier.name }} ({{ easier.note }})
                    </div>
                  }
                  @if (exercise.alternatives.harder; as harder) {
                    <div>
                      <strong class="text-[#F26B1D]">بديل أصعب:</strong>
                      {{ harder.name }} ({{ harder.note }})
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </details>

        <!-- 6. Simple Table(s) of Weights per set for Week 1-4 at the bottom -->
        <div class="space-y-4">
          @for (table of historyTables; track table.dayId) {
            <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-soft">
              <div class="flex items-center justify-between mb-3">
                <h2 class="text-sm font-black text-[#111827]">
                  سجل الأوزان عبر الأسابيع (الأسبوع 1 إلى 4)
                </h2>
                @if (historyTables.length > 1) {
                  <span class="text-xs font-bold text-[#F26B1D] bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200/50">
                    {{ table.dayTitle }}
                  </span>
                } @else if (table.dayTitle !== 'سجل الأوزان عبر الأسابيع') {
                  <span class="text-xs font-bold text-[#16A34A] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/50">
                    {{ table.dayTitle }}
                  </span>
                }
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-xs text-center border-collapse">
                  <thead>
                    <tr class="border-b border-[#E5E7EB] text-[#6B7280] font-bold">
                      <th class="py-2 px-1 text-start">المجموعة</th>
                      <th class="py-2 px-1">أسبوع 1</th>
                      <th class="py-2 px-1">أسبوع 2</th>
                      <th class="py-2 px-1">أسبوع 3</th>
                      <th class="py-2 px-1">أسبوع 4</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (row of table.rows; track row.setNumber) {
                      <tr class="border-b border-[#E5E7EB]/60 hover:bg-neutral-50">
                        <td class="py-2.5 px-1 font-bold text-[#111827] text-start">سيت {{ row.setNumber }}</td>
                        <td class="py-2.5 px-1 font-medium" [class.text-[#16A34A]]="row.w1">{{ formatSet(row.w1) }}</td>
                        <td class="py-2.5 px-1 font-medium" [class.text-[#16A34A]]="row.w2">{{ formatSet(row.w2) }}</td>
                        <td class="py-2.5 px-1 font-medium" [class.text-[#16A34A]]="row.w3">{{ formatSet(row.w3) }}</td>
                        <td class="py-2.5 px-1 font-medium" [class.text-[#16A34A]]="row.w4">{{ formatSet(row.w4) }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </div>
          }
        </div>

      }

    </div>
  `
})
export class ExerciseDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private programService = inject(ProgramService);
  private workoutLog = inject(WorkoutLogService);
  private sanitizer = inject(DomSanitizer);

  public exercise?: Exercise;
  public isVideoLoaded = signal<boolean>(false);
  public safeVideoUrl?: SafeResourceUrl;
  public historyTables: { dayId: string; dayTitle: string; rows: { setNumber: number; w1?: SetLog; w2?: SetLog; w3?: SetLog; w4?: SetLog }[] }[] = [];

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.exercise = this.programService.getExerciseById(id);
      if (this.exercise) {
        this.loadHistory();
      }
    }
  }

  public goBack(): void {
    const from = this.route.snapshot.queryParamMap.get('from');
    const dayId = this.route.snapshot.queryParamMap.get('dayId');
    const week = this.route.snapshot.queryParamMap.get('week');

    if (from === 'workout' || dayId) {
      this.router.navigate(['/workout'], {
        queryParams: {
          dayId: dayId || undefined,
          week: week || undefined,
          scrollEx: this.exercise?.id || undefined
        }
      });
    } else {
      if (typeof window !== 'undefined' && window.history.length > 1) {
        this.location.back();
      } else {
        this.router.navigate(['/exercises']);
      }
    }
  }

  get name(): string {
    return this.exercise ? this.exercise.name.ar : '';
  }

  get imgStart(): string {
    return `/images/exercises/${this.exercise?.id}/0.jpg`;
  }

  get imgEnd(): string {
    return `/images/exercises/${this.exercise?.id}/1.jpg`;
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img && !img.src.includes('fallbacks')) {
      img.src = '/images/fallbacks/exercise-default.svg';
    }
  }

  get steps(): string[] {
    if (!this.exercise) return [];
    return this.exercise.steps.ar.slice(0, 5);
  }

  get cues(): string[] {
    if (!this.exercise) return [];
    return this.exercise.cues.ar.slice(0, 3);
  }

  get mistakes(): string[] {
    if (!this.exercise) return [];
    return this.exercise.mistakes.ar;
  }

  loadVideo(): void {
    this.isVideoLoaded.set(true);
    if (this.exercise?.video?.embedUrl) {
      this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.exercise.video.embedUrl);
    }
  }

  get youtubeSearchUrl(): string {
    const query = encodeURIComponent(`${this.exercise?.name.ar} شرح`);
    return `https://www.youtube.com/results?search_query=${query}`;
  }

  loadHistory(): void {
    if (!this.exercise) return;
    const dayIdParam = this.route.snapshot.queryParamMap.get('dayId');
    const programDays = this.programService.getDaysForExercise(this.exercise.id);

    if (dayIdParam) {
      const targetDay = programDays.find(d => d.id === dayIdParam) || this.programService.getDayById(dayIdParam);
      const dayTitle = targetDay ? `${targetDay.arabicLabel}: ${targetDay.name.ar}` : 'سجل الأوزان عبر الأسابيع';
      this.historyTables = [{
        dayId: dayIdParam,
        dayTitle,
        rows: this.workoutLog.getExerciseFourWeekComparison(dayIdParam, this.exercise.id)
      }];
    } else if (programDays.length > 0) {
      this.historyTables = programDays.map(d => ({
        dayId: d.id,
        dayTitle: `${d.arabicLabel}: ${d.name.ar}`,
        rows: this.workoutLog.getExerciseFourWeekComparison(d.id, this.exercise!.id)
      }));
    } else {
      this.historyTables = [{
        dayId: 'day-1',
        dayTitle: 'سجل الأوزان عبر الأسابيع',
        rows: this.workoutLog.getExerciseFourWeekComparison('day-1', this.exercise.id)
      }];
    }
  }

  formatSet(s?: SetLog): string {
    if (!s || (s.weight === 0 && s.reps === 0)) return '—';
    return `${s.weight}×${s.reps}`;
  }
}
