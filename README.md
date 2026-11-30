# AZMEUS — Website Oficial

[![Website Release](https://img.shields.io/badge/Release-v1.0.0--alpha-cyan.svg)](https://github.com/Ghost-Faith/AZMEUS-website/releases/tag/v1.0.0-alpha)
[![Desktop App Release](https://img.shields.io/badge/Desktop%20Release-AZMEUS.exe-green.svg)](https://github.com/Ghost-Faith/AZMEUS/releases/tag/v1.0.0-alpha)
[![GitHub Pages](https://img.shields.io/badge/Live%20Site-Online-blue.svg)](https://ghost-faith.github.io/AZMEUS-website/)

Website oficial de apresentação do **AZMEUS** (Dark Gaming Vault & Universal Desktop Launcher), concebido para organização unificada de bibliotecas locais de jogos, suporte a recompilações estáticas de consolas e modo Big Picture a 60 FPS com comando.

---

## 📥 Downloads Oficiais do Release (v1.0.0-alpha)

O executável desktop `AZMEUS.exe` (~24.4 MB) encontra-se disponível para download direto através dos canais de release oficiais:

- **Download via AZMEUS Principal**: [`AZMEUS.exe` (GitHub Release)](https://github.com/Ghost-Faith/AZMEUS/releases/download/v1.0.0-alpha/AZMEUS.exe)
- **Download via AZMEUS Website**: [`AZMEUS.exe` (Website Release)](https://github.com/Ghost-Faith/AZMEUS-website/releases/download/v1.0.0-alpha/AZMEUS.exe)
- **Página Online**: [https://ghost-faith.github.io/AZMEUS-website/](https://ghost-faith.github.io/AZMEUS-website/)

---

## 🛡️ Aviso Legal & Conformidade

O **AZMEUS** é estritamente uma aplicação de interface do utilizador (*frontend/client-side*) e gestor de ficheiros locais. 

- **Sem Hospedagem**: O software NÃO hospeda, NÃO armazena, NÃO espelha, NÃO distribui e NÃO disponibiliza quaisquer ficheiros de jogos, cópias de segurança, imagens ISO, ROMs ou conteúdos protegidos por direitos de autor nos seus próprios servidores ou repositórios.
- **Responsabilidade**: Os utilizadores são os únicos responsáveis pela legalidade de quaisquer bibliotecas ou ficheiros que decidam gerir na sua máquina pessoal.
- **Marcas Registadas**: Todos os nomes de jogos, imagens e marcas registadas exibidos destinam-se exclusivamente a fins de identificação, ilustração e referência editorial.

---

## 🚀 Como Executar Localmente

### Opção 1: Via Node.js
```bash
node serve.js
```
Aceda a `http://localhost:3000` no navegador.

### Opção 2: Abrir Diretamente
Pode abrir o arquivo `index.html` em qualquer navegador web moderno.

---

## 📦 Estrutura do Repositório
```
AZMEUS-website/
├── index.html               # Página principal do website
├── AZMEUS-v1.0.0-alpha.exe   # Binário executável do release Alpha
├── AZMEUS.exe               # Binário executável do release
├── render.yaml              # Configuração estática segura para Render.com
├── vercel.json              # Configuração para Vercel
├── netlify.toml             # Configuração para Netlify
├── package.json             # Configuração NPM (zero dependências externas)
├── serve.js                 # Servidor estático HTTP autónomo
├── assets/
│   └── images/              # Capturas de ecrã reais e logótipo oficial da aplicação
├── styles/
│   ├── main.css             # Layout principal, tipografia e tema OLED
│   ├── components.css       # Bento grid, botões, tabelas e termos legais
│   └── animations.css       # Animações de pulso, aura e revelação em scroll
└── scripts/
    ├── i18n.js              # Módulo bilíngue (Português / Inglês)
    └── main.js              # Revelação em scroll, simulador e Web Audio chime
```
