# 🔊 ReadIt — Accessible Text-to-Speech Web App

Turn any text into clear speech with a beautiful, accessible UI.  
ReadIt supports voice, speed, and pitch controls, **offline voice commands** (no backend), and **Light/Dark/High-Contrast** themes.

<p align="left">
  <a href="https://nodejs.org/"><img alt="Node" src="https://img.shields.io/badge/Node-18%2B-3C873A?logo=node.js&logoColor=white"></a>
  <a href="https://vitejs.dev/"><img alt="Vite" src="https://img.shields.io/badge/Vite-React-646CFF?logo=vite&logoColor=white"></a>
  <a href="https://mui.com/"><img alt="MUI" src="https://img.shields.io/badge/UI-Material%20UI-0081CB?logo=mui&logoColor=white"></a>
  <a href="https://alphacephei.com/vosk/"><img alt="Vosk" src="https://img.shields.io/badge/STT-vosk--browser-ff6f3d"></a>
  <a href="#"><img alt="License" src="https://img.shields.io/badge/License-MIT-black"></a>
</p>

**Live:** _add-url-here_ • **Demo video:** _add-link_ • **Code:** this repo

---

## ✨ Features

- **TTS Controls** — choose voice, adjust **speed** & **pitch**, Play / Pause / Stop / Resume.
- **Offline Voice Commands** — works **without backend** using `vosk-browser` (WASM).  
  Say: **“play”**, **“pause”**, **“resume”**, **“stop”** — commands are detected even while reading.
- **A11y-first UI** — **Light / Dark / High-Contrast** themes, large touch targets, keyboard-friendly.
- **.txt Upload + Favorites** — paste or upload text, save to **Favorites**, settings persisted in **LocalStorage**.
- **Responsive** — mobile and desktop layouts with a clean header, hero, and footer.

---

## 🖼️ Screenshots

> Replace with your images (e.g., `/screenshots/hero.png`, `/screenshots/controls.png`)

| Hero & Header | Voice Commands | Controls & Favorites |
|---|---|---|
| ![Hero](screenshots/hero.png) | ![Voice](screenshots/voice-commands.png) | ![Controls](screenshots/controls.png) |

---

## 🛠️ Tech Stack

- **React (Vite)** + **Material UI** + **CSS Modules**
- **Web Speech API** (speech synthesis) + **vosk-browser** (offline speech-to-text in the browser)
- **LocalStorage** (favorites & preferences)

---

## 🚀 Quick Start

### 1) Clone & install

```bash
git clone https://github.com/<your-username>/readit.git
cd readit
npm i
