import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="fixed bottom-0 max-w-[480px] w-full z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E5E7EB] transition-colors pb-[env(safe-area-inset-bottom)]">
      <div class="grid grid-cols-3 h-16">
        <!-- 1. التمرين (Workout) -->
        <a 
          routerLink="/workout" 
          routerLinkActive="text-[#F26B1D]" 
          [routerLinkActiveOptions]="{ exact: false }"
          class="flex flex-col items-center justify-center min-h-[48px] py-1 text-[#6B7280] hover:text-[#111827] active:scale-95 transition-all select-none"
          aria-label="التمرين">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span class="text-xs font-bold leading-none">التمرين</span>
        </a>

        <!-- 2. التمارين (Exercises) -->
        <a 
          routerLink="/exercises" 
          routerLinkActive="text-[#F26B1D]"
          class="flex flex-col items-center justify-center min-h-[48px] py-1 text-[#6B7280] hover:text-[#111827] active:scale-95 transition-all select-none"
          aria-label="التمارين">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span class="text-xs font-bold leading-none">التمارين</span>
        </a>

        <!-- 3. الأكل (Food) -->
        <a 
          routerLink="/food" 
          routerLinkActive="text-[#F26B1D]"
          class="flex flex-col items-center justify-center min-h-[48px] py-1 text-[#6B7280] hover:text-[#111827] active:scale-95 transition-all select-none"
          aria-label="الأكل">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span class="text-xs font-bold leading-none">الأكل</span>
        </a>
      </div>
    </nav>
  `
})
export class BottomNavComponent {}
