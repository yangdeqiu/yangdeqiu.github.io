import { Component, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { APPS, AppId, DESKTOP_SHORTCUTS } from '../../services/app-config';
import { WindowManagerService } from '../../services/window-manager.service';
import { RESUME_DATA } from '../../data/resume.data';
import { WindowComponent } from '../window/window.component';
import { AboutComponent } from '../apps/about/about.component';
import { TerminalComponent } from '../apps/terminal/terminal.component';
import { ChromeComponent } from '../apps/chrome/chrome.component';
import { VscodeComponent } from '../apps/vscode/vscode.component';
import { SettingsComponent } from '../apps/settings/settings.component';
import { TrashComponent } from '../apps/trash/trash.component';
import { WorkdayComponent } from '../apps/workday/workday.component';

@Component({
  selector: 'app-desktop',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    WindowComponent,
    AboutComponent,
    TerminalComponent,
    ChromeComponent,
    VscodeComponent,
    SettingsComponent,
    TrashComponent,
    WorkdayComponent
  ],
  template: `
    <!-- Top GNOME Bar -->
    <header class="no-print fixed top-0 left-0 right-0 h-[28px] bg-[#0c0c0c]/95 backdrop-blur-md flex items-center justify-between px-2.5 z-[9000] text-[13px] border-b border-white/5">
      <button
        class="px-2.5 py-0.5 rounded-xl text-white hover:bg-white/15 transition-colors"
        [ngClass]="wm.activitiesOpen() ? 'bg-white/15' : ''"
        (click)="toggleActivities()"
      >
        {{ wm.t('activities') }}
      </button>

      <div class="absolute left-1/2 -translate-x-1/2 text-white whitespace-nowrap">
        {{ clockText() }}
      </div>

      <div class="flex items-center gap-1.5">
        <button
          class="bg-[#E95420]/20 hover:bg-[#E95420] border border-[#E95420]/60 text-white text-[11px] font-medium px-2 py-0.5 rounded-full transition-colors"
          (click)="wm.toggleLanguage()"
        >
          中 / EN
        </button>
        <div
          class="flex items-center gap-2 px-2 py-0.5 rounded-xl cursor-pointer hover:bg-white/15"
          (click)="sysMenuOpen.set(!sysMenuOpen()); $event.stopPropagation()"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>
          </svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="1" y="6" width="18" height="12" rx="2" ry="2"/><line x1="23" y1="13" x2="23" y2="11"/><rect x="4" y="9" width="10" height="6" fill="currentColor" stroke="none"/>
          </svg>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
        </div>
      </div>
    </header>

    <!-- System Quick Menu -->
    @if (sysMenuOpen()) {
      <div
        class="no-print fixed top-[34px] right-2.5 w-[260px] bg-[#242424] border border-[#3c3c3c] rounded-xl p-3 shadow-2xl z-[9500]"
        (click)="$event.stopPropagation()"
      >
        <div class="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-[13px]" (click)="wm.toggleLanguage()">
          <span>{{ wm.t('sys_lang') }}</span>
          <span class="text-[#E95420] font-semibold">{{ wm.lang() === 'zh' ? '中文' : 'EN' }}</span>
        </div>
        <div class="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-[13px]" (click)="sysMenuOpen.set(false); wm.openApp('settings')">
          <span>{{ wm.t('sys_wallpaper') }}</span><span>›</span>
        </div>
        <div class="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-[13px]" (click)="sysMenuOpen.set(false); printPage()">
          <span>{{ wm.t('sys_print') }}</span><span>›</span>
        </div>
        <div class="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-white/10 cursor-pointer text-[13px]" (click)="sysMenuOpen.set(false); wm.aboutTab.set('about'); wm.openApp('about')">
          <span>{{ wm.t('sys_about') }}</span><span>›</span>
        </div>
      </div>
    }

    <!-- Left Vertical Dock -->
    <aside class="no-print fixed top-[28px] left-0 bottom-0 w-[56px] bg-[#101010]/80 backdrop-blur-md border-r border-white/5 flex flex-col items-center justify-between py-2 z-[8000]">
      <div class="flex flex-col items-center gap-1.5 w-full">
        @for (app of dockApps; track app.id) {
          <button
            class="group relative w-11 h-11 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors"
            [ngClass]="wm.focusedApp() === app.id ? 'bg-white/15' : ''"
            (click)="wm.toggleFromDock(app.id)"
          >
            @if (isOpen(app.id)) {
              <span class="absolute -left-1 w-1 h-1.5 rounded-full bg-[#E95420]"></span>
            }
            <img [src]="app.icon" class="w-8 h-8 object-contain" [alt]="app.id" />
            <span class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 bg-[#141414]/95 text-white text-xs px-2.5 py-1 rounded-md border border-white/10 whitespace-nowrap z-[9999]">
              {{ app.dockLabelKey ? wm.t(app.dockLabelKey) : wm.t(app.titleKey) }}
            </span>
          </button>
        }

        <a
          href="https://www.cnblogs.com/coder-ydq"
          target="_blank"
          rel="noopener"
          class="group relative w-11 h-11 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors"
        >
          <svg viewBox="0 0 64 64" class="w-8 h-8">
            <rect x="8" y="8" width="48" height="48" rx="10" fill="#ffffff"/>
            <text x="32" y="38" text-anchor="middle" font-size="18" font-weight="700" fill="#E95420">Blog</text>
          </svg>
          <span class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 bg-[#141414]/95 text-white text-xs px-2.5 py-1 rounded-md border border-white/10 whitespace-nowrap z-[9999]">
            {{ wm.t('app_blog') }}
          </span>
        </a>
      </div>

      <button
        class="group relative w-11 h-11 rounded-lg flex items-center justify-center hover:bg-white/15 transition-colors"
        (click)="toggleActivities()"
      >
        <img src="assets/themes/Yaru/system/view-app-grid-symbolic.svg" class="w-6 h-6" alt="Show Applications" />
        <span class="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-14 bg-[#141414]/95 text-white text-xs px-2.5 py-1 rounded-md border border-white/10 whitespace-nowrap z-[9999]">
          {{ wm.t('show_apps') }}
        </span>
      </button>
    </aside>

    <!-- Desktop Canvas -->
    <main
      class="no-print fixed top-[28px] left-0 right-0 bottom-0 overflow-hidden transition-all duration-300"
      [ngClass]="wm.wallpaper()"
      (click)="selectedIcon.set(null)"
    >
      <svg class="absolute inset-0 w-full h-full pointer-events-none opacity-90" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="poly1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#9c27b0" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#e95420" stop-opacity="0.18"/>
          </linearGradient>
        </defs>
        <polygon points="0,900 320,520 560,900" fill="rgba(255,255,255,0.03)"/>
        <polygon points="320,520 740,360 560,900" fill="rgba(0,0,0,0.09)"/>
        <polygon points="740,360 1120,560 560,900" fill="url(#poly1)"/>
        <polygon points="740,360 1240,210 1120,560" fill="rgba(233,84,32,0.12)"/>
        <polygon points="1120,560 1440,380 1440,900" fill="rgba(0,0,0,0.14)"/>
        <polygon points="240,140 740,360 320,520" fill="rgba(255,255,255,0.04)"/>
      </svg>

      <!-- Desktop Shortcuts -->
      <div class="absolute top-4 right-4 flex flex-col gap-3 z-10">
        @for (item of shortcuts; track item.id) {
          <div
            class="w-[82px] px-1 py-2 rounded-md flex flex-col items-center gap-1.5 cursor-pointer border text-center transition-colors"
            [ngClass]="selectedIcon() === item.id ? 'bg-[#E95420]/45 border-[#E95420]/85' : 'border-transparent hover:bg-white/10'"
            (click)="selectedIcon.set(item.id); $event.stopPropagation()"
            (dblclick)="launchShortcut(item)"
          >
            <div class="relative w-[42px] h-[42px] flex items-center justify-center">
              @if (item.id === 'blog') {
                <svg viewBox="0 0 64 64" class="w-[42px] h-[42px] drop-shadow">
                  <rect x="8" y="8" width="48" height="48" rx="10" fill="#ffffff"/>
                  <text x="32" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="#E95420">Blog</text>
                </svg>
              } @else {
                <img [src]="item.icon" class="w-[42px] h-[42px] object-contain drop-shadow" [alt]="item.id" />
              }
              @if (item.externalUrl) {
                <img src="assets/themes/Yaru/status/arrow-up-right.svg" class="absolute bottom-0 right-0 w-3.5 h-3.5 bg-white rounded-[3px] p-0.5 shadow" alt="external" />
              }
            </div>
            <span class="text-xs text-white drop-shadow leading-tight break-words">
              {{ item.labelKey ? wm.t(item.labelKey) : item.label }}
            </span>
          </div>
        }
      </div>

      <!-- Floating Windows -->
      @for (win of wm.windows(); track win.id) {
        <app-window [win]="win" [title]="getWindowTitle(win.id)">
          @switch (win.id) {
            @case ('about') { <app-about /> }
            @case ('experience') { <app-about standaloneSection="experience" /> }
            @case ('projects') { <app-about standaloneSection="projects" /> }
            @case ('skills') { <app-about standaloneSection="skills" /> }
            @case ('contact') { <app-about standaloneSection="contact" /> }
            @case ('terminal') { <app-terminal /> }
            @case ('chrome') { <app-chrome /> }
            @case ('vscode') { <app-vscode /> }
            @case ('settings') { <app-settings /> }
            @case ('trash') { <app-trash /> }
            @case ('workday') { <app-workday /> }
          }
        </app-window>
      }
    </main>

    <!-- Activities Overlay -->
    @if (wm.activitiesOpen()) {
      <div
        class="no-print fixed top-[28px] left-[56px] right-0 bottom-0 bg-[#120c16]/90 backdrop-blur-xl z-[8500] flex flex-col items-center py-10 px-6 overflow-y-auto"
        (click)="wm.activitiesOpen.set(false)"
      >
        <input
          type="text"
          [(ngModel)]="searchQuery"
          [placeholder]="wm.t('search_placeholder')"
          (click)="$event.stopPropagation()"
          class="w-full max-w-[360px] bg-white/10 border border-white/25 focus:border-[#E95420] rounded-full px-4 py-2 text-white text-sm outline-none mb-9"
          autofocus
        />
        <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6 w-full max-w-[720px]" (click)="$event.stopPropagation()">
          @for (app of filteredApps(); track app.id) {
            <div
              class="flex flex-col items-center gap-2.5 p-3.5 rounded-xl hover:bg-white/10 cursor-pointer transition-transform hover:-translate-y-0.5"
              (click)="wm.openApp(app.id)"
            >
              <img [src]="app.icon" class="w-12 h-12 object-contain" [alt]="app.id" />
              <span class="text-[12.5px] text-white text-center">{{ getWindowTitle(app.id) }}</span>
            </div>
          }
        </div>
      </div>
    }

    <!-- Toast -->
    @if (wm.toastMessage()) {
      <div class="no-print fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1c1c1c]/95 text-white border border-[#E95420] px-4 py-2 rounded-full text-[13px] z-[9999] shadow-2xl">
        {{ wm.toastMessage() }}
      </div>
    }

    <!-- Print-only Resume -->
    <section class="print-resume">
      <h1 class="text-[22px] font-bold mb-1">{{ data.profile.name[wm.lang()] }}</h1>
      <p class="mb-2">{{ data.profile.role[wm.lang()] }} | {{ data.contact.phone }} | {{ data.contact.email }}</p>
      <hr class="my-2.5"/>
      <h2 class="text-[15px] font-bold my-2">{{ wm.lang() === 'zh' ? '教育与工作履历' : 'Education & Experience' }}</h2>
      <p><b>{{ data.education.school[wm.lang()] }}</b> — {{ data.education.degree[wm.lang()] }}</p>
      @for (e of data.experience; track e.period) {
        <p class="mt-1.5"><b>{{ e.period }} | {{ e.company[wm.lang()] }}</b> ({{ e.role[wm.lang()] }})<br/>{{ e.desc[wm.lang()] }}</p>
      }
      <h2 class="text-[15px] font-bold mt-3 mb-1">{{ wm.lang() === 'zh' ? '核心项目' : 'Core Projects' }}</h2>
      @for (p of data.projects; track p.title.zh) {
        <p class="mt-1.5"><b>{{ p.title[wm.lang()] }}</b> ({{ p.time }})<br/>{{ p.desc[wm.lang()] }}</p>
      }
    </section>
  `
})
export class DesktopComponent implements OnInit, OnDestroy {
  readonly wm = inject(WindowManagerService);
  readonly data = RESUME_DATA;
  readonly shortcuts = DESKTOP_SHORTCUTS;
  readonly allApps = Object.values(APPS);
  readonly dockApps = this.allApps.filter(a => a.showInDock);

