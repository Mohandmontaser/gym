import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProgramService } from '../../services/program.service';
import { Exercise, MuscleGroup } from '../../models';

interface MuscleChip {
  id: MuscleGroup | 'all';
  labelAr: string;
}

@Component({
  selector: 'app-exercise-library',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="max-w-[480px] mx-auto px-4 py-4 pb-28">
      
      <!-- 1. Search Box -->
      <div class="relative mb-3">
        <input 
          type="text"
          [(ngModel)]="searchQuery"
          placeholder="ابحث عن أي تمرين أو عضلة..."
          class="w-full min-h-[46px] ps-10 pe-10 bg-white border border-[#E5E7EB] rounded-2xl text-xs font-bold text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F26B1D] focus:outline-none focus:ring-1 focus:ring-[#F26B1D] shadow-soft transition-all" />
        
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#9CA3AF] absolute start-3.5 top-3.5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>

        @if (searchQuery) {
          <button 
            type="button"
            (click)="searchQuery = ''"
            class="min-h-[44px] min-w-[44px] flex items-center justify-center absolute end-0 top-0 text-[#9CA3AF] hover:text-[#111827]"
            aria-label="مسح البحث">
            ✕
          </button>
        }
      </div>

      <!-- 2. Horizontally Scrollable Muscle Chips (Nothing else) -->
      <div class="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-none">
        @for (chip of muscleChips; track chip.id) {
          <button 
            type="button"
            (click)="selectedMuscle.set(chip.id)"
            class="min-h-[44px] px-3.5 py-1.5 rounded-xl border text-xs font-bold shrink-0 transition-all active:scale-95 select-none"
            [class.bg-[#F26B1D]]="selectedMuscle() === chip.id"
            [class.text-white]="selectedMuscle() === chip.id"
            [class.border-[#F26B1D]]="selectedMuscle() === chip.id"
            [class.shadow-sm]="selectedMuscle() === chip.id"
            [class.bg-white]="selectedMuscle() !== chip.id"
            [class.text-[#6B7280]]="selectedMuscle() !== chip.id"
            [class.border-[#E5E7EB]]="selectedMuscle() !== chip.id"
            [class.hover:text-[#111827]]="selectedMuscle() !== chip.id">
            {{ chip.labelAr }}
          </button>
        }
      </div>

      <!-- Exercise List -->
      <div class="space-y-2">
        @for (ex of filteredExercises(); track ex.id) {
          <a 
            [routerLink]="['/exercise', ex.id]"
            class="p-3 bg-white border border-[#E5E7EB] hover:border-[#F26B1D]/40 rounded-2xl flex items-center justify-between gap-3 shadow-soft active:scale-[0.99] transition-all group">
            
            <div class="flex items-center gap-3 min-w-0">
              <img 
                [src]="'/images/exercises/' + ex.id + '/0.jpg'" 
                [alt]="ex.name.ar" 
                (error)="handleImageError($event)"
                loading="lazy"
                class="w-12 h-12 rounded-xl object-cover bg-neutral-100 border border-[#E5E7EB] shrink-0" />

              <div class="min-w-0">
                <h3 class="font-bold text-xs text-[#111827] group-hover:text-[#F26B1D] transition-colors truncate">
                  {{ ex.name.ar }}
                </h3>
                <p class="text-[11px] text-[#6B7280] font-medium mt-0.5 truncate">
                  <span class="font-bold text-[#111827]">{{ getCategoryLabel(ex.category) }}</span>
                  <span> • </span>
                  <span>{{ ex.defaultSets }} × {{ ex.defaultRepRange }}</span>
                  <span> • </span>
                  <span>{{ ex.defaultRestSec }} ثانية راحة</span>
                </p>
              </div>
            </div>

            <div class="text-[#9CA3AF] group-hover:text-[#F26B1D] shrink-0 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </div>

          </a>
        } @empty {
          <div class="p-8 text-center bg-white border border-[#E5E7EB] rounded-2xl">
            <p class="text-xs font-bold text-[#6B7280]">مفيش تمارين مطابقة لبحثك</p>
          </div>
        }
      </div>

    </div>
  `
})
export class ExerciseLibraryComponent {
  private programService = inject(ProgramService);

  public searchQuery = '';
  public selectedMuscle = signal<MuscleGroup | 'all'>('all');

  public readonly muscleChips: MuscleChip[] = [
    { id: 'all', labelAr: 'الكل' },
    { id: 'chest', labelAr: 'الصدر' },
    { id: 'back', labelAr: 'الظهر' },
    { id: 'shoulders', labelAr: 'الأكتاف' },
    { id: 'biceps', labelAr: 'بايسبس' },
    { id: 'triceps', labelAr: 'ترايسبس' },
    { id: 'forearms', labelAr: 'الساعد' },
    { id: 'abs', labelAr: 'البطن' },
    { id: 'quads', labelAr: 'فخذ أمامي' },
    { id: 'hamstrings', labelAr: 'فخذ خلفي' },
    { id: 'glutes', labelAr: 'أرداف' },
    { id: 'calves', labelAr: 'سمانة' }
  ];

  public allExercises = signal<Exercise[]>(this.programService.getAllExercises());

  public filteredExercises = computed(() => {
    const list = this.allExercises();
    const query = this.searchQuery.trim().toLowerCase();
    const muscle = this.selectedMuscle();

    return list.filter(ex => {
      // Muscle filter
      if (muscle !== 'all') {
        const matchesCat = ex.category === muscle;
        const matchesPri = ex.muscles.primary.includes(muscle);
        if (!matchesCat && !matchesPri) return false;
      }

      // Search query filter (matches Arabic name or category)
      if (query) {
        const nameAr = ex.name.ar.toLowerCase();
        const cat = ex.category.toLowerCase();
        if (!nameAr.includes(query) && !cat.includes(query)) {
          return false;
        }
      }

      return true;
    });
  });

  public getCategoryLabel(cat: MuscleGroup): string {
    const match = this.muscleChips.find(c => c.id === cat);
    return match ? match.labelAr : cat;
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img && !img.src.includes('fallbacks')) {
      img.src = '/images/fallbacks/exercise-default.svg';
    }
  }
}
