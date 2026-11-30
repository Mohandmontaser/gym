import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../../services/storage.service';
import { RECIPES_DATA } from '../../data/recipes.data';
import { SUPPLEMENTS_DATA } from '../../data/supplements.data';
import { Recipe, Supplement } from '../../models';

@Component({
  selector: 'app-nutrition',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-[480px] mx-auto px-4 py-4 pb-28">
      
      <!-- 1. Small Targets Card at Top -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-[#F26B1D] uppercase tracking-wider flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-[#F26B1D]"></span>
            الأهداف اليومية
          </span>
          <button 
            type="button"
            (click)="showEditTargets = !showEditTargets"
            class="min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#111827] border border-[#E5E7EB] active:scale-95 transition-all">
            {{ showEditTargets ? 'إغلاق' : 'تعديل الأهداف' }}
          </button>
        </div>

        @if (!showEditTargets) {
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="p-2.5 rounded-xl bg-neutral-50 border border-[#E5E7EB]">
              <span class="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block">
                السعرات
              </span>
              <div class="text-base font-black text-[#111827] mt-0.5">
                {{ targets.calories }}
              </div>
              <span class="text-[10px] text-[#6B7280] font-medium">سعرة</span>
            </div>

            <div class="p-2.5 rounded-xl bg-[#FFF4ED] border border-[#F26B1D]/20">
              <span class="text-[10px] font-bold text-[#F26B1D] uppercase tracking-wider block">
                البروتين
              </span>
              <div class="text-base font-black text-[#F26B1D] mt-0.5">
                {{ targets.protein }} جم
              </div>
              <span class="text-[10px] text-[#F26B1D]/80 font-medium">هدف 140 جم</span>
            </div>

            <div class="p-2.5 rounded-xl bg-neutral-50 border border-[#E5E7EB]">
              <span class="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block">
                الماء
              </span>
              <div class="text-base font-black text-[#111827] mt-0.5">
                {{ targets.waterLiters }} لتر
              </div>
              <span class="text-[10px] text-[#6B7280] font-medium">يومياً</span>
            </div>
          </div>
        } @else {
          <!-- Edit Targets Form -->
          <div class="space-y-3 pt-1">
            <div class="grid grid-cols-3 gap-2">
              <div>
                <label class="block text-[10px] font-bold text-[#6B7280] uppercase mb-1">السعرات (kcal)</label>
                <input 
                  type="number" 
                  [(ngModel)]="targets.calories" 
                  class="w-full min-h-[44px] px-2 py-1 text-center font-bold text-sm bg-neutral-50 border border-[#E5E7EB] rounded-xl text-[#111827]" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-[#6B7280] uppercase mb-1">البروتين (جم)</label>
                <input 
                  type="number" 
                  [(ngModel)]="targets.protein" 
                  class="w-full min-h-[44px] px-2 py-1 text-center font-bold text-sm bg-neutral-50 border border-[#E5E7EB] rounded-xl text-[#111827]" />
              </div>
              <div>
                <label class="block text-[10px] font-bold text-[#6B7280] uppercase mb-1">الماء (لتر)</label>
                <input 
                  type="number" 
                  step="0.5" 
                  [(ngModel)]="targets.waterLiters" 
                  class="w-full min-h-[44px] px-2 py-1 text-center font-bold text-sm bg-neutral-50 border border-[#E5E7EB] rounded-xl text-[#111827]" />
              </div>
            </div>
            <button 
              type="button" 
              (click)="saveTargets()"
              class="w-full min-h-[44px] rounded-xl bg-[#F26B1D] text-white font-bold text-xs shadow-sm active:scale-95 transition-all">
              حفظ الأهداف
            </button>
          </div>
        }
      </div>

      <!-- 2. BIG CARD 1: WHEY RECIPES -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-lg bg-[#FFF4ED] text-[#F26B1D] flex items-center justify-center border border-[#F26B1D]/20">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 class="text-sm font-black text-[#111827]">
              وصفات الواي بروتين
            </h2>
          </div>
          <span class="text-xs font-bold text-[#6B7280]">6 وصفات محسوبة</span>
        </div>

        <div class="space-y-3">
          @for (recipe of recipes; track recipe.id) {
            <div class="border border-[#E5E7EB] rounded-2xl overflow-hidden bg-neutral-50/50 transition-all">
              
              <!-- Recipe Header: Image + Basic Info -->
              <div 
                (click)="toggleRecipe(recipe.id)"
                class="p-3 flex items-start gap-3 cursor-pointer select-none hover:bg-neutral-100/60 transition-colors">
                
                <img 
                  [src]="'/images/recipes/' + recipe.id + '.jpg'" 
                  [alt]="recipe.name.ar"
                  (error)="handleRecipeImgError($event)"
                  loading="lazy"
                  class="w-16 h-16 rounded-xl object-cover bg-neutral-100 border border-[#E5E7EB] shrink-0" />

                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-1">
                    <h3 class="font-bold text-xs text-[#111827] truncate">
                      {{ recipe.name.ar }}
                    </h3>
                    <span class="text-[10px] font-black text-[#F26B1D] bg-[#FFF4ED] px-1.5 py-0.5 rounded border border-[#F26B1D]/20 shrink-0">
                      {{ recipe.protein }} جم بروتين
                    </span>
                  </div>

                  <p class="text-[11px] text-[#6B7280] line-clamp-1 mt-0.5">
                    {{ recipe.description.ar }}
                  </p>

                  <!-- Quick Macro Pills -->
                  <div class="flex items-center gap-2 mt-1 text-[10px] text-[#6B7280] font-semibold">
                    <span>{{ recipe.calories }} سعرة</span>
                    <span>•</span>
                    <span>{{ recipe.carbs }}g كارب</span>
                    <span>•</span>
                    <span>{{ recipe.fat }}g دهون</span>
                    <span>•</span>
                    <span>{{ recipe.prepTimeMin }} دقيقة</span>
                  </div>
                </div>

              </div>

              <!-- Expanded Recipe Content -->
              @if (expandedRecipeId() === recipe.id) {
                <div class="p-3.5 bg-white border-t border-[#E5E7EB] space-y-3">
                  
                  <!-- Ingredients -->
                  <div>
                    <h4 class="text-xs font-bold text-[#111827] mb-1.5 flex items-center gap-1.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#F26B1D]"></span>
                      المكونات
                    </h4>
                    <ul class="space-y-1">
                      @for (ing of recipe.ingredients.ar; track ing) {
                        <li class="text-xs text-[#6B7280] font-medium leading-relaxed">• {{ ing }}</li>
                      }
                    </ul>
                  </div>

                  <!-- Preparation Steps -->
                  <div>
                    <h4 class="text-xs font-bold text-[#111827] mb-1.5 flex items-center gap-1.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>
                      طريقة التحضير
                    </h4>
                    <ol class="space-y-1.5">
                      @for (step of recipe.steps.ar; track $index; let idx = $index) {
                        <li class="text-xs text-[#111827] font-medium leading-relaxed flex items-start gap-2">
                          <span class="w-4 h-4 rounded-full bg-neutral-100 text-[#6B7280] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {{ idx + 1 }}
                          </span>
                          <span>{{ step }}</span>
                        </li>
                      }
                    </ol>
                  </div>

                  <!-- Watch Video Button -->
                  <div class="pt-1">
                    <a 
                      [href]="getYoutubeRecipeLink(recipe)"
                      target="_blank" 
                      rel="noopener noreferrer"
                      class="min-h-[44px] w-full py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-red-500 fill-current" viewBox="0 0 24 24">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                      </svg>
                      <span>مشاهدة فيديو الوصفة على يوتيوب</span>
                    </a>
                  </div>

                </div>
              }

            </div>
          }
        </div>
      </div>

      <!-- 3. BIG CARD 2: SUPPLEMENTS GUIDE & DAILY CHECKLIST -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 mb-4 shadow-soft">
        <div class="flex items-center gap-2 mb-3">
          <div class="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 class="text-sm font-black text-[#111827]">
            دليل المكملات الغذائية
          </h2>
        </div>

        <!-- Daily Supplement Checklist -->
        <div class="mb-4 p-3 bg-neutral-50 border border-[#E5E7EB] rounded-xl">
          <h3 class="text-xs font-black text-[#111827] mb-2">
            قائمة المكملات اليومية ({{ todayDateString }})
          </h3>

          <div class="space-y-2">
            @for (supp of supplements; track supp.id) {
              <label class="flex items-center justify-between p-2 rounded-lg bg-white border border-[#E5E7EB] cursor-pointer select-none active:scale-[0.99] transition-all">
                <div class="flex items-center gap-2.5">
                  <input 
                    type="checkbox" 
                    [checked]="isSuppTaken(supp.id)" 
                    (change)="toggleSupp(supp.id)"
                    class="w-5 h-5 rounded text-[#16A34A] accent-[#16A34A] border-[#E5E7EB] cursor-pointer" />
                  <div>
                    <span class="text-xs font-bold text-[#111827]">
                      {{ supp.name.ar }}
                    </span>
                    <span class="text-[10px] text-[#6B7280] block">
                      {{ supp.dose.ar }}
                    </span>
                  </div>
                </div>
                <span class="text-[10px] font-bold" [class.text-[#16A34A]]="isSuppTaken(supp.id)" [class.text-[#9CA3AF]]="!isSuppTaken(supp.id)">
                  {{ isSuppTaken(supp.id) ? 'تم أخذها ✓' : 'في الانتظار' }}
                </span>
              </label>
            }
          </div>
        </div>

        <!-- Dosage & Timing Guide Accordions -->
        <div class="space-y-2">
          @for (supp of supplements; track supp.id) {
            <details class="border border-[#E5E7EB] rounded-xl p-3 bg-white group">
              <summary class="text-xs font-bold text-[#111827] cursor-pointer select-none flex items-center justify-between list-none">
                <span>{{ supp.name.ar }} — الجرعة والتوقيت</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#6B7280] group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div class="mt-2 pt-2 border-t border-[#E5E7EB] space-y-1.5 text-xs text-[#6B7280]">
                <div><strong class="text-[#111827]">الجرعة:</strong> {{ supp.dose.ar }}</div>
                <div><strong class="text-[#111827]">الميعاد:</strong> {{ supp.timing.ar }}</div>
                @if (supp.howToTake?.ar) {
                  <div><strong class="text-[#111827]">طريقة الاستخدام:</strong> {{ supp.howToTake?.ar }}</div>
                }
                @if (supp.warnings?.ar) {
                  <div class="text-[11px] text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200/50 mt-1">
                    <strong>تنبيه:</strong> {{ supp.warnings?.ar }}
                  </div>
                }
              </div>
            </details>
          }
        </div>
      </div>

      <!-- 4. BIG CARD 3: SAMPLE DAY OF EATING (~2350 KCAL / 140G PROTEIN) -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-soft">
        <div class="flex items-center gap-2 mb-3">
          <div class="w-7 h-7 rounded-lg bg-orange-50 text-[#F26B1D] flex items-center justify-center border border-orange-200/60">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h2 class="text-sm font-black text-[#111827]">
              نموذج يوم كامل للتغذية
            </h2>
            <p class="text-[10px] text-[#6B7280]">
              خطة وجبات مثالية لوزن 70 كجم (بناء عضل وحرق دهون)
            </p>
          </div>
        </div>

        <div class="space-y-3">
          @for (meal of sampleMeals; track meal.name) {
            <div class="p-3 bg-neutral-50 border border-[#E5E7EB] rounded-xl">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-xs font-bold text-[#111827] flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-[#F26B1D]"></span>
                  {{ meal.name }}
                </span>
                <span class="text-[11px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full border border-[#16A34A]/20">
                  {{ meal.protein }} جم بروتين • {{ meal.calories }} سعرة
                </span>
              </div>
              <p class="text-xs text-[#6B7280] leading-relaxed">
                {{ meal.description }}
              </p>
            </div>
          }
        </div>

      </div>

    </div>
  `
})
export class NutritionComponent implements OnInit {
  private storage = inject(StorageService);

  public showEditTargets = false;
  public expandedRecipeId = signal<string | null>(null);

  public targets = {
    calories: 2350,
    protein: 140,
    waterLiters: 3.5
  };

  public readonly recipes: Recipe[] = RECIPES_DATA;
  public readonly supplements: Supplement[] = SUPPLEMENTS_DATA;

  public supplementChecklist: Record<string, boolean> = {};

  public readonly sampleMeals = [
    {
      name: 'الوجبة 1: الفطار (قبل التمرين)',
      calories: 520,
      protein: 35,
      description: '3 بيضات كاملة + 2 بياض بيض + 80 جم شوفان مع حليب قليل الدسم وموزة وملعقة عسل.'
    },
    {
      name: 'الوجبة 2: سناك بعد التمرين',
      calories: 380,
      protein: 36,
      description: 'سكوب واي بروتين مع ماء بارد + تفاحة أو موزة + 30 جم لوز نيء.'
    },
    {
      name: 'الوجبة 3: الغداء الرئيسي',
      calories: 750,
      protein: 48,
      description: '200 جم صدور دجاج مشوية + 250 جم أرز بسمتي مسلوق + طبق سلطة خضراء بزيت زيتون وخضار سوتيه.'
    },
    {
      name: 'الوجبة 4: العشاء الخفيف',
      calories: 450,
      protein: 35,
      description: '200 جم جبنة قريش مع حبة بركة وخيار وزيت زيتون + 2 شريحة توست بني + شاي أخضر.'
    }
  ];

  ngOnInit(): void {
    const savedTargets = this.storage.getItem('nutrition_targets', null as any);
    if (savedTargets) {
      this.targets = { ...this.targets, ...savedTargets };
    }

    const key = `supp_checklist_${this.todayDateString}`;
    const rawChecklist = this.storage.getItem<Record<string, boolean>>(key, {});
    // Cleanly and safely ignore obsolete keys without losing other valid checks
    const validIds = new Set(this.supplements.map(s => s.id));
    this.supplementChecklist = {};
    for (const [k, v] of Object.entries(rawChecklist || {})) {
      if (validIds.has(k)) {
        this.supplementChecklist[k] = Boolean(v);
      }
    }
  }

  get todayDateString(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  saveTargets(): void {
    this.storage.setItem('nutrition_targets', this.targets);
    this.showEditTargets = false;
  }

  toggleRecipe(id: string): void {
    if (this.expandedRecipeId() === id) {
      this.expandedRecipeId.set(null);
    } else {
      this.expandedRecipeId.set(id);
    }
  }

  handleRecipeImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img && !img.src.includes('fallbacks')) {
      img.src = '/images/fallbacks/recipe-default.svg';
    }
  }

  getYoutubeRecipeLink(recipe: Recipe): string {
    const query = encodeURIComponent(`${recipe.name.ar} طريقة التحضير`);
    return `https://www.youtube.com/results?search_query=${query}`;
  }

  isSuppTaken(id: string): boolean {
    return !!this.supplementChecklist[id];
  }

  toggleSupp(id: string): void {
    this.supplementChecklist[id] = !this.supplementChecklist[id];
    const key = `supp_checklist_${this.todayDateString}`;
    this.storage.setItem(key, this.supplementChecklist);
  }
}
