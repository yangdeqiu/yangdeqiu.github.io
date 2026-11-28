# Ubuntu Portfolio - 杨德秋 (Yang Deqiu)

A personal portfolio website with an **Ubuntu 22.04 (Jammy Jellyfish) GNOME Desktop** theme built with **Angular 19**, **TypeScript**, and **Tailwind CSS**, deployed at [https://yangdeqiu.github.io/](https://yangdeqiu.github.io/).

## Tech Stack

- **Angular 19** — Standalone components & Signals-based reactive state management
- **TypeScript** — Type-safe resume data & window manager service
- **Tailwind CSS** — Utility-first styling with authentic Ubuntu Yaru theme assets
- **GitHub Actions** — Automated production build and GitHub Pages deployment

## Features

- Ubuntu 22.04 GNOME Desktop simulation (Top bar, Left Dock, Desktop shortcuts, Activities search)
- Bilingual support (**简体中文 / English**)
- Draggable, minimizable, maximizable floating windows (`WindowManagerService`)
- Interactive **About / Experience / Skills / Projects / Contact** views + PDF Print mode
- Interactive Ubuntu Terminal (`ydq@ubuntu:~$`) with virtual filesystem & app launcher commands
- Embedded **Google Chrome** (Google / Bing switch) and **Visual Studio Code** (GitHub1s)

## Local Development

```bash
npm install
npm start
```
