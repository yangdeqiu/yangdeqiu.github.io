import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WindowManagerService } from '../../../services/window-manager.service';

@Component({
  selector: 'app-chrome',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex flex-col h-full bg-white">
      <div class="bg-[#35363a] px-2.5 py-1.5 flex items-center gap-2 border-b border-[#202124] shrink-0">
        <button
          class="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center"
          [title]="wm.lang() === 'zh' ? '刷新' : 'Refresh'"
          (click)="refresh()"
        >
          <img src="assets/themes/Yaru/status/chrome_refresh.svg" class="w-4 h-4 brightness-0 invert opacity-90" alt="Refresh" />
        </button>
        <button
          class="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center"
          [title]="wm.lang() === 'zh' ? '主页' : 'Home'"
          (click)="goHome()"
        >
          <img src="assets/themes/Yaru/status/chrome_home.svg" class="w-4 h-4 brightness-0 invert opacity-90" alt="Home" />
        </button>
        <input
          id="chrome-url-bar"
          type="url"
          spellcheck="false"
          autocomplete="off"
          [(ngModel)]="displayUrl"
          (keydown.enter)="navigate()"
          class="flex-1 bg-[#202124] border border-[#3c4043] focus:border-[#8ab4f8] rounded-full px-3.5 py-1 text-[#e8eaed] text-[12.5px] outline-none"
        />
        <button
          class="bg-[#202124] border border-[#4a4d52] hover:border-[#E95420] text-[#e8eaed] text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap"
          (click)="toggleEngine()"
        >
          {{ engine() === 'google' ? (wm.lang() === 'zh' ? '切换必应' : 'Bing') : 'Google' }}
        </button>
      </div>
      <iframe
        id="chrome-screen"
        [src]="safeUrl()"
        title="Ubuntu Chrome Url"
        class="flex-1 w-full border-none bg-white"
      ></iframe>
    </div>
  `
})
export class ChromeComponent {
  readonly wm = inject(WindowManagerService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly engine = signal<'google' | 'bing'>('google');
  displayUrl = 'https://www.google.com';
  private rawFrameUrl = 'https://www.google.com/webhp?igu=1';
  readonly safeUrl = signal<SafeResourceUrl>(
    this.sanitizer.bypassSecurityTrustResourceUrl(this.rawFrameUrl)
  );

  private setFrame(url: string): void {
    this.rawFrameUrl = url;
    this.safeUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(url));
  }

  refresh(): void {
    const current = this.rawFrameUrl;
    this.setFrame('about:blank');
    setTimeout(() => this.setFrame(current), 20);
  }

  goHome(): void {
    if (this.engine() === 'google') {
      this.displayUrl = 'https://www.google.com';
      this.setFrame('https://www.google.com/webhp?igu=1');
    } else {
      this.displayUrl = 'https://cn.bing.com';
      this.setFrame('https://cn.bing.com');
    }
  }

  toggleEngine(): void {
    this.engine.set(this.engine() === 'google' ? 'bing' : 'google');
    this.goHome();
  }

  navigate(): void {
    let val = this.displayUrl.trim();
    if (!val) return;
    if (!val.startsWith('http://') && !val.startsWith('https://')) {
      if (val.includes('.') && !val.includes(' ')) {
        val = 'https://' + val;
      } else {
        val =
          this.engine() === 'google'
            ? `https://www.google.com/search?igu=1&q=${encodeURIComponent(val)}`
            : `https://cn.bing.com/search?q=${encodeURIComponent(val)}`;
      }
    }
    this.displayUrl = val;
    this.setFrame(val);
  }
}
