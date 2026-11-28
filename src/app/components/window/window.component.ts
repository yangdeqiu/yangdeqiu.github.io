import { Component, HostListener, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowManagerService, WindowState } from '../../services/window-manager.service';

@Component({
  selector: 'app-window',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (!win.minimized) {
      <div
        class="fixed flex flex-col bg-[#1c1c1c] border border-[#383838] shadow-2xl overflow-hidden transition-opacity duration-150"
        [class.rounded-t-[10px]]="!win.maximized"
        [class.rounded-b-[6px]]="!win.maximized"
        [style.left.px]="win.maximized ? 56 : win.x"
        [style.top.px]="win.maximized ? 28 : win.y"
        [style.width]="win.maximized ? 'calc(100% - 56px)' : win.width + 'px'"
        [style.height]="win.maximized ? 'calc(100% - 28px)' : win.height + 'px'"
        [style.zIndex]="win.zIndex"
        (mousedown)="wm.focusApp(win.id)"
      >
        <!-- Titlebar -->
        <div
          class="h-9 bg-[#2b2b2b] border-b border-[#141414] flex items-center justify-center relative px-20 cursor-move shrink-0"
          (mousedown)="startDrag($event)"
        >
          <span class="text-[13px] font-medium text-[#efefef] truncate">{{ title }}</span>
          <div class="absolute right-2.5 flex items-center gap-2">
            <button
              class="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              title="Minimize"
              (click)="wm.minimizeApp(win.id); $event.stopPropagation()"
            >
              <img src="assets/themes/Yaru/window/window-minimize-symbolic.svg" class="w-3 h-3 invert" alt="Min" />
            </button>
            <button
              class="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              title="Maximize"
              (click)="wm.toggleMaximize(win.id); $event.stopPropagation()"
            >
              <img src="assets/themes/Yaru/window/window-maximize-symbolic.svg" class="w-3 h-3 invert" alt="Max" />
            </button>
            <button
              class="w-5 h-5 rounded-full bg-[#E95420] hover:bg-[#f36735] flex items-center justify-center"
              title="Close"
              (click)="wm.closeApp(win.id); $event.stopPropagation()"
            >
              <img src="assets/themes/Yaru/window/window-close-symbolic.svg" class="w-3 h-3 invert" alt="Close" />
            </button>
          </div>
        </div>

        <!-- Body -->
        <div class="flex-1 overflow-auto select-text">
          <ng-content />
        </div>
      </div>
    }
  `
})
export class WindowComponent {
  @Input({ required: true }) win!: WindowState;
  @Input({ required: true }) title = '';

  readonly wm = inject(WindowManagerService);

  private dragging = false;
  private startX = 0;
  private startY = 0;
  private origX = 0;
  private origY = 0;

  startDrag(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('button') || this.win.maximized) return;
    this.dragging = true;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.origX = this.win.x;
    this.origY = this.win.y;
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!this.dragging) return;
    this.wm.moveWindow(
      this.win.id,
      this.origX + (event.clientX - this.startX),
      this.origY + (event.clientY - this.startY)
    );
  }

  @HostListener('window:mouseup')
  onMouseUp(): void {
    this.dragging = false;
  }
}
