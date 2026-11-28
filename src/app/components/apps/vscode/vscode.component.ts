import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-vscode',
  standalone: true,
  template: `
    <iframe
      [src]="iframeUrl"
      title="Visual Studio Code"
      allow="clipboard-read; clipboard-write"
      frameborder="0"
      class="w-full h-full border-none bg-[#1e1e1e] block"
    ></iframe>
  `
})
export class VscodeComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly iframeUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://github1s.com/yangdeqiu/yangdeqiu.github.io/blob/HEAD/src/app/app.component.ts'
  );
}
