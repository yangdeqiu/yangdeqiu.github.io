import { Component, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WindowManagerService } from '../../../services/window-manager.service';
import { AppId } from '../../../services/app-config';

interface TermLine {
  prompt?: boolean;
  text: string;
}

const VFS_FILES: Record<string, string> = {
  'README.md': '# Yang Deqiu (杨德秋)\n8+ Years Senior Java Architect & Tech Lead\nAward: Annual Tech Pioneer @ Dahan Telecom\nLocation: Chongqing / Chengdu (Immediate)',
  'resume.txt': 'Name: 杨德秋 (Yang Deqiu)\nRole: Senior Java Architect / Tech Lead\nExperience: 2018 - 2026 (8+ Years)\nCore: Java, SpringCloud, Apache Mina, Kafka, MySQL (100M+), Camunda, Spring AI\nPhone: 13330353043\nEmail: 13330353043@163.com',
  'skills.json': JSON.stringify({
    java: ['JVM (G1/ZGC)', 'JUC', 'DDD'],
    microservices: ['SpringCloud', 'Nacos', 'Apache Mina', 'Redisson'],
    data: ['MySQL 100M+ Tuning', 'Kafka', 'Redis', 'Elasticsearch', 'MinIO'],
    bigdata: ['Seatunnel', 'DataX', 'Spark', 'HBase'],
    ai: ['Spring AI', 'LangChain4j', 'RAG', 'DeepSeek', 'Qwen']
  }, null, 2)
};

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div
      #scrollBox
      class="bg-[#300a24] text-[#f8f8f2] font-mono text-[13.5px] p-3.5 h-full overflow-y-auto leading-relaxed"
      (click)="cmdInput.focus()"
    >
      <div class="text-[#d3d7cf] mb-1">Ubuntu 22.04.4 LTS (ydq-portfolio x86_64)</div>
      <div class="text-[#ad7fa8] mb-2">
        Type <b class="text-[#fce94f]">help</b> for commands, or try
        <b class="text-[#8ae234]">about</b>, <b class="text-[#8ae234]">projects</b>,
        <b class="text-[#8ae234]">skills</b>, <b class="text-[#8ae234]">cat resume.txt</b>,
        <b class="text-[#8ae234]">sudo hire</b>.
      </div>

      @for (line of lines(); track $index) {
        <div class="whitespace-pre-wrap break-words mb-1">
          @if (line.prompt) {
            <span class="text-[#8ae234] font-bold">ydq&#64;ubuntu</span>:<span class="text-[#729fcf] font-bold">~</span>$ {{ line.text }}
          } @else {
            <span>{{ line.text }}</span>
          }
        </div>
      }

      <div class="flex items-center gap-1.5 mt-1">
        <span class="text-[#8ae234] font-bold">ydq&#64;ubuntu</span>:<span class="text-[#729fcf] font-bold">~</span>$
        <input
          #cmdInput
          [(ngModel)]="currentInput"
          (keydown)="onKeyDown($event)"
          class="flex-1 bg-transparent border-none outline-none text-white font-mono text-[13.5px]"
          autocomplete="off"
          autofocus
        />
      </div>
    </div>
  `
})
export class TerminalComponent {
  @ViewChild('scrollBox') scrollBox?: ElementRef<HTMLDivElement>;
  private readonly wm = inject(WindowManagerService);

  readonly lines = signal<TermLine[]>([]);
  currentInput = '';
  private history: string[] = [];
  private historyIdx = -1;

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') {
      if (this.historyIdx < this.history.length - 1) {
        this.historyIdx++;
        this.currentInput = this.history[this.history.length - 1 - this.historyIdx];
      }
      event.preventDefault();
      return;
    }
    if (event.key === 'ArrowDown') {
      if (this.historyIdx > 0) {
        this.historyIdx--;
        this.currentInput = this.history[this.history.length - 1 - this.historyIdx];
      } else {
        this.historyIdx = -1;
        this.currentInput = '';
      }
      event.preventDefault();
      return;
    }
    if (event.key !== 'Enter') return;

    const raw = this.currentInput.trim();
    this.currentInput = '';
    (event.target as HTMLInputElement).value = '';
    event.preventDefault();
    if (!raw) return;

    this.history.push(raw);
    this.historyIdx = -1;

    const next = [...this.lines(), { prompt: true, text: raw }];
    const out = this.execute(raw);
    if (out === '__CLEAR__') {
      this.lines.set([]);
    } else if (out) {
      this.lines.set([...next, { text: out }]);
    } else {
      this.lines.set(next);
    }

    setTimeout(() => {
      if (this.scrollBox) {
        this.scrollBox.nativeElement.scrollTop = this.scrollBox.nativeElement.scrollHeight;
      }
    }, 0);
  }

  private execute(raw: string): string {
    const parts = raw.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (cmd === 'clear') return '__CLEAR__';
    if (cmd === 'whoami') return 'ydq (杨德秋 · Senior Java Architect & Tech Lead)';
    if (cmd === 'pwd') return '/home/ydq';
    if (cmd === 'ls') return Object.keys(VFS_FILES).join('   ');
    if (cmd === 'history') return this.history.map((h, i) => `  ${i + 1}  ${h}`).join('\n');
    if (cmd === 'cat') {
      if (!arg) return 'Usage: cat <filename>';
      return VFS_FILES[arg] ?? `cat: ${arg}: No such file`;
    }
    if (cmd === 'help') {
      return [
        'Available commands:',
        '  ls, pwd, whoami, history, clear, exit',
        '  cat README.md | cat resume.txt | cat skills.json',
        '  about, exp, skills, projects, contact, settings, chrome, vscode, workday',
        '  lang zh | lang en    (Switch interface language)',
        '  sudo hire            (Quick contact & interview card)'
      ].join('\n');
    }
    if (cmd === 'lang') {
      if (arg === 'zh' || arg === 'en') {
        this.wm.setLanguage(arg);
        return `Language switched to ${arg.toUpperCase()}.`;
      }
      return 'Usage: lang zh | lang en';
    }
    if (cmd === 'exit') {
      this.wm.closeApp('terminal');
      return '';
    }
    if (raw.toLowerCase() === 'sudo hire') {
      this.wm.openApp('contact');
      return '[SUCCESS] Opening Contact & Interview Invitation window...';
    }
    const map: Record<string, AppId> = {
      about: 'about',
      exp: 'experience',
      experience: 'experience',
      skills: 'skills',
      projects: 'projects',
      contact: 'contact',
      settings: 'settings',
      chrome: 'chrome',
      code: 'vscode',
      vscode: 'vscode',
      workday: 'workday'
    };
    if (map[cmd]) {
      this.wm.openApp(map[cmd]);
      return `Launching ${map[cmd]}...`;
    }
    return `${cmd}: command not found. Type 'help' for available commands.`;
  }
}