  readonly clockText = signal('');
  readonly sysMenuOpen = signal(false);
  readonly selectedIcon = signal<string | null>(null);
  searchQuery = '';

  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.updateClock();
    this.timer = setInterval(() => this.updateClock(), 15000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  @HostListener('document:click')
  onDocClick(): void {
    this.sysMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.wm.activitiesOpen.set(false);
    this.sysMenuOpen.set(false);
  }

  isOpen(id: AppId): boolean {
    return this.wm.windows().some(w => w.id === id);
  }

  getWindowTitle(id: AppId): string {
    return this.wm.t(APPS[id].titleKey);
  }

  toggleActivities(): void {
    this.searchQuery = '';
    this.wm.activitiesOpen.set(!this.wm.activitiesOpen());
  }

  filteredApps() {
    const q = this.searchQuery.trim().toLowerCase();
    return this.allApps.filter(
      a => this.getWindowTitle(a.id).toLowerCase().includes(q) || a.id.includes(q)
    );
  }

  launchShortcut(item: (typeof DESKTOP_SHORTCUTS)[number]): void {
    if (item.launchApp) this.wm.openApp(item.launchApp);
    else if (item.externalUrl) window.open(item.externalUrl, '_blank', 'noopener');
  }

  printPage(): void {
    window.print();
  }

  private updateClock(): void {
    const now = new Date();
    if (this.wm.lang() === 'zh') {
      const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      this.clockText.set(`${now.getMonth() + 1}月${now.getDate()}日 ${days[now.getDay()]} ${hh}:${mm}`);
    } else {
      this.clockText.set(
        now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) +
          ' ' +
          now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      );
    }
  }
}
