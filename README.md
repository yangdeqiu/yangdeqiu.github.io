# 杨德秋 (Yang Deqiu) · Ubuntu 22.04 GNOME Desktop Portfolio

参考 `everoot.github.io` 风格的 **Ubuntu 22.04 (Jammy Jellyfish) GNOME 桌面交互式个人主页**，完整收录 **杨德秋 · 8年高级 Java 工程师 / 开发组长** 的履历、技术全景与核心项目，并支持 **中英双语一键切换**。

## ✨ 核心特性

- **Ubuntu 22.04 GNOME 桌面体验**：顶部 GNOME 状态栏（活动、实时时钟、中/英切换、系统快捷菜单）、左侧 Dock 栏、右上角桌面快捷方式、支持拖拽/最小化/最大化/关闭的浮动窗口。
- **关于杨德秋 (5 大标签页)**：个人简介、教育与 8 年工作履历、技术全景矩阵、9 大核心项目（支持分类筛选）、联系方式与一键打印/导出 PDF 简历。
- **交互式 Ubuntu 终端 (`ydq@ubuntu:~$`)**：支持 `help`、`ls`、`cat resume.txt`、`cat skills.json`、`about`、`projects`、`lang zh/en`、`sudo hire` 等指令及上下键历史记录。
- **内置应用**：系统设置（壁纸切换 + 语言切换）、VS Code 代码预览器、Google Chrome 书签页、回收站、活动全局应用搜索。

## 🌐 部署到 GitHub Pages

1. 在 GitHub 创建一个公开仓库（建议命名为 `<你的用户名>.github.io`，或任意仓库名）。
2. 在本项目根目录执行：
   ```bash
   git init
   git add .
   git commit -m "feat: Ubuntu desktop portfolio for Yang Deqiu"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开仓库的 **Settings -> Pages -> Build and deployment**，选择 **Deploy from a branch** -> `main` / `/ (root)`，保存后等待 1 分钟即可访问！
