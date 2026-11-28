import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RESUME_DATA } from '../../../data/resume.data';
import { WindowManagerService } from '../../../services/window-manager.service';

export type AboutSection = 'about' | 'experience' | 'skills' | 'projects' | 'contact';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex h-full min-h-0 flex-col md:flex-row">
      @if (showSidebar) {
        <aside class="w-full md:w-[175px] bg-[#2d2d2d] border-b md:border-b-0 md:border-r border-[#181818] py-1 md:py-2.5 flex md:flex-col overflow-x-auto shrink-0">
          @for (tab of tabs; track tab.id) {
            <button
              class="px-3.5 py-2.5 text-[13px] flex items-center gap-2.5 whitespace-nowrap text-left transition-colors"
              [ngClass]="wm.aboutTab() === tab.id ? 'bg-[#E95420] text-white font-medium' : 'text-[#e0e0e0] hover:bg-white/5'"
              (click)="wm.aboutTab.set(tab.id)"
            >
              <span>{{ tab.icon }}</span>
              <span>{{ wm.t(tab.key) }}</span>
            </button>
          }
        </aside>
      }

      <div class="flex-1 bg-[#141414] p-6 md:px-8 md:py-7 overflow-y-auto">
        @switch (activeSection) {
          @case ('about') {
            <div class="pt-2">
              <div class="w-[104px] h-[104px] rounded-full bg-white border-[3px] border-[#E95420] mx-auto mb-3.5 flex items-center justify-center overflow-hidden shadow-xl">
                <svg viewBox="0 0 100 100" class="w-[88px] h-[88px]">
                  <polygon points="20,38 28,16 42,30" fill="#E95420"/>
                  <polygon points="80,38 72,16 58,30" fill="#E95420"/>
                  <rect x="20" y="26" width="60" height="52" rx="18" fill="#2c001e"/>
                  <rect x="26" y="32" width="48" height="36" rx="12" fill="#141414"/>
                  <circle cx="39" cy="48" r="5" fill="#38bdf8"/><circle cx="38" cy="46.5" r="1.8" fill="#fff"/>
                  <circle cx="61" cy="48" r="5" fill="#38bdf8"/><circle cx="60" cy="46.5" r="1.8" fill="#fff"/>
                  <path d="M45 57 Q50 62 55 57" stroke="#E95420" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                  <circle cx="32" cy="56" r="3.5" fill="#fda4af" opacity="0.8"/>
                  <circle cx="68" cy="56" r="3.5" fill="#fda4af" opacity="0.8"/>
                </svg>
              </div>
              <h1 class="text-[26px] text-white text-center font-normal">{{ data.profile.name[wm.lang()] }}</h1>
              <p class="text-[14px] text-[#b3b3b3] text-center mt-1">{{ data.profile.role[wm.lang()] }}</p>
              <div class="flex flex-wrap justify-center gap-2 mt-3.5 mb-5">
                @for (b of data.profile.badges[wm.lang()]; track b; let i = $index) {
                  <span
                    class="text-[11px] px-2.5 py-0.5 rounded-full border"
                    [ngClass]="i === 0 ? 'bg-[#E95420]/20 border-[#E95420]/50 text-[#ffb89e]' : 'bg-white/10 border-white/15 text-[#e0e0e0]'"
                  >{{ b }}</span>
                }
              </div>
              <ul class="max-w-[580px] mx-auto list-disc pl-5 text-[#dddddd] leading-relaxed text-[13.5px] space-y-2.5">
                @for (item of data.profile.bullets[wm.lang()]; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
          }

          @case ('experience') {
            <div class="text-[18px] font-medium text-white mb-4 pb-2 border-b border-[#2e2e2e]">
              {{ wm.lang() === 'zh' ? '🎓 教育背景 & 8年工作履历' : '🎓 Education & Work Experience' }}
            </div>
            <div class="bg-[#202020] border border-[#E95420]/60 rounded-lg p-4 mb-3.5">
              <div class="flex flex-wrap justify-between items-baseline gap-2 mb-1.5">
                <span class="text-[15px] font-medium text-white">{{ data.education.school[wm.lang()] }}</span>
                <span class="text-xs text-[#f38b67] font-mono">{{ data.education.degree[wm.lang()] }}</span>
              </div>
              <div class="text-[13px] text-[#d6d6d6]">{{ data.education.certs[wm.lang()] }}</div>
            </div>
            @for (exp of data.experience; track exp.period) {
              <div
                class="bg-[#202020] border rounded-lg p-4 mb-3.5"
                [ngClass]="exp.highlight ? 'border-[#E95420]/60' : 'border-[#333333]'"
              >
                <div class="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                  <span class="text-[15px] font-medium text-white">{{ exp.company[wm.lang()] }}</span>
                  <span class="text-xs text-[#f38b67] font-mono">{{ exp.period }}</span>
                </div>
                <div class="text-[12.5px] text-[#b0b0b0] mb-2">{{ exp.role[wm.lang()] }}</div>
                <div class="text-[13px] text-[#d6d6d6] leading-relaxed">{{ exp.desc[wm.lang()] }}</div>
              </div>
            }
          }

          @case ('skills') {
            <div class="text-[18px] font-medium text-white mb-4 pb-2 border-b border-[#2e2e2e]">
              {{ wm.lang() === 'zh' ? '🛠️ 技术全景矩阵' : '🛠️ Technical Skills Matrix' }}
            </div>
            @for (s of data.skills; track s.group.zh) {
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-4 mb-3.5">
                <div class="text-[15px] font-medium text-white mb-2">{{ s.group[wm.lang()] }}</div>
                <div class="flex flex-wrap gap-1.5">
                  @for (item of s.items; track item) {
                    <span class="text-[11px] px-2.5 py-0.5 rounded bg-[#E95420]/15 border border-[#E95420]/45 text-[#ffbfa8]">{{ item }}</span>
                  }
                </div>
              </div>
            }
          }

          @case ('projects') {
            <div class="text-[18px] font-medium text-white mb-4 pb-2 border-b border-[#2e2e2e]">
              {{ wm.lang() === 'zh' ? '🚀 核心重大项目与技术攻坚' : '🚀 Featured Engineering Projects' }}
            </div>
            <div class="flex flex-wrap gap-1.5 mb-4">
              @for (f of filters; track f.id) {
                <button
                  class="text-xs px-3 py-1 rounded-full border transition-colors"
                  [class.bg-[#E95420]]="projectFilter() === f.id"
                  [class.border-[#E95420]]="projectFilter() === f.id"
                  [class.text-white]="projectFilter() === f.id"
                  [class.bg-[#262626]]="projectFilter() !== f.id"
                  [class.border-[#3c3c3c]]="projectFilter() !== f.id"
                  [class.text-[#d4d4d4]]="projectFilter() !== f.id"
                  (click)="projectFilter.set(f.id)"
                >
                  {{ f[wm.lang()] }}
                </button>
              }
            </div>
            @for (p of filteredProjects(); track p.title.zh) {
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-4 mb-3.5">
                <div class="flex flex-wrap justify-between items-baseline gap-2 mb-1.5">
                  <span class="text-[15px] font-medium text-white">{{ p.title[wm.lang()] }}</span>
                  <span class="text-xs text-[#f38b67] font-mono">{{ p.time }} · {{ p.tag[wm.lang()] }}</span>
                </div>
                <div class="text-[13px] text-[#d6d6d6] leading-relaxed">{{ p.desc[wm.lang()] }}</div>
                <ul class="mt-2 pl-4 list-disc text-[12.5px] text-[#cccccc] space-y-1">
                  @for (b of p.bullets[wm.lang()]; track b) {
                    <li>{{ b }}</li>
                  }
                </ul>
                <div class="flex flex-wrap gap-1.5 mt-2.5">
                  @for (tech of p.techs; track tech) {
                    <span class="text-[11px] px-2.5 py-0.5 rounded bg-[#E95420]/15 border border-[#E95420]/45 text-[#ffbfa8]">{{ tech }}</span>
                  }
                </div>
              </div>
            }
          }

          @case ('contact') {
            <div class="flex items-center justify-between text-[18px] font-medium text-white mb-4 pb-2 border-b border-[#2e2e2e]">
              <span>{{ wm.lang() === 'zh' ? '📬 联系方式 & 面试邀约' : '📬 Contact & Availability' }}</span>
              <button class="bg-[#E95420] hover:bg-[#f36735] text-white text-xs px-3 py-1.5 rounded-md" (click)="printResume()">
                🖨️ {{ wm.lang() === 'zh' ? '打印 / 导出 PDF' : 'Print / PDF' }}
              </button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-3.5 flex items-center justify-between gap-2">
                <div>
                  <div class="text-xs text-[#aaa]">{{ wm.lang() === 'zh' ? '电话 / 微信' : 'Phone / WeChat' }}</div>
                  <div class="text-[15px] font-medium mt-0.5">{{ data.contact.phone }}</div>
                </div>
                <button class="bg-[#E95420] hover:bg-[#f36735] text-white text-xs px-3 py-1.5 rounded-md" (click)="wm.copyText(data.contact.phone)">
                  {{ wm.lang() === 'zh' ? '复制' : 'Copy' }}
                </button>
              </div>
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-3.5 flex items-center justify-between gap-2">
                <div>
                  <div class="text-xs text-[#aaa]">{{ wm.lang() === 'zh' ? '电子邮箱' : 'Email' }}</div>
                  <div class="text-sm font-medium mt-0.5">{{ data.contact.email }}</div>
                </div>
                <button class="bg-[#E95420] hover:bg-[#f36735] text-white text-xs px-3 py-1.5 rounded-md" (click)="wm.copyText(data.contact.email)">
                  {{ wm.lang() === 'zh' ? '复制' : 'Copy' }}
                </button>
              </div>
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-3.5 flex items-center justify-between gap-2">
                <div>
                  <div class="text-xs text-[#aaa]">{{ wm.lang() === 'zh' ? '技术博客 (博客园)' : 'Tech Blog' }}</div>
                  <div class="text-[13px] mt-0.5">cnblogs.com/coder-ydq</div>
                </div>
                <a class="bg-[#333333] hover:bg-[#444444] text-white text-xs px-3 py-1.5 rounded-md" [href]="data.contact.blog" target="_blank" rel="noopener">
                  ↗ {{ wm.lang() === 'zh' ? '访问' : 'Open' }}
                </a>
              </div>
              <div class="bg-[#202020] border border-[#333333] rounded-lg p-3.5 flex items-center justify-between gap-2">
                <div>
                  <div class="text-xs text-[#aaa]">LeetCode</div>
                  <div class="text-[13px] mt-0.5">leetcode-cn.com/u/ydq-2</div>
                </div>
                <a class="bg-[#333333] hover:bg-[#444444] text-white text-xs px-3 py-1.5 rounded-md" [href]="data.contact.leetcode" target="_blank" rel="noopener">
                  ↗ {{ wm.lang() === 'zh' ? '访问' : 'Open' }}
                </a>
              </div>
            </div>
            <div class="bg-[#202020] border border-[#E95420]/60 rounded-lg p-4 mt-4">
              <div class="text-[15px] font-medium text-white">{{ wm.lang() === 'zh' ? '📍 求职意向与到岗状态' : '📍 Job Target & Availability' }}</div>
              <div class="text-[13px] text-[#d6d6d6] mt-1.5">
                {{ wm.lang() === 'zh'
                  ? '期望岗位：高级 Java 工程师 / 开发组长 / 架构师 ｜ 期望城市：重庆 / 成都 ｜ 状态：随时到岗，欢迎技术交流与面试邀约！'
                  : 'Target Roles: Senior Java Engineer / Tech Lead / Architect | Location: Chongqing / Chengdu | Status: Available immediately.' }}
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class AboutComponent {
  @Input() standaloneSection: AboutSection | null = null;

  readonly wm = inject(WindowManagerService);
  readonly data = RESUME_DATA;
  readonly projectFilter = signal<'all' | 'telecom' | 'arch' | 'bigdata'>('all');

  readonly tabs: { id: AboutSection; icon: string; key: string }[] = [
    { id: 'about', icon: '👤', key: 'tab_about' },
    { id: 'experience', icon: '💼', key: 'tab_exp' },
    { id: 'skills', icon: '⚡', key: 'tab_skills' },
    { id: 'projects', icon: '🚀', key: 'tab_projects' },
    { id: 'contact', icon: '✉️', key: 'tab_contact' }
  ];

  readonly filters: { id: 'all' | 'telecom' | 'arch' | 'bigdata'; zh: string; en: string }[] = [
    { id: 'all', zh: '全部 (9)', en: 'All (9)' },
    { id: 'telecom', zh: '通信与高并发 (3)', en: 'Messaging & High-QPS (3)' },
    { id: 'arch', zh: '架构与中台 (4)', en: 'Architecture & ERP (4)' },
    { id: 'bigdata', zh: '大数据与GIS (2)', en: 'Big Data & GIS (2)' }
  ];

  get showSidebar(): boolean {
    return this.standaloneSection === null;
  }

  get activeSection(): AboutSection {
    return this.standaloneSection ?? this.wm.aboutTab();
  }

  filteredProjects() {
    const f = this.projectFilter();
    return this.data.projects.filter(p => f === 'all' || p.cat === f);
  }

  printResume(): void {
    window.print();
  }
}
