/**
 * AZMEUS — Internationalization (i18n) Module
 * Authentic bilingual experience: English (EN) and Portuguese (PT)
 * Fully compliant, legally protected desktop launcher & library manager
 */

const translations = {
  pt: {
    // Banner & Alpha Reminder
    alphaPill: "Alpha 1.0",
    bannerText: "A primeira versão pública do AZMEUS está disponível! Versão de Acesso Antecipado Alpha 1.0 para Windows.",
    bannerLink: "Baixar Alpha (.exe) >",

    // Subnav
    navOverview: "Visão Geral",
    navFeatures: "Recursos",
    navBigPicture: "Big Picture",
    navLibrary: "Biblioteca",
    navLegal: "Termos & Legal",
    navFaq: "FAQ",
    navDownloadBtn: "Baixar Alpha",

    // Hero Section
    heroAlphaBannerTag: "PRIMEIRO RELEASE • ALPHA 1.0",
    heroAlphaBannerText: "Versão de teste e acesso antecipado em desenvolvimento contínuo",
    heroHeadlinePart1: "A Tua Vault Gamer.",
    heroHeadlinePart2: "Organização Absoluta.",
    heroDescription: "O launcher desktop e organizador universal de alta performance para PC. Gestão centralizada da tua biblioteca de jogos, suporte nativo a recompilações de consolas, modo Big Picture a 60 FPS com comando e acompanhamento local de estatísticas.",
    heroBtnDownload: "Baixar AZMEUS Alpha (x64)",
    heroBtnGithub: "Ver no GitHub",
    
    // Alpha Reminder Card in Hero
    alphaNoticeTitle: "Nota de Lançamento — Versão Alpha (1º Release Público)",
    alphaNoticeBody: "O AZMEUS encontra-se na sua fase Alpha inicial de desenvolvimento. A interface principal, a navegação em modo Big Picture e o organizador de biblioteca local já estão totalmente operacionais. Como se trata de uma versão preliminar de testes, o teu feedback é essencial para o aprimoramento contínuo.",

    // Specs Pills
    specWindows: "Windows 11 & 10 (64-bit)",
    specCatalog: "Leitor Universal de Bibliotecas",
    specEngine: "Rust & Tauri v2 Nativo",
    specPrivacy: "100% Local • Zero Telemetria",

    // Bento Features Section
    featuresTag: "ARQUITETURA & RECURSOS",
    featuresTitle: "Construído para organizar e jogar no PC.",
    featuresSubtitle: "Uma experiência moderna e minimalista que unifica a tua biblioteca pessoal de jogos, portas de emulação e estatísticas num só cofre futurista.",

    // Bento 1: Universal Launcher
    bento1Title: "Organizador e Leitor Universal de Jogos",
    bento1Desc: "Interface unificada para catalogar e iniciar todos os teus jogos instalados, com deteção automática de metadados, capas em alta definição, classificação e tempos de jogo estimados.",
    bento1Tag1: "Gestor Local de Biblioteca",
    bento1Tag2: "Metadados SteamGridDB",
    bento1Tag3: "Filtros Avançados",

    // Bento 2: Local Playtime & Stats
    bento2Title: "Registo Local de Tempo & Conquistas",
    bento2Desc: "Acompanhamento preciso das tuas horas de jogo e estatísticas locais. Notificações cyber com feedback sonoro melódico ao atingir marcos no teu perfil de jogador.",
    bento2Tag1: "Tempo de Jogo em Tempo Real",
    bento2Tag2: "Progressão de Nível & XP",
    bento2Tag3: "Chimes de Áudio Web Audio",

    // Bento 3: Big Picture
    bento3Title: "Modo Big Picture Nativo a 60 FPS",
    bento3Desc: "Experiência de consola a 10 pés com navegação espacial por D-Pad, anéis de foco ciano neon, transições cinematográficas e suporte plug-and-play para comandos Xbox e DualSense.",
    bento3Tag1: "Navegação Espacial por Comando",
    bento3Tag2: "Fluidez 60 FPS na TV",
    bento3Tag3: "Xbox / DualSense",

    // Bento 4: PC Recomp
    bento4Title: "Suporte Nativo a PC Recompilations",
    bento4Desc: "Integração direta com projetos modernos de recompilação estática de consolas (como Zelda: Majora's Mask PC Recomp), permitindo taxas de quadro nativas de 60/120 FPS e suporte a ecrãs ultrawide.",
    bento4Tag1: "Recompilações Nativas",
    bento4Tag2: "Suporte Ultrawide",
    bento4Tag3: "Zero Emulação Pesada",

    // Bento 5: High Performance
    bento5Title: "Ultra Leve & Baixo Consumo de Recursos",
    bento5Desc: "Construído sobre o motor nativo Rust e Tauri v2, consumindo apenas uma fração da memória RAM em comparação com clientes pesados baseados em navegadores embutidos.",

    // Bento 6: Zero Telemetria
    bento6Title: "100% Local & Sem Espionagem",
    bento6Desc: "A aplicação não recolhe dados pessoais, não possui anúncios e não realiza rastreamento de comportamento. A tua biblioteca e as tuas informações permanecem estritamente no teu computador.",

    // Comparison Table
    compTag: "COMPARATIVO",
    compTitle: "Porquê escolher o AZMEUS?",
    compSubtitle: "Uma comparação honesta focada em desempenho e usabilidade de desktop.",
    compColFeature: "Recurso / Capacidade",
    compColAzmeus: "AZMEUS (Alpha)",
    compColSteam: "Steam / Epic",
    compColHydra: "Hydra Launcher",
    compColGog: "GOG Galaxy",

    compRow1Title: "Arquitetura e Motor do Desktop",
    compRow1Azmeus: "Rust & Tauri v2 Nativo",
    compRow1Steam: "Chromium Embedded Framework",
    compRow1Hydra: "Electron / Node.js",
    compRow1Gog: "Chromium Embedded",

    compRow2Title: "Consumo Médio de Memória RAM",
    compRow2Azmeus: "~35 MB RAM",
    compRow2Steam: "600 MB - 1.2 GB RAM",
    compRow2Hydra: "250 - 450 MB RAM",
    compRow2Gog: "300 - 600 MB RAM",

    compRow3Title: "Modo Big Picture a 60 FPS com Comando",
    compRow3Azmeus: "Sim (Interface 10-foot dedicada)",
    compRow3Steam: "Sim (Modo Big Picture pesado)",
    compRow3Hydra: "Não",
    compRow3Gog: "Não",

    compRow4Title: "Suporte Nativo a PC Recompilations",
    compRow4Azmeus: "Sim (Recomp Launcher integrado)",
    compRow4Steam: "Não",
    compRow4Hydra: "Não",
    compRow4Gog: "Não",

    compRow5Title: "Telemetria & Rastreamento em Segundo Plano",
    compRow5Azmeus: "Zero (100% Local e Privado)",
    compRow5Steam: "Telemetria ativa da plataforma",
    compRow5Hydra: "Métricas de uso",
    compRow5Gog: "Telemetria analítica",

    // Legal & Disclaimer Section (Protective Legal Shield)
    legalTag: "AVISO LEGAL & ISENÇÃO DE RESPONSABILIDADE",
    legalTitle: "Termos Legais e Isenção de Responsabilidade",
    legalSubtitle: "O AZMEUS é um software de código aberto concebido estritamente para gestão pessoal de bibliotecas e leitura de metadados.",
    
    legalCard1Title: "1. Natureza do Software (Apenas Cliente/Leitor)",
    legalCard1Text: "O AZMEUS é estritamente uma aplicação de interface do utilizador (frontend/client-side) e gestor de ficheiros locais. A aplicação NÃO armazena, NÃO hospeda, NÃO distribui, NÃO envia e NÃO fornece acesso a quaisquer ficheiros de jogos, cópias de segurança, imagens ISO, ROMs ou conteúdos protegidos por direitos de autor nos seus próprios servidores ou repositórios.",

    legalCard2Title: "2. Responsabilidade Exclusiva do Utilizador",
    legalCard2Text: "Os utilizadores são os únicos e exclusivos responsáveis pela legalidade de quaisquer jogos, ficheiros, fontes de informação ou bibliotecas locais que decidam gerir ou vincular através da aplicação. O autor e os colaboradores do AZMEUS não aprovam, não incentivam e não apoiam a violação de direitos de propriedade intelectual.",

    legalCard3Title: "3. Marcas Registadas & Direitos de Autor",
    legalCard3Text: "Todos os nomes de jogos, logótipos, marcas comerciais, capturas de ecrã e imagens exibidos neste website ou no software destinam-se exclusivamente a fins ilustrativos, de identificação e referência editorial. Todos os direitos pertencem aos seus respetivos titulares e estúdios.",

    legalCard4Title: "4. Notificação DMCA & Conformidade",
    legalCard4Text: "Uma vez que o desenvolvedor do AZMEUS não opera servidores de armazenamento nem distribui ficheiros protegidos, qualquer questão relativa a conteúdos alojados por terceiros deve ser endereçada diretamente aos respetivos anfitriões na web.",

    // FAQ Section
    faqTag: "DÚVIDAS FREQUENTES",
    faqTitle: "Perguntas Frequentes",
    faqSubtitle: "Tudo o que precisas de saber sobre a aplicação e a sua utilização.",

    faqQ1: "O que é o AZMEUS?",
    faqA1: "O AZMEUS é um launcher desktop e gestor de bibliotecas de jogos de alta performance para Windows. O seu objetivo é proporcionar uma interface futurista, escura e ultra leve para organizar, iniciar e acompanhar jogos de PC e portes de recompilação num só local.",

    faqQ2: "O AZMEUS hospeda ou distribui jogos?",
    faqA2: "Não, absolutamente não. O AZMEUS funciona como um leitor e organizador local (semelhante ao Playnite ou ao Kodi). Não hospeda, não possui servidores de ficheiros e não fornece downloads de jogos próprios.",

    faqQ3: "O que significa ser uma versão 'Alpha'?",
    faqA3: "Significa que este é o primeiro release oficial público do AZMEUS para testes da comunidade. As funcionalidades principais (gestor de biblioteca, modo Big Picture, metadados visuais e temporizador de jogo) estão ativas e funcionais, mas melhorias de desempenho e novas opções de personalização continuarão a ser lançadas regularmente.",

    faqQ4: "O AZMEUS é gratuito e de código aberto?",
    faqA4: "Sim! O projeto é 100% gratuito e focado na privacidade dos jogadores de PC.",

    faqQ5: "Quais são os requisitos mínimos de sistema?",
    faqA5: "Windows 10 ou Windows 11 (64-bit), Microsoft Edge WebView2 Runtime (pré-instalado no Windows moderno), processador Dual-Core de 64-bit e 4 GB de memória RAM.",

    // Footer
    footerDesc: "O cofre gaming definitivo e launcher desktop de alta performance para organização de bibliotecas de PC.",
    footerProduct: "PRODUTO",
    footerCommunity: "COMUNIDADE",
    footerLegal: "LEGAL & DMCA",
    footerDisclaimer: "O AZMEUS é um organizador desktop local de código aberto. Não hospeda, não faz espelhamento e não distribui ficheiros protegidos por direitos autorais. Todas as marcas pertencem aos seus respetivos detentores.",
    footerRights: "Desenvolvido com excelência por Ghost-Faith. Todos os direitos reservados."
  },

  en: {
    // Banner & Alpha Reminder
    alphaPill: "Alpha 1.0",
    bannerText: "The first public release of AZMEUS is now live! Early Access Alpha 1.0 for Windows.",
    bannerLink: "Download Alpha (.exe) >",

    // Subnav
    navOverview: "Overview",
    navFeatures: "Features",
    navBigPicture: "Big Picture",
    navLibrary: "Library",
    navLegal: "Legal & Terms",
    navFaq: "FAQ",
    navDownloadBtn: "Download Alpha",

    // Hero Section
    heroAlphaBannerTag: "FIRST RELEASE • ALPHA 1.0",
    heroAlphaBannerText: "Early access preview release under active development",
    heroHeadlinePart1: "Your Gaming Vault.",
    heroHeadlinePart2: "Absolute Organization.",
    heroDescription: "The high-performance, dark-themed universal gaming launcher and library manager for PC. Centralized game organization, native console recompilation support, a 60 FPS Big Picture mode with controller support, and local playtime analytics.",
    heroBtnDownload: "Download AZMEUS Alpha (x64)",
    heroBtnGithub: "View on GitHub",
    
    // Alpha Reminder Card in Hero
    alphaNoticeTitle: "Release Notice — Alpha Version (1st Public Release)",
    alphaNoticeBody: "AZMEUS is currently in its initial Alpha phase of development. The primary desktop UI, 60 FPS Big Picture controller mode, and local library organization are fully operational. As an early preview release, your feedback is essential for continuous refinement.",

    // Specs Pills
    specWindows: "Windows 11 & 10 (64-bit)",
    specCatalog: "Universal Library Reader",
    specEngine: "Native Rust & Tauri v2",
    specPrivacy: "100% Local • Zero Telemetry",

    // Bento Features Section
    featuresTag: "ARCHITECTURE & FEATURES",
    featuresTitle: "Engineered to organize and play on PC.",
    featuresSubtitle: "A modern, minimalist experience bringing together your personal game library, recompilation ports, and statistics in one futuristic vault.",

    // Bento 1: Universal Launcher
    bento1Title: "Universal Game Organizer & Metadata Reader",
    bento1Desc: "A unified interface to catalog and launch your installed games, featuring automatic metadata discovery, high-definition covers, ratings, and estimated completion times.",
    bento1Tag1: "Local Library Manager",
    bento1Tag2: "SteamGridDB Metadata",
    bento1Tag3: "Advanced Filters",

    // Bento 2: Local Playtime & Stats
    bento2Title: "Local Playtime & Milestone Tracking",
    bento2Desc: "Accurate local tracking of gameplay hours and personal milestones. Cyber toasts with melodic Web Audio sound effects as your profile advances.",
    bento2Tag1: "Real-Time Playtime",
    bento2Tag2: "Level & XP Progression",
    bento2Tag3: "Web Audio Melodic Chimes",

    // Bento 3: Big Picture
    bento3Title: "Cinematic 60 FPS Big Picture Mode",
    bento3Desc: "A dedicated 10-foot console UI with 60 FPS D-Pad spatial navigation, cyan neon focus rings, cinematic transitions, and plug-and-play support for Xbox and DualSense controllers.",
    bento3Tag1: "Spatial Gamepad Navigation",
    bento3Tag2: "Fluid 60 FPS on TV",
    bento3Tag3: "Xbox / DualSense",

    // Bento 4: PC Recomp
    bento4Title: "Native PC Recompilation Support",
    bento4Desc: "Direct integration with modern static console recompilation projects (such as Zelda: Majora's Mask PC Recomp), unlocking native 60/120 FPS framerates and ultrawide screen ratios.",
    bento4Tag1: "Native Recompilations",
    bento4Tag2: "Ultrawide Support",
    bento4Tag3: "Zero Heavy Emulation",

    // Bento 5: High Performance
    bento5Title: "Ultra Lightweight & Low Resource Footprint",
    bento5Desc: "Engineered on top of native Rust and Tauri v2, using merely a fraction of the system RAM compared to heavy Chromium-based launcher clients.",

    // Bento 6: Zero Telemetry
    bento6Title: "100% Local & Telemetry-Free",
    bento6Desc: "The application collects zero personal data, features no advertisements, and conducts no background tracking. Your library and gameplay statistics stay strictly on your local PC.",

    // Comparison Table
    compTag: "COMPARISON",
    compTitle: "Why choose AZMEUS?",
    compSubtitle: "An honest desktop comparison focused on performance and usability.",
    compColFeature: "Feature / Capability",
    compColAzmeus: "AZMEUS (Alpha)",
    compColSteam: "Steam / Epic",
    compColHydra: "Hydra Launcher",
    compColGog: "GOG Galaxy",

    compRow1Title: "Desktop Engine & Architecture",
    compRow1Azmeus: "Native Rust & Tauri v2",
    compRow1Steam: "Chromium Embedded Framework",
    compRow1Hydra: "Electron / Node.js",
    compRow1Gog: "Chromium Embedded",

    compRow2Title: "Average RAM Footprint",
    compRow2Azmeus: "~35 MB RAM",
    compRow2Steam: "600 MB - 1.2 GB RAM",
    compRow2Hydra: "250 - 450 MB RAM",
    compRow2Gog: "300 - 600 MB RAM",

    compRow3Title: "60 FPS Big Picture Controller Mode",
    compRow3Azmeus: "Yes (Dedicated 10-foot UI)",
    compRow3Steam: "Yes (Heavy Big Picture)",
    compRow3Hydra: "No",
    compRow3Gog: "No",

    compRow4Title: "Native PC Recompilation Support",
    compRow4Azmeus: "Yes (Integrated Recomp launcher)",
    compRow4Steam: "No",
    compRow4Hydra: "No",
    compRow4Gog: "No",

    compRow5Title: "Background Telemetry & Analytics",
    compRow5Azmeus: "Zero (100% Local & Private)",
    compRow5Steam: "Active platform analytics",
    compRow5Hydra: "Usage metrics",
    compRow5Gog: "Analytics telemetry",

    // Legal & Disclaimer Section (Protective Legal Shield)
    legalTag: "LEGAL NOTICE & DISCLAIMER",
    legalTitle: "Legal Terms & Safe Harbor Compliance",
    legalSubtitle: "AZMEUS is open-source software created strictly for personal library organization and metadata reading.",
    
    legalCard1Title: "1. Software Nature (Client / Reader Only)",
    legalCard1Text: "AZMEUS is strictly a client-side user interface and local file organizer. The software DOES NOT host, store, mirror, distribute, upload, or transmit any game files, ISOs, ROMs, or copyrighted intellectual property on any servers or repositories.",

    legalCard2Title: "2. Sole User Responsibility",
    legalCard2Text: "Users are exclusively and strictly responsible for the legality of any files, feeds, or local game installations they configure or manage within the software. The developer and contributors of AZMEUS do not endorse, promote, or encourage copyright infringement.",

    legalCard3Title: "3. Trademarks & Fair Use",
    legalCard3Text: "All game titles, logos, trademarks, and artwork featured in screenshots or metadata are the exclusive property of their respective copyright owners. They are used strictly for informational, identification, and editorial showcase purposes under fair use.",

    legalCard4Title: "4. DMCA Notice & Safe Harbor",
    legalCard4Text: "Because AZMEUS is a client-side offline tool with no hosted content or servers, any inquiries regarding third-party files must be addressed directly to the third-party providers hosting those files.",

    // FAQ Section
    faqTag: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Everything you need to know about the software and its intended usage.",

    faqQ1: "What is AZMEUS?",
    faqA1: "AZMEUS is an ultra-fast, dark-themed desktop gaming launcher and library manager for Windows. It provides a sleek, resource-friendly interface to organize, launch, and track PC games and recompilation ports in one place.",

    faqQ2: "Does AZMEUS host or distribute games?",
    faqA2: "No, absolutely not. AZMEUS acts purely as a local frontend reader (similar to Playnite or Kodi). It does not host files, operates no storage servers, and provides no game downloads.",

    faqQ3: "What does it mean that this is an 'Alpha' release?",
    faqA3: "It indicates that this is the first public community preview of AZMEUS. Core functionality (game management, 60 FPS Big Picture mode, visual metadata, and playtime tracking) is active and stable, with continuous updates and optimizations planned.",

    faqQ4: "Is AZMEUS free and open-source?",
    faqA4: "Yes! AZMEUS is 100% free, telemetry-free, and dedicated to the PC gaming community.",

    faqQ5: "What are the minimum system requirements?",
    faqA5: "Windows 10 or Windows 11 (64-bit), Microsoft Edge WebView2 Runtime (standard on modern Windows), a 64-bit Dual-Core CPU, and 4 GB of RAM.",

    // Footer
    footerDesc: "The ultimate privacy-first desktop gaming vault and high-performance library organizer for PC gamers.",
    footerProduct: "PRODUCT",
    footerCommunity: "COMMUNITY",
    footerLegal: "LEGAL & DMCA",
    footerDisclaimer: "AZMEUS is an open-source desktop library organizer. It does not host, mirror, or distribute copyrighted files. All trademarks and registered names belong to their respective holders.",
    footerRights: "Engineered with passion by Ghost-Faith. All rights reserved."
  }
};
