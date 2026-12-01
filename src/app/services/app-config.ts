export type AppId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'contact'
  | 'terminal'
  | 'settings'
  | 'chrome'
  | 'vscode'
  | 'trash'
  | 'workday';

export interface AppDefinition {
  id: AppId;
  titleKey: string;
  dockLabelKey?: string;
  icon: string;
  width: number;
  height: number;
  x: number;
  y: number;
  showInDock?: boolean;
}

export const APPS: Record<AppId, AppDefinition> = {
  about: {
    id: 'about',
    titleKey: 'win_about',
    dockLabelKey: 'app_about',
    icon: 'assets/themes/Yaru/system/user-home.png',
    width: 820,
    height: 560,
    x: 130,
    y: 40,
    showInDock: true
  },
  terminal: {
    id: 'terminal',
    titleKey: 'win_terminal',
    dockLabelKey: 'app_terminal',
    icon: 'assets/themes/Yaru/apps/bash.png',
    width: 680,
    height: 430,
    x: 170,
    y: 80,
    showInDock: true
  },
  settings: {
    id: 'settings',
    titleKey: 'win_settings',
    dockLabelKey: 'app_settings',
    icon: 'assets/themes/Yaru/apps/gnome-control-center.png',
    width: 600,
    height: 410,
    x: 210,
    y: 95,
    showInDock: true
  },
  chrome: {
    id: 'chrome',
    titleKey: 'win_chrome',
    icon: 'assets/themes/Yaru/apps/chrome.png',
    width: 820,
    height: 530,
    x: 150,
    y: 55,
    showInDock: true
  },
  trash: {
    id: 'trash',
    titleKey: 'win_trash',
    dockLabelKey: 'app_trash',
    icon: 'assets/themes/Yaru/system/user-trash-full.png',
    width: 500,
    height: 340,
    x: 260,
    y: 120,
    showInDock: true
  },
  vscode: {
    id: 'vscode',
    titleKey: 'win_vscode',
    icon: 'assets/themes/Yaru/apps/vscode.png',
    width: 820,
    height: 530,
    x: 165,
    y: 65,
    showInDock: true
  },
  workday: {
    id: 'workday',
    titleKey: 'win_workday',
    dockLabelKey: 'app_workday',
    icon: 'assets/themes/Yaru/apps/workday-switch.svg',
    width: 920,
    height: 620,
    x: 110,
    y: 36,
    showInDock: true
  },
  experience: {
    id: 'experience',
    titleKey: 'win_experience',
    icon: 'assets/themes/Yaru/system/folder.png',
    width: 740,
    height: 520,
    x: 180,
    y: 64
  },
  projects: {
    id: 'projects',
    titleKey: 'win_projects',
    icon: 'assets/themes/Yaru/system/folder.png',
    width: 780,
    height: 540,
    x: 200,
    y: 54
  },
  skills: {
    id: 'skills',
    titleKey: 'win_skills',
    icon: 'assets/themes/Yaru/system/folder.png',
    width: 700,
    height: 500,
    x: 220,
    y: 72
  },
  contact: {
    id: 'contact',
    titleKey: 'win_contact',
    icon: 'assets/themes/Yaru/apps/gedit.png',
    width: 660,
    height: 420,
    x: 240,
    y: 90
  }
};

export interface DesktopShortcut {
  id: string;
  labelKey?: string;
  label?: string;
  icon: string;
  launchApp?: AppId;
  externalUrl?: string;
}

export const DESKTOP_SHORTCUTS: DesktopShortcut[] = [
  { id: 'about', labelKey: 'icon_about', icon: 'assets/themes/Yaru/system/user-home.png', launchApp: 'about' },
  { id: 'experience', labelKey: 'icon_exp', icon: 'assets/themes/Yaru/system/folder.png', launchApp: 'experience' },
  { id: 'projects', labelKey: 'icon_projects', icon: 'assets/themes/Yaru/system/folder.png', launchApp: 'projects' },
  { id: 'skills', labelKey: 'icon_skills', icon: 'assets/themes/Yaru/system/folder.png', launchApp: 'skills' },
  { id: 'contact', labelKey: 'icon_contact', icon: 'assets/themes/Yaru/apps/gedit.png', launchApp: 'contact' },
  { id: 'workday', labelKey: 'app_workday', icon: 'assets/themes/Yaru/apps/workday-switch.svg', launchApp: 'workday' },
  { id: 'github', label: 'GitHub', icon: 'assets/themes/Yaru/apps/github.png', externalUrl: 'https://github.com/yangdeqiu' },
  { id: 'blog', labelKey: 'icon_blog', icon: 'assets/themes/Yaru/system/user-home.png', externalUrl: 'https://www.cnblogs.com/coder-ydq' }
];
