<p align="center">
  <img src="assets/images/app-icon.png" width="128" alt="AZMEUS Logo" />
</p>

# AZMEUS — Official Website

[![Desktop App Release](https://img.shields.io/badge/Desktop%20Release-Setup%20Installer-green.svg)](https://github.com/GhostFaith/AZMEUS/releases/latest)
[![Live Site](https://img.shields.io/badge/Live%20Site-Online-blue.svg)](https://azmeus.vercel.app/)

Official presentation website for **AZMEUS** (Dark Gaming Vault & Universal Desktop Launcher), designed for unified organization of local game libraries, static console recompilation support, and 60 FPS Big Picture mode with controller support.

---

## 📥 Official Release Downloads

Download the latest **Setup Installer** from the [GitHub Releases](https://github.com/GhostFaith/AZMEUS/releases/latest) page:

- **Setup Installer**: [`AZMEUS Setup` (GitHub Releases)](https://github.com/GhostFaith/AZMEUS/releases/latest)
- **Live Website**: [https://azmeus.vercel.app/](https://azmeus.vercel.app/)

> [!NOTE]
> Always use the **Setup Installer** (e.g., `AZMEUS_x.x.x_x64-setup.exe`) rather than a standalone `.exe`, as the installer bundles/ensures the required **Microsoft Edge WebView2** runtime (`WebView2Loader.dll`) needed for AZMEUS to launch.

---

## 🛡️ Legal Notice & Compliance

**AZMEUS** is strictly a user-interface application (*frontend/client-side*) and local file manager.

- **No Hosting**: The software does NOT host, store, mirror, distribute, or provide any game files, backups, ISO images, ROMs, or copyrighted content on its own servers or repositories.
- **Responsibility**: Users are solely responsible for the legality of any libraries or files they choose to manage on their personal machine.
- **Trademarks**: All game names, images, and trademarks displayed are intended solely for identification, illustration, and editorial reference purposes.

---

## 🚀 Running Locally

### Option 1: Via Node.js
```bash
node serve.js
```
Open `http://localhost:3000` in your browser.

### Option 2: Open Directly
You can open `index.html` directly in any modern web browser.

---

## 📦 Repository Structure
```
AZMEUS-website/
├── index.html                # Main website page
├── AZMEUS-v1.0.0-alpha.exe   # Alpha release executable binary
├── AZMEUS.exe                # Release executable binary
├── render.yaml               # Safe static configuration for Render.com
├── vercel.json               # Vercel configuration
├── netlify.toml              # Netlify configuration
├── package.json              # NPM configuration (zero external dependencies)
├── serve.js                  # Standalone HTTP static server
├── assets/
│   └── images/               # Real screenshots and official app logo
├── styles/
│   ├── main.css              # Main layout, typography, and OLED theme
│   ├── components.css        # Bento grid, buttons, tables, and legal terms
│   └── animations.css        # Pulse, aura, and scroll-reveal animations
└── scripts/
    ├── i18n.js               # Bilingual module (Portuguese / English)
    └── main.js               # Scroll reveal, simulator, and Web Audio chime
```
