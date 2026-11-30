import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="fixed top-0 max-w-[480px] w-full z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E7EB] transition-colors">
      <div class="px-4 h-14 flex items-center justify-between">
        <!-- Brand / Logo -->
        <a routerLink="/workout" class="flex items-center gap-2.5 active:scale-95 transition-transform" aria-label="الصفحة الرئيسية">
          <div class="w-8 h-8 rounded-lg bg-[#F26B1D] flex items-center justify-center shadow-sm text-white font-black text-sm">
            IL
          </div>
          <div class="flex items-center gap-1.5">
            <span class="font-extrabold text-base tracking-tight text-[#111827]">IronLog</span>
            <span class="text-[11px] font-bold text-[#F26B1D] bg-[#FFF4ED] px-1.5 py-0.5 rounded border border-[#F26B1D]/20">PPL</span>
          </div>
        </a>

        <!-- Settings Gear Icon (44px min tap target) -->
        <a 
          routerLink="/settings"
          routerLinkActive="text-[#F26B1D] bg-[#FFF4ED] border-[#F26B1D]/30"
          class="min-h-[44px] min-w-[44px] rounded-lg bg-neutral-50 hover:bg-neutral-100 text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB] flex items-center justify-center active:scale-95 transition-all"
          title="الإعدادات"
          aria-label="الإعدادات">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </a>
      </div>
    </header>
  `
})
export class HeaderComponent {}
