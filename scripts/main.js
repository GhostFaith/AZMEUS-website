/**
 * AZMEUS — Main Website Script (Apple-Cyber Aesthetic & Interactions)
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Language State & Translation Engine (i18n)
  // =========================================================================
  const savedLang = localStorage.getItem('azmeus_site_lang');
  const browserLang = (navigator.language || navigator.userLanguage || 'pt').toLowerCase();
  let currentLang = savedLang || (browserLang.startsWith('pt') ? 'pt' : 'en');

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'pt';
    currentLang = lang;
    localStorage.setItem('azmeus_site_lang', lang);

    const dict = translations[lang];

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Update Language Pill indicator
    document.querySelectorAll('.lang-indicator-en').forEach(el => {
      el.classList.toggle('active-lang', lang === 'en');
    });
    document.querySelectorAll('.lang-indicator-pt').forEach(el => {
      el.classList.toggle('active-lang', lang === 'pt');
    });

    document.documentElement.setAttribute('lang', lang);
  }

  // Bind Language Toggle Buttons
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const newLang = currentLang === 'pt' ? 'en' : 'pt';
      applyLanguage(newLang);
      try {
        if (typeof window.va === 'function') {
          window.va('event', { name: 'language_change', data: { lang: newLang } });
        }
      } catch (e) {}
    });
  });

  // Apply initial language
  applyLanguage(currentLang);

  // =========================================================================
  // 2. IntersectionObserver for Smooth Scroll Reveal
  // =========================================================================
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    document.querySelectorAll('.reveal-on-scroll, .reveal-scale').forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal-on-scroll, .reveal-scale').forEach(el => {
      el.classList.add('is-revealed');
    });
  }

  // =========================================================================
  // 3. Scroll Spy for Product Subnav
  // =========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.subnav-menu .subnav-link');

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 140;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // =========================================================================
  // 4. Mobile Menu Drawer Toggle
  // =========================================================================
  const mobileToggle = document.getElementById('mobileSubnavToggle');
  const mobileDropdown = document.getElementById('mobileSubnavDropdown');

  if (mobileToggle && mobileDropdown) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDropdown.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    mobileDropdown.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDropdown.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 5. FAQ Accordion Toggle
  // =========================================================================
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.faq-item');
      if (!parent) return;

      const wasOpen = parent.classList.contains('is-open');
      
      // Optional: close other open items for accordion behavior
      document.querySelectorAll('.faq-item.is-open').forEach(item => {
        if (item !== parent) item.classList.remove('is-open');
      });

      parent.classList.toggle('is-open', !wasOpen);
    });
  });

  // =========================================================================
  // 6. Interactive Game Search Simulator
  // =========================================================================
  const sampleGames = [
    {
      title: "WipEout Omega Collection",
      cover: "assets/images/bigpicture-showcase.jpg",
      sources: "PC Recompilation Port • 60 FPS Nativo",
      rating: "★ 5.0",
      size: "4.2 GB"
    },
    {
      title: "Call of Duty 3",
      cover: "assets/images/desktop-showcase.jpg",
      sources: "Shooter • Destaque do Launcher • Local",
      rating: "★ 4.9",
      size: "378 MB"
    },
    {
      title: "Zelda: Ocarina of Time Recomp",
      cover: "assets/images/bigpicture-showcase.jpg",
      sources: "Native N64 C Recompilation • Ultrawide",
      rating: "★ 5.0",
      size: "120 MB"
    },
    {
      title: "The Sims 4",
      cover: "assets/images/desktop-showcase.jpg",
      sources: "Simulação • Biblioteca Local Integrada",
      rating: "★ 5.0",
      size: "24 GB"
    },
    {
      title: "No Man's Sky",
      cover: "assets/images/desktop-showcase.jpg",
      sources: "Ação & Exploração Espacial • Local",
      rating: "★ 5.0",
      size: "16 GB"
    },
    {
      title: "Lords of the Fallen",
      cover: "assets/images/desktop-showcase.jpg",
      sources: "RPG de Ação • Coleção Pessoal",
      rating: "★ 5.0",
      size: "35 GB"
    }
  ];

  const searchInput = document.getElementById('simSearchInput');
  const resultsContainer = document.getElementById('simResultsContainer');

  function renderSearchResults(query = '') {
    if (!resultsContainer) return;
    const q = query.trim().toLowerCase();

    const filtered = sampleGames.filter(g => 
      !q || g.title.toLowerCase().includes(q) || g.sources.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
          Nenhum jogo de demonstração encontrado com "${query}".
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = filtered.slice(0, 4).map(game => `
      <div class="interactive-result-item">
        <div class="interactive-result-left">
          <div style="width: 44px; height: 32px; background: #162030; border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--accent-cyan); font-weight: 800; font-size: 10px;">
            AZM
          </div>
          <div>
            <div class="interactive-result-title">${game.title}</div>
            <div class="interactive-result-sources">${game.sources}</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span style="font-family: var(--font-mono); font-size: 0.8rem; color: #10b981; font-weight: 800;">${game.rating}</span>
          <span class="btn-badge">${game.size}</span>
        </div>
      </div>
    `).join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
    renderSearchResults('');
  }

  // =========================================================================
  // 7. Authentic Web Audio Achievement Chime
  // (Exact reproduction of AZMEUS audio synthesizer in js/core/app-core.js)
  // =========================================================================
  const chimeBtn = document.getElementById('playChimeBtn');
  const chimeStatus = document.getElementById('chimeStatusText');

  function playAchievementChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Melodic notes: C5 (523.25), E5 (659.25), G5 (783.99), C6 (1046.50)
      const notes = [523.25, 659.25, 783.99, 1046.50];
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.36);
      });

      if (chimeStatus) {
        chimeStatus.style.display = 'block';
        chimeStatus.style.color = '#00f0ff';
        const dict = translations[currentLang] || translations.pt;
        chimeStatus.textContent = dict.simChimePlayed;
        setTimeout(() => {
          chimeStatus.style.display = 'none';
        }, 4000);
      }
    } catch (err) {
      console.warn('Audio Context blocked or unsupported:', err);
    }
  }

  if (chimeBtn) {
    chimeBtn.addEventListener('click', playAchievementChime);
  }

  // =========================================================================
  // 8. Smart Download Handler & GitHub Latest Release Sync
  // =========================================================================
  let currentReleaseVersion = 'v1.1.0-alpha';

  function applyReleaseData(version, downloadUrl) {
    if (!version) return;
    currentReleaseVersion = version;

    if (downloadUrl) {
      document.querySelectorAll('.download-btn-link').forEach(link => {
        link.setAttribute('href', downloadUrl);
      });
    }

    document.querySelectorAll('.btn-badge').forEach(badge => {
      badge.textContent = currentReleaseVersion;
    });

    const footerTag = document.querySelector('.footer-bottom .subnav-brand-tag');
    if (footerTag) {
      footerTag.textContent = currentReleaseVersion.toUpperCase();
    }

    const alphaPill = document.querySelector('[data-i18n="alphaPill"]');
    if (alphaPill) {
      alphaPill.textContent = currentReleaseVersion;
    }

    const heroTag = document.querySelector('[data-i18n="heroAlphaBannerTag"]');
    if (heroTag) {
      heroTag.textContent = heroTag.textContent.replace(/ALPHA\s*1\.0|V\d+\.\d+\.\d+(-[A-Z0-9]+)?/i, currentReleaseVersion.toUpperCase());
    }

    const bannerText = document.querySelector('[data-i18n="bannerText"]');
    if (bannerText) {
      bannerText.textContent = bannerText.textContent.replace(/Alpha\s*1\.0|v\d+\.\d+\.\d+(-[a-z0-9]+)?/i, currentReleaseVersion);
    }
  }

  // Apply cached release immediately to prevent version flash on refresh
  try {
    const cached = JSON.parse(localStorage.getItem('azmeus_latest_release') || 'null');
    if (cached && cached.version) {
      applyReleaseData(cached.version, cached.downloadUrl);
    }
  } catch (err) {}

  async function syncLatestGitHubRelease() {
    const repo = 'GhostFaith/AZMEUS';
    try {
      let res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
      let release = res.ok ? await res.json() : null;

      // Fallback to /releases if /latest returns 404 (e.g. when only pre-releases exist)
      if (!release) {
        res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=1`);
        if (res.ok) {
          const list = await res.json();
          release = Array.isArray(list) && list.length > 0 ? list[0] : null;
        }
      }

      if (!release || !release.tag_name) return;

      const exeAsset = Array.isArray(release.assets)
        ? release.assets.find(a => a.name && a.name.toLowerCase().endsWith('.exe'))
        : null;
      const downloadUrl = exeAsset ? exeAsset.browser_download_url : release.html_url;

      applyReleaseData(release.tag_name, downloadUrl);

      try {
        localStorage.setItem('azmeus_latest_release', JSON.stringify({
          version: release.tag_name,
          downloadUrl
        }));
      } catch (err) {}
    } catch (err) {
      // Keep cached/static fallback URLs and version text if offline or rate-limited
    }
  }

  syncLatestGitHubRelease();

  document.querySelectorAll('.download-btn-link').forEach(link => {
    link.addEventListener('click', (e) => {
      // If hosted locally or on Render with local asset available, test or allow seamless download
      console.log(`Initiating download of AZMEUS ${currentReleaseVersion}...`);
      try {
        if (typeof window.va === 'function') {
          window.va('event', { name: 'download_alpha_clicked' });
        }
      } catch (err) {}
    });
  });
});
