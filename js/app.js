(() => {
  const EMAIL_ADDRESS = 'akshaysatyam2003@gmail.com';
  const SUPPORTED_LANGS = ['en', 'hi', 'es', 'fr', 'de', 'pt', 'ja', 'zh', 'ko', 'ar'];
  const RTL_LANGS = new Set(['ar']);
  const i18nStore = window.PORTFOLIO_I18N || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage failures in restricted contexts
    }
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase().split('-')[0];
    if (SUPPORTED_LANGS.includes(urlLang) && i18nStore[urlLang]) return urlLang;

    const saved = storageGet('portfolio_lang');
    if (saved && SUPPORTED_LANGS.includes(saved) && i18nStore[saved]) return saved;

    const browserLangs = navigator.languages || [navigator.language || 'en'];
    for (const raw of browserLangs) {
      const short = String(raw || '').toLowerCase().split('-')[0];
      if (SUPPORTED_LANGS.includes(short) && i18nStore[short]) return short;
    }
    return 'en';
  }

  let currentLang = detectInitialLang();

  function t(key) {
    const dict = i18nStore[currentLang] || i18nStore.en || {};
    return dict[key] !== undefined ? dict[key] : ((i18nStore.en && i18nStore.en[key]) || key);
  }

  // Typewriter state
  let phrases = t('hero.phrases');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeTimer = null;

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = RTL_LANGS.has(currentLang) ? 'rtl' : 'ltr';
    document.title = t('meta.title');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    const langLabel = document.getElementById('current-lang');
    if (langLabel) langLabel.textContent = currentLang.toUpperCase();

    document.querySelectorAll('.lang-option').forEach((opt) => {
      const isActive = opt.getAttribute('data-lang') === currentLang;
      opt.classList.toggle('active', isActive);
      opt.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', t(key));
    });

    syncThemeButtonA11y();

    // Update dynamic toggle labels
    updateExpandAllButtonLabel();
    stageCards.forEach((card) => {
      updateStageToggleUI(card, card.classList.contains('expanded'));
    });
    document.querySelectorAll('.deep-dive-toggle').forEach((btn) => {
      const row = btn.closest('.project-row');
      const isOpen = row && row.classList.contains('deep-open');
      const labelSpan = btn.querySelector('.toggle-label');
      if (labelSpan) {
        labelSpan.textContent = isOpen ? t('work.deepDiveHide') : t('work.deepDiveShow');
      }
    });

    syncNavHeight();

    // Restart typewriter cleanly in active language
    const nextPhrases = t('hero.phrases');
    if (Array.isArray(nextPhrases) && nextPhrases.length > 0) {
      phrases = nextPhrases;
      phraseIndex = 0;
      charIndex = 0;
      isDeleting = false;
      const typeEl = document.getElementById('typewriter');
      if (typeEl) {
        if (prefersReducedMotion) {
          typeEl.textContent = phrases[0];
        } else {
          typeEl.textContent = '';
          clearTimeout(typeTimer);
          typeTimer = setTimeout(typeWriter, 250);
        }
      }
    }
  }

  function setLanguage(lang) {
    if (!i18nStore[lang]) return;
    currentLang = lang;
    storageSet('portfolio_lang', lang);
    applyTranslations();
  }

  const siteNav = document.querySelector('.site-nav');
  function syncNavHeight() {
    if (!siteNav) return;
    const height = Math.ceil(siteNav.getBoundingClientRect().height);
    if (height > 0) {
      document.documentElement.style.setProperty('--nav-height', `${height}px`);
    }
  }

  const langToggleBtn = document.getElementById('lang-toggle');
  const langMenu = document.getElementById('lang-menu');

  function closeLangMenu() {
    if (!langMenu || !langToggleBtn) return;
    langMenu.classList.remove('open');
    langToggleBtn.setAttribute('aria-expanded', 'false');
  }

  // Theme Switcher (Dark / Light)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeColorMeta = document.getElementById('theme-color-meta');

  function syncThemeButtonA11y() {
    if (!themeToggleBtn) return;
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const label = currentTheme === 'light' ? t('a11y.switchToDark') : t('a11y.switchToLight');
    themeToggleBtn.setAttribute('aria-label', label);
    themeToggleBtn.setAttribute('title', label);
    themeToggleBtn.setAttribute('aria-pressed', String(currentTheme === 'light'));
  }

  function setTheme(theme) {
    const normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', normalized);
    storageSet('theme', normalized);
    if (themeIcon) {
      themeIcon.className = normalized === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', normalized === 'light' ? '#f8fafc' : '#06090f');
    }
    syncThemeButtonA11y();
  }

  const storedTheme = storageGet('theme');
  const savedTheme =
    storedTheme === 'light' || storedTheme === 'dark'
      ? storedTheme
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile / Tablet Navigation Drawer
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeMobileDrawer() {
    if (!mobileDrawer || !menuToggleBtn) return;
    mobileDrawer.classList.remove('open');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
    const icon = menuToggleBtn.querySelector('i');
    if (icon) icon.className = 'fas fa-bars';
  }

  if (langToggleBtn && langMenu) {
    langToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMobileDrawer();
      const isOpen = langMenu.classList.toggle('open');
      langToggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    langMenu.querySelectorAll('.lang-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        const chosen = opt.getAttribute('data-lang');
        setLanguage(chosen);
        closeLangMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (!langMenu.contains(e.target) && !langToggleBtn.contains(e.target)) {
        closeLangMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLangMenu();
    });
  }

  if (menuToggleBtn && mobileDrawer) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLangMenu();
      syncNavHeight();
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
      const icon = menuToggleBtn.querySelector('i');
      if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('click', (e) => {
      if (!mobileDrawer.contains(e.target) && !menuToggleBtn.contains(e.target)) {
        closeMobileDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileDrawer();
    });

    window.addEventListener('resize', () => {
      syncNavHeight();
      if (window.innerWidth > 960) closeMobileDrawer();
    });
  } else {
    window.addEventListener('resize', syncNavHeight);
  }

  // Typewriter Effect
  function typeWriter() {
    const element = document.getElementById('typewriter');
    if (!element || !Array.isArray(phrases) || phrases.length === 0) return;

    if (prefersReducedMotion) {
      element.textContent = phrases[0];
      return;
    }

    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      charIndex = Math.max(0, charIndex - 1);
      element.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex = Math.min(currentPhrase.length, charIndex + 1);
      element.textContent = currentPhrase.substring(0, charIndex);
    }

    let speed = isDeleting ? 34 : 65;
    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 2100;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 350;
    }

    typeTimer = setTimeout(typeWriter, speed);
  }

  // Interactive Case Study Architecture Flow -> Stage Breakdown
  const stageCards = document.querySelectorAll('.stage-card');
  const expandAllBtn = document.getElementById('expand-all-stages');
  let allStagesExpanded = false;

  function updateStageToggleUI(card, isExpanded) {
    const toggleBtn = card.querySelector('.stage-toggle-btn');
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    const labelSpan = toggleBtn.querySelector('.stage-toggle-label');
    if (labelSpan) {
      labelSpan.textContent = isExpanded ? t('caseStudy.stageHide') : t('caseStudy.stageShow');
    }
  }

  function setStageCardExpanded(card, isExpanded) {
    card.classList.toggle('expanded', isExpanded);
    updateStageToggleUI(card, isExpanded);
  }

  function syncExpandAllState() {
    allStagesExpanded =
      stageCards.length > 0 && Array.from(stageCards).every((card) => card.classList.contains('expanded'));
    updateExpandAllButtonLabel();
  }

  function updateExpandAllButtonLabel() {
    if (!expandAllBtn) return;
    const span = expandAllBtn.querySelector('.expand-label');
    if (span) {
      span.textContent = allStagesExpanded ? t('caseStudy.collapseAll') : t('caseStudy.expandAll');
    }
    expandAllBtn.setAttribute('aria-expanded', String(allStagesExpanded));
  }

  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      const nextExpanded = !allStagesExpanded;
      stageCards.forEach((card) => {
        setStageCardExpanded(card, nextExpanded);
      });
      syncExpandAllState();
    });
  }

  stageCards.forEach((card) => {
    const toggleBtn = card.querySelector('.stage-toggle-btn');
    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', () => {
      setStageCardExpanded(card, !card.classList.contains('expanded'));
      syncExpandAllState();
    });
  });

  document.querySelectorAll('[data-stage-target]').forEach((node) => {
    node.addEventListener('click', () => {
      const targetId = node.getAttribute('data-stage-target');
      const targetCard = document.getElementById(targetId);

      document.querySelectorAll('[data-stage-target]').forEach((n) => n.classList.remove('active'));
      node.classList.add('active');

      stageCards.forEach((c) => c.classList.remove('is-highlighted'));
      if (targetCard) {
        setStageCardExpanded(targetCard, true);
        targetCard.classList.add('is-highlighted');
        syncExpandAllState();
        targetCard.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      }
    });
  });

  // Experience & Project Filter Bars
  function bindFilterGroup(barId, itemSelector) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    const buttons = bar.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        items.forEach((item) => {
          const category = item.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;
          item.classList.toggle('is-hidden', !matches);
        });
      });
    });
  }

  bindFilterGroup('exp-filter-bar', '.experience-entry');
  bindFilterGroup('work-filter-bar', '.project-row');

  // Project Engineering Deep-Dive Toggles
  document.querySelectorAll('.deep-dive-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.project-row');
      if (!row) return;
      const isOpen = row.classList.toggle('deep-open');
      btn.classList.toggle('is-active', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
      const labelSpan = btn.querySelector('.toggle-label');
      if (labelSpan) {
        labelSpan.textContent = isOpen ? t('work.deepDiveHide') : t('work.deepDiveShow');
      }
    });
  });

  // Copy Email with Toast
  let toastTimeout = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(EMAIL_ADDRESS);
        } else {
          const temp = document.createElement('textarea');
          temp.value = EMAIL_ADDRESS;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast(t('hero.copiedToast'));
      } catch (_err) {
        showToast(EMAIL_ADDRESS);
      }
    });
  });

  // Scroll Reveal + Scroll Spy + Back to Top
  const sections = document.querySelectorAll('main section');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-drawer a');
  const backToTopBtn = document.getElementById('back-to-top');

  function revealVisibleSections() {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.92) {
        sec.classList.add('visible');
      }
    });
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    sections.forEach((sec) => revealObserver.observe(sec));
  } else {
    sections.forEach((sec) => sec.classList.add('visible'));
  }

  function updateScrollUI() {
    const scrollPos = window.scrollY + 140;
    let activeId = '';

    sections.forEach((sec) => {
      if (sec.id && sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${activeId}`);
    });

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', window.scrollY > 450);
    }

    revealVisibleSections();
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Smart Video Playback (only play visible videos, pause off-screen to save CPU/bandwidth)
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            if (video.dataset.userPaused !== 'true') {
              const playPromise = video.play();
              if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {});
              }
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    document.querySelectorAll('video.smart-video').forEach((video) => {
      video.addEventListener('pause', () => {
        const rect = video.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        if (inView) video.dataset.userPaused = 'true';
      });
      video.addEventListener('play', () => {
        video.dataset.userPaused = 'false';
      });
      videoObserver.observe(video);
    });
  }

  // Smooth CV Reticle (preserves native pointer and hides over videos/inputs)
  const reticle = document.querySelector('.cursor-reticle');
  if (reticle && !prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let reticleVisible = false;

    document.addEventListener(
      'mousemove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!reticleVisible) {
          currentX = targetX;
          currentY = targetY;
          reticleVisible = true;
          reticle.classList.add('is-active');
        }
        const overMediaOrControl = e.target.closest('video, input, textarea, select');
        reticle.classList.toggle('is-hidden', Boolean(overMediaOrControl));

        const overInteractive = e.target.closest('.hover-target, a, button');
        reticle.classList.toggle('hover-mode', Boolean(overInteractive));
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      reticleVisible = false;
      reticle.classList.remove('is-active');
    });

    function animateReticle() {
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      const offset = reticle.classList.contains('hover-mode') ? 19 : 14;
      reticle.style.transform = `translate3d(${currentX - offset}px, ${currentY - offset}px, 0)`;
      requestAnimationFrame(animateReticle);
    }
    requestAnimationFrame(animateReticle);
  }

  // Optimized Background Particle Canvas
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    let rafId = null;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.42;
        this.vy = (Math.random() - 0.5) * 0.42;
        this.size = Math.random() * 1.6 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(Math.floor(window.innerWidth / 22), 56);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function animateParticles() {
      if (document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(15, 23, 42, 0.28)' : 'rgba(226, 232, 240, 0.42)';
      const lineRgb = isLight ? '2, 132, 199' : '0, 240, 255';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 11000) {
            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRgb}, ${(0.14 - dist / 800).toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 22500) {
            const mDist = Math.sqrt(mDistSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineRgb}, ${(0.26 - mDist / 600).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener(
      'mousemove',
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(animateParticles);
      }
    });

    resizeCanvas();
    rafId = requestAnimationFrame(animateParticles);
  }

  // Initial Hydration
  applyTranslations();
  updateScrollUI();
})();
