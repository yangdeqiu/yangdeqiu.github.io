import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowManagerService } from '../../../services/window-manager.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-[#141414] h-full overflow-auto">
      <div class="text-[18px] font-medium text-white mb-3 pb-2 border-b border-[#2e2e2e]">
        {{ wm.lang() === 'zh' ? '🖼️ 桌面壁纸' : '🖼️ Desktop Wallpaper' }}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-3">
        @for (w of wallpapers; track w.id) {
          <div
            class="border-2 rounded-lg overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5"
            [class.border-[#E95420]]="wm.wallpaper() === w.id"
            [class.border-[#3c3c3c]]="wm.wallpaper() !== w.id"
            (click)="wm.setWallpaper(w.id)"
          >
            <div class="h-[92px]" [style.background]="w.bg"></div>
            <div class="bg-[#262626] px-2.5 py-2 text-xs text-center">
              {{ wm.lang() === 'zh' ? w.zh : w.en }}
            </div>
          </div>
        }
      </div>

      <div class="text-[18px] font-medium text-white mt-6 mb-3 pb-2 border-b border-[#2e2e2e]">
        {{ wm.lang() === 'zh' ? '🌐 界面语言' : '🌐 Interface Language' }}
      </div>
      <div class="flex gap-2.5">
        <button
          class="px-3.5 py-1.5 rounded-md text-xs text-white"
          [class.bg-[#E95420]]="wm.lang() === 'zh'"
          [class.bg-[#333333]]="wm.lang() !== 'zh'"
          (click)="wm.setLanguage('zh')"
        >
          简体中文
        </button>
        <button
          class="px-3.5 py-1.5 rounded-md text-xs text-white"
          [class.bg-[#E95420]]="wm.lang() === 'en'"
          [class.bg-[#333333]]="wm.lang() !== 'en'"
          (click)="wm.setLanguage('en')"
        >
          English
        </button>
      </div>
    </div>
  `
})
export class SettingsComponent {
  readonly wm = inject(WindowManagerService);

  readonly wallpapers: { id: 'wall-1' | 'wall-2' | 'wall-3'; zh: string; en: string; bg: string }[] = [
    { id: 'wall-1', zh: 'Ubuntu 22.04 紫韵水母', en: 'Jammy Jellyfish (Default)', bg: 'linear-gradient(135deg,#2c001e,#8e2458,#c94b2a)' },
    { id: 'wall-2', zh: '深空极光之夜', en: 'Deep Space Aurora', bg: 'linear-gradient(135deg,#0b1021,#17203d,#241942)' },
    { id: 'wall-3', zh: '暗夜黑曜石', en: 'Obsidian Minimal', bg: 'linear-gradient(160deg,#121212,#1f1a24,#2b1420)' }
  ];
}
