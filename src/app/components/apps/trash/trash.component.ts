import { Component, inject } from '@angular/core';
import { WindowManagerService } from '../../../services/window-manager.service';

@Component({
  selector: 'app-trash',
  standalone: true,
  template: `
    <div class="h-full flex flex-col items-center justify-center p-6 text-center bg-[#141414]">
      <img src="assets/themes/Yaru/system/user-trash-full.png" class="w-14 h-14 mb-3" alt="Trash" />
      <h3 class="text-[18px] text-white mb-2">{{ wm.t('trash_empty') }}</h3>
      <p class="text-[13px] text-[#aaa] max-w-[340px] mb-5">{{ wm.t('trash_hint') }}</p>
      <div class="flex gap-2.5">
        <button
          class="bg-[#333333] hover:bg-[#444444] text-[#eeeeee] text-xs px-3 py-1.5 rounded-md"
          (click)="wm.showToast(wm.t('trash_empty'))"
        >
          {{ wm.t('restore') }}
        </button>
        <button
          class="bg-[#E95420] hover:bg-[#f36735] text-white text-xs px-3 py-1.5 rounded-md"
          (click)="wm.showToast(wm.t('trash_empty'))"
        >
          {{ wm.t('empty_trash') }}
        </button>
      </div>
    </div>
  `
})
export class TrashComponent {
  readonly wm = inject(WindowManagerService);
}
