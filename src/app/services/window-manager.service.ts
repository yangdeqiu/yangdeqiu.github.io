import { Injectable, signal } from '@angular/core';
import { APPS, AppId } from './app-config';
import { I18N, Lang } from '../data/resume.data';

export interface WindowState {
  id: AppId;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

@Injectable({ providedIn: 'root' })
export class WindowManagerService {
  readonly lang = signal<Lang>('zh');
  readonly wallpaper = signal<'wall-1' | 'wall-2' | 'wall-3'>('wall-1');
  readonly activitiesOpen = signal(false);
  readonly toastMessage = signal('');
  readonly windows = signal<WindowState[]>([]);
  readonly focusedApp = signal<AppId | null>(null);
  readonly aboutTab = signal<'about' | 'experience' | 'skills' | 'projects' | 'contact'>('about');

  private zCounter = 100;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.openApp('about');
  }

  t(key: string): string {
    return I18N[this.lang()][key] ?? key;
  }

  setLanguage(lang: Lang): void {
    this.lang.set(lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  toggleLanguage(): void {
    this.setLanguage(this.lang() === 'zh' ? 'en' : 'zh');
  }

  setWallpaper(wall: 'wall-1' | 'wall-2' | 'wall-3'): void {
    this.wallpaper.set(wall);
  }

  showToast(msg: string): void {
    this.toastMessage.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(''), 2200);
  }

  copyText(text: string): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast(this.t('copied') + text);
      });
    } else {
      this.showToast(text);
    }
  }

  openApp(id: AppId): void {
    this.activitiesOpen.set(false);
    const current = this.windows();
    const existing = current.find(w => w.id === id);

    if (existing) {
      this.zCounter += 1;
      this.windows.set(
        current.map(w => (w.id === id ? { ...w, minimized: false, zIndex: this.zCounter } : w))
      );
      this.focusedApp.set(id);
      return;
    }

    const cfg = APPS[id];
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const width = Math.min(cfg.width, Math.max(360, vw - 180));
    const height = Math.min(cfg.height, Math.max(320, vh - 80));
    const x = Math.max(66, Math.min(cfg.x, vw - width - 110));
    const y = Math.min(cfg.y, Math.max(12, vh - height - 40));

    this.zCounter += 1;
    this.windows.set([
      ...current,
      { id, minimized: false, maximized: false, zIndex: this.zCounter, x, y, width, height }
    ]);
    this.focusedApp.set(id);
  }

  toggleFromDock(id: AppId): void {
    const win = this.windows().find(w => w.id === id);
    if (win && !win.minimized && this.focusedApp() === id) {
      this.minimizeApp(id);
    } else {
      this.openApp(id);
    }
  }

  closeApp(id: AppId): void {
    this.windows.set(this.windows().filter(w => w.id !== id));
    if (this.focusedApp() === id) {
      this.focusedApp.set(null);
    }
  }

  minimizeApp(id: AppId): void {
    this.windows.set(this.windows().map(w => (w.id === id ? { ...w, minimized: true } : w)));
    if (this.focusedApp() === id) {
      this.focusedApp.set(null);
    }
  }

  toggleMaximize(id: AppId): void {
    this.windows.set(
      this.windows().map(w => (w.id === id ? { ...w, maximized: !w.maximized } : w))
    );
    this.focusApp(id);
  }

  focusApp(id: AppId): void {
    this.zCounter += 1;
    this.windows.set(
      this.windows().map(w => (w.id === id ? { ...w, zIndex: this.zCounter } : w))
    );
    this.focusedApp.set(id);
  }

  moveWindow(id: AppId, x: number, y: number): void {
    this.windows.set(
      this.windows().map(w => (w.id === id ? { ...w, x: Math.max(56, x), y: Math.max(0, y) } : w))
    );
  }
}
