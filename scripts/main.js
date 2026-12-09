/**
 * AZMEUS — Main Website Script
 * Handles i18n, pointer-tracked spotlight grids, scroll-timeline fallbacks,
 * scoped view transitions in the interactive inspector, and navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Language State & Translation Engine (i18n)
  // =========================================================================
  const savedLang = localStorage.getItem('azmeus_site_lang');
  const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  let currentLang = savedLang || (browserLang.startsWith('pt') ? 'pt' : 'en');

  function applyLanguage(lang) {
    if (typeof translations === 'undefined' || !translations[lang]) lang = 'en';
    currentLang = lang;
    localStorage.setItem('azmeus_site_lang', lang);

    const dict = translations[lang] || {};

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('.lang-indicator-en').forEach(el => {
      el.classList.toggle('active-lang', lang === 'en');
    });
    document.querySelectorAll('.lang-indicator-pt').forEach(el => {
      el.classList.toggle('active-lang', lang === 'pt');
    });

    document.documentElement.setAttribute('lang', lang);
    splitHeadingWords();
    updateNavIndicator();
    if (typeof currentReleaseVersion !== 'undefined' && currentReleaseVersion) {
      applyReleaseData(currentReleaseVersion, currentDownloadUrl);
    }
  }

  function splitHeadingWords() {
    document.querySelectorAll('[data-split-words]').forEach(el => {
      const text = el.textContent.trim();
      if (!text) return;
      el.setAttribute('aria-label', text);
      const words = text.split(/\s+/);
      el.innerHTML = words
        .map((word, idx) =>
          `<span class="split-word-mask" aria-hidden="true"><span class="split-word-inner" style="--word-i:${idx}">${word}</span></span>`
        )
        .join(' ');
    });
  }

  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
    });
  });

  // =========================================================================
  // 2. Pointer-Tracked Hairline Spotlight Grids & Button Sheen
  // =========================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    document.querySelectorAll('.spotlight-grid').forEach(grid => {
      let rect = grid.getBoundingClientRect();
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => {
          rect = grid.getBoundingClientRect();
        });
        ro.observe(grid);
      }

      grid.addEventListener('pointerenter', () => {
        rect = grid.getBoundingClientRect();
        grid.style.setProperty('--spot-alpha', '1');
      });

      grid.addEventListener('pointermove', (e) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        grid.style.setProperty('--spot-x', `${x}px`);
        grid.style.setProperty('--spot-y', `${y}px`);
      });

      grid.addEventListener('pointerleave', () => {
        grid.style.setProperty('--spot-alpha', '0');
      });
    });

    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--btn-x', `${e.clientX - r.left}px`);
        btn.style.setProperty('--btn-y', `${e.clientY - r.top}px`);
      });
    });

    // Subtle magnetic cursor pull on Hero CTAs (fine pointers only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.hero-actions .btn-primary, .hero-actions .btn-secondary').forEach(btn => {
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // Ambient Constellation Particle Canvas (Performance-capped & visibility-aware)
    const ambientCanvas = document.getElementById('bgAmbientCanvas');
    if (ambientCanvas) {
      const ctx = ambientCanvas.getContext('2d');
      let width = 0;
      let height = 0;
      let rafId = null;
      let pointer = { x: -9999, y: -9999 };
      let particles = [];

      function initCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        ambientCanvas.width = Math.floor(width * dpr);
        ambientCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = width < 768 ? 22 : 44;
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.4 + 0.8
        }));
      }

      function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        const maxDist = 135;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Gentle pointer interaction
          const dxMouse = p.x - pointer.x;
          const dyMouse = p.y - pointer.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);
          if (distMouse < 140 && distMouse > 1) {
            p.x += (dxMouse / distMouse) * 0.35;
            p.y += (dyMouse / distMouse) * 0.35;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(192, 132, 252, 0.32)';
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.14;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }

        rafId = requestAnimationFrame(drawFrame);
      }

      window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }, { passive: true });

      window.addEventListener('pointerleave', () => {
        pointer.x = -9999;
        pointer.y = -9999;
      });

      window.addEventListener('resize', initCanvas, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(drawFrame);
        }
      });

      initCanvas();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  // =========================================================================
  // 3. IntersectionObserver for Scroll Reveals
  // =========================================================================
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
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
      threshold: 0.08
    });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-revealed'));
  }

  // =========================================================================
  // 4. Sticky Header State, Scroll Progress Fallback & Nav Indicator
  // =========================================================================
  const subnav = document.querySelector('.product-subnav');
  const navMenu = document.querySelector('.subnav-menu');
  const navIndicator = document.querySelector('.nav-indicator');
  const navLinks = document.querySelectorAll('.subnav-menu .subnav-link');
  const sections = document.querySelectorAll('section[id]');

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  function moveIndicatorTo(link) {
    if (!navIndicator || !navMenu || !link) return;
    const menuRect = navMenu.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - menuRect.left}px)`;
    navIndicator.style.opacity = '1';
  }

  function updateNavIndicator() {
    const activeLink = document.querySelector('.subnav-menu .subnav-link.active') || navLinks[0];
    if (activeLink) moveIndicatorTo(activeLink);
  }

  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicatorTo(link));
  });

  if (navMenu) {
    navMenu.addEventListener('mouseleave', updateNavIndicator);
  }

  function handleScroll() {
    const scrollY = window.scrollY;
    if (subnav) {
      subnav.classList.toggle('is-scrolled', scrollY > 32);
    }

    if (!supportsScrollTimeline && subnav) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
      subnav.style.setProperty('--scroll-progress', progress.toFixed(4));
    }

    const scrollPos = scrollY + 140;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
    updateNavIndicator();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', updateNavIndicator, { passive: true });

  // =========================================================================
  // 5. Lightbox Image Zoom & Pan Controller (<dialog closedby="any">)
  // =========================================================================
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxViewport = document.getElementById('lightboxViewport');
  const zoomLevelLabel = document.getElementById('zoomLevelLabel');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  if (lightbox && lightboxImg && lightboxViewport) {
    let scale = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let movedDuringDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;

    function applyZoomTransform() {
      if (scale <= 1) {
        scale = 1;
        panX = 0;
        panY = 0;
        lightboxImg.classList.remove('is-zoomed');
      } else {
        lightboxImg.classList.add('is-zoomed');
      }
      lightboxImg.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`;
      if (zoomLevelLabel) {
        zoomLevelLabel.textContent = `${Math.round(scale * 100)}%`;
      }
    }

    function setScale(nextScale) {
      scale = Math.min(3.5, Math.max(1, Number(nextScale.toFixed(2))));
      applyZoomTransform();
    }

    function openLightbox(src, title) {
      scale = 1;
      panX = 0;
      panY = 0;
      lightboxImg.src = src;
      lightboxImg.alt = title || 'AZMEUS Preview';
      if (lightboxCaption) lightboxCaption.textContent = title || 'AZMEUS Preview';
      applyZoomTransform();
      lightbox.showModal();
    }

    document.querySelectorAll('.zoom-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-zoom-src');
        const title = trigger.getAttribute('data-zoom-title');
        if (src) openLightbox(src, title);
      });
    });

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => setScale(scale + 0.5));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setScale(scale - 0.5));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => setScale(1));
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', () => lightbox.close());

    // Click image to toggle 1x <-> 2x zoom (unless just finished dragging)
    lightboxImg.addEventListener('click', () => {
      if (movedDuringDrag) {
        movedDuringDrag = false;
        return;
      }
      setScale(scale > 1.05 ? 1 : 2);
    });

    // Mouse wheel zoom inside viewport
    lightboxViewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setScale(scale + delta);
    }, { passive: false });

    // Drag to pan when zoomed
    lightboxImg.addEventListener('pointerdown', (e) => {
      if (scale <= 1) return;
      isDragging = true;
      movedDuringDrag = false;
      dragStartX = e.clientX - panX;
      dragStartY = e.clientY - panY;
      lightboxImg.classList.add('is-dragging');
      lightboxImg.setPointerCapture(e.pointerId);
    });

    lightboxImg.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const nextX = e.clientX - dragStartX;
      const nextY = e.clientY - dragStartY;
      if (Math.hypot(nextX - panX, nextY - panY) > 3) {
        movedDuringDrag = true;
      }
      panX = nextX;
      panY = nextY;
      applyZoomTransform();
    });

    function stopDragging(e) {
      if (!isDragging) return;
      isDragging = false;
      lightboxImg.classList.remove('is-dragging');
      if (e && lightboxImg.hasPointerCapture(e.pointerId)) {
        lightboxImg.releasePointerCapture(e.pointerId);
      }
    }

    lightboxImg.addEventListener('pointerup', stopDragging);
    lightboxImg.addEventListener('pointercancel', stopDragging);

    // Keyboard shortcuts (+ / - / 0) while lightbox is open
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setScale(scale + 0.5);
      } else if (e.key === '-') {
        e.preventDefault();
        setScale(scale - 0.5);
      } else if (e.key === '0') {
        e.preventDefault();
        setScale(1);
      }
    });

    // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      lightbox.addEventListener('click', (event) => {
        if (event.target !== lightbox) return;
        const rect = lightbox.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!isDialogContent) lightbox.close();
      });
    }
  }

  // =========================================================================
  // 6. Interactive Big Picture Sandbox (100% Dummy Data)
  // =========================================================================
  const bpDialog = document.getElementById('bpSandboxDialog');
  const launchBpBtn = document.getElementById('launchBigPictureDemoBtn');
  const bpCurtain = document.getElementById('bpSimCurtain');
  const bpAmbient = document.getElementById('bpSimAmbient');
  const bpClock = document.getElementById('bpSimClock');
  const bpSearch = document.getElementById('bpSimSearch');
  const bpTrack = document.getElementById('bpSimTrack');
  const bpCarouselWrap = document.getElementById('bpSimCarouselWrap');
  const bpCatBtns = document.querySelectorAll('.bp-sim-cat-btn');
  const bpCount = document.getElementById('bpSimCount');
  const bpPlat = document.getElementById('bpSimPlat');
  const bpRate = document.getElementById('bpSimRate');
  const bpGenre = document.getElementById('bpSimGenre');
  const bpYear = document.getElementById('bpSimYear');
  const bpTitle = document.getElementById('bpSimTitle');
  const bpDesc = document.getElementById('bpSimDesc');
  const bpAchFill = document.getElementById('bpSimAchFill');
  const bpAchText = document.getElementById('bpSimAchText');
  const bpBtnPlay = document.getElementById('bpSimBtnPlay');
  const bpPlayLabel = document.getElementById('bpSimPlayLabel');
  const bpBtnDetails = document.getElementById('bpSimBtnDetails');
  const bpBtnFav = document.getElementById('bpSimBtnFav');
  const bpFavLabel = document.getElementById('bpSimFavLabel');
  const bpExitBtn = document.getElementById('bpSimExitBtn');
  const bpAudioBtn = document.getElementById('bpSimAudioBtn');
  const bpAudioLabel = document.getElementById('bpSimAudioLabel');
  const bpGamepadText = document.getElementById('bpSimGamepadText');
  const bpDrawer = document.getElementById('bpSimDrawer');
  const bpDrawerTitle = document.getElementById('bpSimDrawerTitle');
  const bpDrawerBody = document.getElementById('bpSimDrawerBody');
  const bpDrawerAchList = document.getElementById('bpSimDrawerAchList');
  const bpDrawerClose = document.getElementById('bpSimDrawerClose');
  const bpToast = document.getElementById('bpSimToast');

  if (bpDialog && launchBpBtn && bpTrack) {
    const makeDummyCover = (head, sub, c1, c2, shape) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
        </linearGradient></defs>
        <rect width="400" height="600" fill="url(#g)"/>
        <circle cx="320" cy="120" r="145" fill="rgba(255,255,255,0.06)"/>
        <path d="${shape}" fill="rgba(255,255,255,0.08)"/>
        <rect x="28" y="405" width="344" height="1.5" fill="rgba(255,255,255,0.22)"/>
        <text x="28" y="458" fill="#f8fafc" font-family="Inter,Segoe UI,sans-serif" font-size="32" font-weight="800">${head}</text>
        <text x="28" y="492" fill="rgba(255,255,255,0.7)" font-family="monospace" font-size="14" letter-spacing="2">${sub}</text>
      </svg>`;
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    };

    const dummyCatalog = [
      { id: 'd1', title: 'Aether Protocol', platform: 'PC', genre: 'Action RPG', year: 2026, rating: '4.9', installed: true, recomp: false, fav: true, achDone: 14, achTotal: 24, c1: '#1e1b4b', c2: '#090d16', cover: makeDummyCover('AETHER', 'PROTOCOL // 2026', '#1e1b4b', '#090d16', 'M0 300 L400 180 L400 600 L0 600 Z'), desc: 'Fast-paced tactical sci-fi action across orbital megastructures.' },
      { id: 'd2', title: 'Chrono Recomp', platform: 'RECOMP', genre: 'Native Recomp', year: 2025, rating: '5.0', installed: true, recomp: true, fav: true, achDone: 20, achTotal: 20, c1: '#3b0764', c2: '#0b0d14', cover: makeDummyCover('CHRONO', 'RECOMP // NATIVE', '#3b0764', '#0b0d14', 'M0 200 Q200 320 400 170 L400 600 L0 600 Z'), desc: 'Native x64 PC recompilation with unlocked 120 FPS rendering.' },
      { id: 'd3', title: 'Neon Drift IX', platform: 'PC', genre: 'Arcade Racing', year: 2025, rating: '4.8', installed: true, recomp: false, fav: false, achDone: 9, achTotal: 18, c1: '#0f172a', c2: '#164e63', cover: makeDummyCover('NEON DRIFT', 'CHAPTER IX', '#0f172a', '#164e63', 'M0 350 L400 250 L400 600 L0 600 Z'), desc: 'High-speed synthwave street circuits with full controller haptics.' },
      { id: 'd4', title: 'Void Citadel', platform: 'PC', genre: 'Metroidvania', year: 2024, rating: '4.9', installed: true, recomp: false, fav: true, achDone: 18, achTotal: 30, c1: '#18181b', c2: '#312e81', cover: makeDummyCover('VOID', 'CITADEL', '#18181b', '#312e81', 'M80 600 L200 140 L320 600 Z'), desc: 'Interconnected subterranean ruins with responsive precision combat.' },
      { id: 'd5', title: 'Solaris Zero', platform: 'PC', genre: 'Space Sim', year: 2026, rating: '4.7', installed: true, recomp: false, fav: false, achDone: 6, achTotal: 16, c1: '#042f2e', c2: '#090d16', cover: makeDummyCover('SOLARIS', 'ZERO HORIZON', '#042f2e', '#090d16', 'M0 260 L400 330 L400 600 L0 600 Z'), desc: 'Explore procedural star clusters with zero cloud DRM.' },
      { id: 'd6', title: 'Hyperion Blade', platform: 'RECOMP', genre: 'Hack & Slash', year: 2025, rating: '4.8', installed: false, recomp: true, fav: false, achDone: 0, achTotal: 22, c1: '#4c1d95', c2: '#0b0d14', cover: makeDummyCover('HYPERION', 'BLADE // RECOMP', '#4c1d95', '#0b0d14', 'M0 160 L400 290 L400 600 L0 600 Z'), desc: 'Classic console action rebuilt natively for widescreen displays.' },
      { id: 'd7', title: 'Echoes of Orion', platform: 'PC', genre: 'Strategy', year: 2024, rating: '4.6', installed: false, recomp: false, fav: false, achDone: 0, achTotal: 15, c1: '#172554', c2: '#090d16', cover: makeDummyCover('ORION', 'ECHOES', '#172554', '#090d16', 'M0 330 L400 210 L400 600 L0 600 Z'), desc: 'Turn-based orbital fleet command with local campaign saves.' },
      { id: 'd8', title: 'Valkyrie Frame', platform: 'PC', genre: 'Mecha Action', year: 2026, rating: '4.9', installed: true, recomp: false, fav: false, achDone: 11, achTotal: 20, c1: '#31102f', c2: '#090d16', cover: makeDummyCover('VALKYRIE', 'FRAME // MK.II', '#31102f', '#090d16', 'M0 240 L400 320 L400 600 L0 600 Z'), desc: 'Orbital mech combat engineered for 120 Hz desktop displays.' },
      { id: 'd9', title: 'Kestrel Odyssey', platform: 'RECOMP', genre: 'Adventure', year: 2025, rating: '4.8', installed: false, recomp: true, fav: true, achDone: 4, achTotal: 12, c1: '#1e293b', c2: '#0f172a', cover: makeDummyCover('KESTREL', 'ODYSSEY', '#1e293b', '#0f172a', 'M0 290 L400 170 L400 600 L0 600 Z'), desc: 'Native PC recompilation with widescreen patches and local achievements.' }
    ];

    let bpCat = 'all';
    let bpQuery = '';
    let bpFiltered = dummyCatalog.slice();
    let bpFocusIdx = 0;
    let bpAudioEnabled = true;
    let audioCtx = null;
    let toastTimer = null;
    let clockTimer = null;
    let gpRafId = null;
    let lastGpMove = 0;

    function playUiBlip(freq = 440, dur = 0.045) {
      if (!bpAudioEnabled || prefersReducedMotion) return;
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
      } catch {}
    }

    function showBpToast(msg) {
      if (!bpToast) return;
      bpToast.textContent = msg;
      bpToast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { bpToast.hidden = true; }, 2200);
    }

    function updateBpClock() {
      if (bpClock) {
        bpClock.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }

    function getFilteredList() {
      return dummyCatalog.filter(g => {
        if (bpCat === 'installed' && !g.installed) return false;
        if (bpCat === 'favorites' && !g.fav) return false;
        if (bpCat === 'recomp' && !g.recomp) return false;
        if (bpQuery && !(`${g.title} ${g.genre} ${g.platform}`).toLowerCase().includes(bpQuery)) return false;
        return true;
      });
    }

    function centerTrackTo(idx) {
      if (!bpCarouselWrap || !bpTrack) return;
      const cards = bpTrack.querySelectorAll('.bp-sim-card');
      if (!cards.length) return;
      const clamped = Math.max(0, Math.min(idx, cards.length - 1));
      const wrapWidth = bpCarouselWrap.clientWidth;
      const card = cards[clamped];
      const offset = (wrapWidth / 2) - (card.offsetLeft + card.offsetWidth / 2);
      bpTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
    }

    function updateSpotlight(game) {
      if (!game) return;
      if (bpPlat) bpPlat.textContent = game.platform;
      if (bpRate) bpRate.textContent = `★ ${game.rating}`;
      if (bpGenre) bpGenre.textContent = game.genre;
      if (bpYear) bpYear.textContent = String(game.year);
      if (bpTitle) bpTitle.textContent = game.title;
      if (bpDesc) bpDesc.textContent = game.desc;
      if (bpPlayLabel) bpPlayLabel.textContent = game.installed ? 'PLAY (DEMO)' : 'INSTALL (DEMO)';
      if (bpFavLabel) bpFavLabel.textContent = game.fav ? 'FAVORITED' : 'FAVORITE';
      if (bpBtnFav) bpBtnFav.classList.toggle('is-fav', game.fav);

      const pct = game.achTotal ? Math.round((game.achDone / game.achTotal) * 100) : 0;
      if (bpAchFill) bpAchFill.style.width = `${pct}%`;
      if (bpAchText) bpAchText.textContent = `${game.achDone} / ${game.achTotal} Achievements (Dummy)`;

      if (bpAmbient) {
        bpAmbient.style.background = `radial-gradient(ellipse 65% 55% at 50% 30%, ${game.c1}, transparent 72%)`;
      }
    }

    function focusCard(idx, withSound = true) {
      const cards = bpTrack.querySelectorAll('.bp-sim-card');
      if (!cards.length) return;
      bpFocusIdx = Math.max(0, Math.min(idx, cards.length - 1));
      cards.forEach((c, i) => c.classList.toggle('is-focused', i === bpFocusIdx));
      centerTrackTo(bpFocusIdx);
      updateSpotlight(bpFiltered[bpFocusIdx]);
      if (withSound) playUiBlip(480, 0.04);
    }

    function renderBpCards(resetIdx = true) {
      bpFiltered = getFilteredList();
      if (bpCount) bpCount.textContent = `${bpFiltered.length} Dummy Titles`;

      if (!bpFiltered.length) {
        bpTrack.innerHTML = `<div style="padding:2rem;color:var(--text-muted);font-family:var(--font-mono);">No dummy titles match this filter.</div>`;
        bpTrack.style.transform = 'translate3d(0,0,0)';
        return;
      }

      bpTrack.innerHTML = bpFiltered.map((g, i) => `
        <button type="button" class="bp-sim-card${i === 0 ? ' is-focused' : ''}" data-idx="${i}" aria-label="${g.title}">
          <img src="${g.cover}" alt="${g.title}">
          <span class="bp-sim-card-badge">${g.platform}</span>
          ${g.fav ? '<span class="bp-sim-card-fav" aria-hidden="true">♥</span>' : ''}
        </button>
      `).join('');

      bpTrack.querySelectorAll('.bp-sim-card').forEach(card => {
        card.addEventListener('click', () => {
          const idx = Number(card.getAttribute('data-idx'));
          if (idx === bpFocusIdx) triggerPlayDemo();
          else focusCard(idx);
        });
      });

      const nextIdx = resetIdx ? 0 : Math.min(bpFocusIdx, bpFiltered.length - 1);
      requestAnimationFrame(() => focusCard(nextIdx, false));
    }

    function triggerPlayDemo() {
      const g = bpFiltered[bpFocusIdx];
      if (!g) return;
      playUiBlip(660, 0.07);
      if (!g.installed) {
        g.installed = true;
        updateSpotlight(g);
        showBpToast(`Sandbox: "${g.title}" marked as Installed (Dummy)`);
      } else {
        showBpToast(`Sandbox: Launching "${g.title}" (Dummy Demo — No EXE)`);
      }
    }

    function toggleFavDemo() {
      const g = bpFiltered[bpFocusIdx];
      if (!g) return;
      g.fav = !g.fav;
      playUiBlip(g.fav ? 620 : 340, 0.05);
      renderBpCards(false);
      showBpToast(g.fav ? `Added "${g.title}" to Favorites` : `Removed "${g.title}" from Favorites`);
    }

    function openDetailsDrawer() {
      const g = bpFiltered[bpFocusIdx];
      if (!g || !bpDrawer) return;
      if (bpDrawerTitle) bpDrawerTitle.textContent = `${g.title} · ${g.platform} (${g.year})`;
      if (bpDrawerBody) bpDrawerBody.textContent = `${g.desc} (Dummy sandbox entry — no real files or network calls.)`;
      if (bpDrawerAchList) {
        bpDrawerAchList.innerHTML = [
          { name: 'First Boot Sequence', status: g.achDone > 0 ? 'UNLOCKED' : 'LOCKED' },
          { name: 'Orbital Milestone', status: g.achDone > 8 ? 'UNLOCKED' : 'LOCKED' },
          { name: 'Vault Master (100%)', status: g.achDone >= g.achTotal ? 'UNLOCKED' : 'LOCKED' }
        ].map(a => `
          <div class="bp-sim-ach-item">
            <span>${a.name}</span>
            <span class="bp-sim-ach-state">${a.status}</span>
          </div>
        `).join('');
      }
      bpDrawer.hidden = false;
      playUiBlip(540, 0.05);
    }

    function pollGamepad() {
      if (!bpDialog.open) return;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = Array.from(pads || []).find(Boolean);
      const now = performance.now();

      if (pad && bpGamepadText) {
        bpGamepadText.textContent = `Gamepad: ${pad.id.slice(0, 22)}`;
      }

      if (pad && now - lastGpMove > 200) {
        const axX = pad.axes[0] || 0;
        if (pad.buttons[14]?.pressed || axX < -0.55) {
          focusCard(bpFocusIdx - 1);
          lastGpMove = now;
        } else if (pad.buttons[15]?.pressed || axX > 0.55) {
          focusCard(bpFocusIdx + 1);
          lastGpMove = now;
        } else if (pad.buttons[0]?.pressed) {
          triggerPlayDemo();
          lastGpMove = now + 120;
        } else if (pad.buttons[2]?.pressed) {
          toggleFavDemo();
          lastGpMove = now + 120;
        } else if (pad.buttons[1]?.pressed) {
          if (bpDrawer && !bpDrawer.hidden) bpDrawer.hidden = true;
          else closeBigPictureSandbox();
          lastGpMove = now + 150;
        }
      }
      gpRafId = requestAnimationFrame(pollGamepad);
    }

    function openBigPictureSandbox() {
      updateBpClock();
      clockTimer = setInterval(updateBpClock, 15000);
      if (bpCurtain) {
        bpCurtain.classList.remove('is-done');
        setTimeout(() => bpCurtain.classList.add('is-done'), 850);
      }
      bpDialog.showModal();
      renderBpCards(true);
      playUiBlip(520, 0.08);
      gpRafId = requestAnimationFrame(pollGamepad);
    }

    function closeBigPictureSandbox() {
      if (bpDrawer) bpDrawer.hidden = true;
      clearInterval(clockTimer);
      if (gpRafId) cancelAnimationFrame(gpRafId);
      bpDialog.close();
    }

    launchBpBtn.addEventListener('click', openBigPictureSandbox);
    if (bpExitBtn) bpExitBtn.addEventListener('click', closeBigPictureSandbox);
    if (bpBtnPlay) bpBtnPlay.addEventListener('click', triggerPlayDemo);
    if (bpBtnFav) bpBtnFav.addEventListener('click', toggleFavDemo);
    if (bpBtnDetails) bpBtnDetails.addEventListener('click', openDetailsDrawer);
    if (bpDrawerClose && bpDrawer) {
      bpDrawerClose.addEventListener('click', () => { bpDrawer.hidden = true; });
    }

    if (bpAudioBtn) {
      bpAudioBtn.addEventListener('click', () => {
        bpAudioEnabled = !bpAudioEnabled;
        bpAudioBtn.setAttribute('aria-pressed', String(bpAudioEnabled));
        if (bpAudioLabel) bpAudioLabel.textContent = bpAudioEnabled ? 'SFX ON' : 'SFX OFF';
        if (bpAudioEnabled) playUiBlip(560, 0.05);
      });
    }

    bpCatBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        bpCatBtns.forEach(b => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        bpCat = btn.getAttribute('data-cat') || 'all';
        playUiBlip(420, 0.04);
        renderBpCards(true);
      });
    });

    if (bpSearch) {
      bpSearch.addEventListener('input', (e) => {
        bpQuery = (e.target.value || '').trim().toLowerCase();
        renderBpCards(true);
      });
    }

    bpDialog.addEventListener('keydown', (e) => {
      const isTyping = document.activeElement === bpSearch;
      if (e.key === 'Escape') {
        if (bpDrawer && !bpDrawer.hidden) {
          e.preventDefault();
          bpDrawer.hidden = true;
        } else {
          closeBigPictureSandbox();
        }
        return;
      }
      if (isTyping) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        focusCard(bpFocusIdx - 1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        focusCard(bpFocusIdx + 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        triggerPlayDemo();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFavDemo();
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        openDetailsDrawer();
      } else if (e.key === 'q' || e.key === 'Q' || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        const tabs = Array.from(bpCatBtns);
        const cur = tabs.findIndex(b => b.classList.contains('is-active'));
        const next = (cur + (e.key.toLowerCase() === 'e' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next]?.click();
      }
    });

    window.addEventListener('resize', () => {
      if (bpDialog.open) centerTrackTo(bpFocusIdx);
    }, { passive: true });
  }

  // =========================================================================
  // 7. Mobile Subnav Toggle
  // =========================================================================
  const mobileToggle = document.getElementById('mobileSubnavToggle');
  const mobileDropdown = document.getElementById('mobileSubnavDropdown');

  if (mobileToggle && mobileDropdown) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDropdown.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDropdown.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDropdown.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 8. Smart Download Handler & GitHub Latest Release Sync
  // =========================================================================
  let currentReleaseVersion = null;
  let currentDownloadUrl = null;

  function applyReleaseData(version, downloadUrl) {
    if (!version) return;
    currentReleaseVersion = version;
    if (downloadUrl) currentDownloadUrl = downloadUrl;

    if (currentDownloadUrl) {
      document.querySelectorAll('.download-btn-link').forEach(link => {
        link.setAttribute('href', currentDownloadUrl);
      });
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

  async function syncLatestGitHubRelease() {
    const repo = 'GhostFaith/AZMEUS';
    try {
      let res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
      let release = res.ok ? await res.json() : null;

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
      } catch {}
    } catch {}
  }

  document.querySelectorAll('.download-btn-link').forEach(link => {
    link.addEventListener('click', () => {
      try {
        if (typeof window.va === 'function') {
          window.va('event', { name: 'download_alpha_clicked' });
        }
      } catch {}
    });
  });

  // Initialize
  applyLanguage(currentLang);
  try {
    const cached = JSON.parse(localStorage.getItem('azmeus_latest_release') || 'null');
    if (cached && cached.version) {
      applyReleaseData(cached.version, cached.downloadUrl);
    }
  } catch {}
  syncLatestGitHubRelease();
  handleScroll();
});
