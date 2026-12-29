/**
 * DIGIX — Native ES6+ Interactions + Full i18n (RO / RU / EN)
 * Handles language switching (persisted in localStorage), mobile navigation,
 * hero mode controls, metallic ambient sheen, parallax depth, interactive
 * conversation simulator, process timeline, active nav highlighting, and
 * validated demo request form.
 */

import { TRANSLATIONS, type SupportedLang } from './i18n';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LANG_STORAGE_KEY = 'digix_lang';

let currentLang: SupportedLang = (() => {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ro' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframes.
  }
  return 'ro';
})();

let activeHeroSlideIndex = 0;
let activeChannel: 'whatsapp' | 'web' | 'instagram' = 'whatsapp';
let activeProcessStepIndex = 0;
let lastSubmittedData: { name: string; company: string; channel: string } | null = null;
let chatTimers: number[] = [];

/* --------------------------------------------------------------------------
   1. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu(): void {
  const toggle = document.getElementById('mobile-menu-toggle') as HTMLButtonElement | null;
  const drawer = document.getElementById('mobile-nav-drawer');
  const header = document.getElementById('site-header');
  if (!toggle || !drawer) return;

  const positionDrawer = () => {
    if (!header) return;
    const headerBottom = header.getBoundingClientRect().bottom;
    const topPx = Math.max(12, Math.round(headerBottom + 10));
    drawer.style.top = `${topPx}px`;
    drawer.style.maxHeight = `calc(100svh - ${topPx + 16}px)`;
  };

  const closeMenu = () => {
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.querySelectorAll<HTMLElement>('.lang-dropdown.is-open').forEach((dd) => {
      dd.classList.remove('is-open');
      dd.querySelector<HTMLButtonElement>('.lang-trigger')?.setAttribute('aria-expanded', 'false');
    });
  };

  const openMenu = () => {
    positionDrawer();
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  };

  toggle.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (drawer.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (!drawer.contains(target) && !toggle.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) {
      closeMenu();
    } else if (drawer.classList.contains('is-open')) {
      positionDrawer();
    }
  });

  window.addEventListener(
    'scroll',
    () => {
      if (drawer.classList.contains('is-open')) {
        positionDrawer();
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   2. Site-Wide Metallic Parallax & Ambient Sheen Canvas
   -------------------------------------------------------------------------- */
function initHeroParallax(): void {
  const backdrop = document.getElementById('site-backdrop');
  const header = document.getElementById('site-header');

  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  if (prefersReducedMotion || !backdrop) return;
  const layers = backdrop.querySelectorAll<SVGGElement>('[data-parallax-layer]');

  let rafId = 0;
  let targetX = 0;
  let targetY = 0;
  let scrollProgress = 0;

  const apply = () => {
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.parallaxLayer || '0.2');
      const tx = targetX * depth * 22 + Math.sin(scrollProgress * Math.PI) * depth * 12;
      const ty = targetY * depth * 14 - scrollProgress * depth * 26;
      layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    });
    rafId = 0;
  };

  const schedule = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(apply);
    }
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      if (window.innerWidth < 820) return;
      targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      schedule();
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      schedule();
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    schedule();
  });
}

function initHeroSheenCanvas(): void {
  const canvas = document.getElementById('hero-sheen-canvas') as HTMLCanvasElement | null;
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let frame = 0;

  const resize = () => {
    const nextW = canvas.clientWidth;
    const nextH = canvas.clientHeight;
    if (nextW === width && Math.abs(nextH - height) < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = nextW;
    height = nextH;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = () => {
    frame += 0.008;
    ctx.clearRect(0, 0, width, height);

    const x1 = width * (0.28 + Math.sin(frame) * 0.14);
    const y1 = height * (0.34 + Math.cos(frame * 0.7) * 0.1);
    const grad1 = ctx.createRadialGradient(x1, y1, 20, x1, y1, width * 0.42);
    grad1.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    grad1.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, width, height);

    const x2 = width * (0.76 + Math.cos(frame * 0.85) * 0.12);
    const y2 = height * (0.62 + Math.sin(frame * 0.9) * 0.12);
    const grad2 = ctx.createRadialGradient(x2, y2, 16, x2, y2, width * 0.34);
    grad2.addColorStop(0, 'rgba(122, 242, 230, 0.22)');
    grad2.addColorStop(1, 'rgba(122, 242, 230, 0)');
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, width, height);

    window.requestAnimationFrame(render);
  };

  resize();
  window.addEventListener('resize', resize);
  render();
}

/* --------------------------------------------------------------------------
   3. Hero Interactive Mode Switcher
   -------------------------------------------------------------------------- */
function renderHeroSlide(index: number): void {
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.hero-dot'));
  const captionEl = document.getElementById('hero-slide-caption');
  const labelEl = document.getElementById('hero-metric-label');
  const valueEl = document.getElementById('hero-metric-value');
  const barsContainer = document.getElementById('hero-metric-bars');

  if (!dots.length || !captionEl || !labelEl || !valueEl || !barsContainer) return;

  const slides = TRANSLATIONS[currentLang].heroSlides;
  activeHeroSlideIndex = (index + slides.length) % slides.length;
  const slide = slides[activeHeroSlideIndex];

  captionEl.textContent = slide.caption;
  labelEl.textContent = slide.label;
  valueEl.textContent = slide.value;

  const barEls = Array.from(barsContainer.querySelectorAll<HTMLElement>('.metric-bar'));
  barEls.forEach((bar, i) => {
    bar.style.setProperty('--bar-h', `${slide.bars[i] ?? 50}%`);
    bar.classList.toggle('is-peak', i === slide.peakIndex);
  });

  dots.forEach((dot, i) => {
    const selected = i === activeHeroSlideIndex;
    dot.classList.toggle('is-active', selected);
    dot.setAttribute('aria-selected', String(selected));
    if (slides[i]) {
      dot.setAttribute('aria-label', slides[i].caption);
    }
  });
}

function initHeroControls(): void {
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.hero-dot'));
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      renderHeroSlide(Number(dot.dataset.slideIndex || 0));
    });
  });

  prevBtn?.addEventListener('click', () => renderHeroSlide(activeHeroSlideIndex - 1));
  nextBtn?.addEventListener('click', () => renderHeroSlide(activeHeroSlideIndex + 1));
}

/* --------------------------------------------------------------------------
   4. Interactive Conversation Simulator
   -------------------------------------------------------------------------- */
function clearChatTimers(): void {
  chatTimers.forEach((id) => window.clearTimeout(id));
  chatTimers = [];
}

function renderChannelDemo(
  channelKey: 'whatsapp' | 'web' | 'instagram',
  animate = true
): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.channel-btn'));
  const nameEl = document.getElementById('chat-channel-name');
  const metaEl = document.getElementById('chat-channel-meta');
  const messagesEl = document.getElementById('chat-messages');
  const outcomeEl = document.getElementById('chat-outcome-text');

  if (!nameEl || !metaEl || !messagesEl || !outcomeEl) return;

  const demo = TRANSLATIONS[currentLang].demos[channelKey];
  if (!demo) return;

  activeChannel = channelKey;
  clearChatTimers();

  nameEl.textContent = demo.channelName;
  metaEl.textContent = demo.meta;
  outcomeEl.textContent = demo.outcome;
  messagesEl.innerHTML = '';

  buttons.forEach((btn) => {
    const selected = btn.dataset.channel === channelKey;
    btn.classList.toggle('is-active', selected);
    btn.setAttribute('aria-selected', String(selected));
  });

  demo.messages.forEach((msg, index) => {
    const delay = !animate || prefersReducedMotion ? 0 : index * 440;
    const timerId = window.setTimeout(() => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble chat-bubble--${msg.role}`;
      bubble.textContent = msg.text;
      messagesEl.appendChild(bubble);
    }, delay);
    chatTimers.push(timerId);
  });
}

function initConversationDemo(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.channel-btn'));
  const replayBtn = document.getElementById('replay-chat-btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.channel as 'whatsapp' | 'web' | 'instagram' | undefined;
      if (key) renderChannelDemo(key, true);
    });
  });

  replayBtn?.addEventListener('click', () => renderChannelDemo(activeChannel, true));
}

/* --------------------------------------------------------------------------
   5. Cum funcționează — Interactive Step Switcher
   -------------------------------------------------------------------------- */
function renderProcessStep(index: number): void {
  const stepBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.process-step'));
  const titleEl = document.getElementById('process-detail-title');
  const textEl = document.getElementById('process-detail-text');
  const durationEl = document.getElementById('process-detail-duration');
  const outputEl = document.getElementById('process-detail-output');

  if (!stepBtns.length || !titleEl || !textEl || !durationEl || !outputEl) return;

  const steps = TRANSLATIONS[currentLang].processSteps;
  activeProcessStepIndex = (index + steps.length) % steps.length;
  const data = steps[activeProcessStepIndex];

  titleEl.textContent = data.title;
  textEl.textContent = data.text;
  durationEl.textContent = data.duration;
  outputEl.textContent = data.output;

  stepBtns.forEach((other, i) => {
    const active = i === activeProcessStepIndex;
    other.classList.toggle('is-active', active);
    other.setAttribute('aria-selected', String(active));
  });
}

function initProcessTimeline(): void {
  const stepBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.process-step'));
  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderProcessStep(Number(btn.dataset.step || 0));
    });
  });
}

/* --------------------------------------------------------------------------
   6. Scroll Reveal & Active Nav Highlighting
   -------------------------------------------------------------------------- */
function initScrollBehaviors(): void {
  const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealItems.forEach((el) => el.classList.add('is-armed'));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.primary-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeId);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }
}

/* --------------------------------------------------------------------------
   7. Validated Demo / Contact Form (Localized RO / RU / EN)
   -------------------------------------------------------------------------- */
function initContactForm(): void {
  const form = document.getElementById('demo-form') as HTMLFormElement | null;
  const successBox = document.getElementById('form-success');
  const successText = document.getElementById('form-success-text');
  const resetBtn = document.getElementById('reset-form-btn');
  const messageInput = document.getElementById('mesaj') as HTMLTextAreaElement | null;
  const charCount = document.getElementById('mesaj-count');

  if (!form || !successBox || !successText) return;

  const setFieldError = (fieldId: string, message: string) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (errorEl) errorEl.textContent = message;
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[+]?[\d\s().-]{8,20}$/;

  const validateField = (fieldId: string): boolean => {
    const el = document.getElementById(fieldId) as HTMLInputElement | HTMLSelectElement | null;
    if (!el) return true;
    const value = el.value.trim();
    const t = TRANSLATIONS[currentLang];

    if (fieldId === 'nume') {
      if (value.length < 2) {
        setFieldError('nume', t.errName);
        return false;
      }
      setFieldError('nume', '');
      return true;
    }

    if (fieldId === 'companie') {
      if (value.length < 2) {
        setFieldError('companie', t.errCompany);
        return false;
      }
      setFieldError('companie', '');
      return true;
    }

    if (fieldId === 'email') {
      if (!emailRegex.test(value)) {
        setFieldError('email', t.errEmail);
        return false;
      }
      setFieldError('email', '');
      return true;
    }

    if (fieldId === 'telefon') {
      if (value && !phoneRegex.test(value)) {
        setFieldError('telefon', t.errPhone);
        return false;
      }
      setFieldError('telefon', '');
      return true;
    }

    if (fieldId === 'canal') {
      if (!value) {
        setFieldError('canal', t.errChannel);
        return false;
      }
      setFieldError('canal', '');
      return true;
    }

    return true;
  };

  ['nume', 'companie', 'email', 'telefon', 'canal'].forEach((id) => {
    const field = document.getElementById(id);
    field?.addEventListener('blur', () => validateField(id));
    field?.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(id);
      }
    });
  });

  if (messageInput && charCount) {
    messageInput.addEventListener('input', () => {
      charCount.textContent = `${messageInput.value.length} / ${messageInput.maxLength}`;
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = ['nume', 'companie', 'email', 'telefon', 'canal'];
    let firstInvalidId: string | null = null;

    for (const id of fields) {
      if (!validateField(id) && firstInvalidId === null) {
        firstInvalidId = id;
      }
    }

    if (firstInvalidId !== null) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const nameVal = (document.getElementById('nume') as HTMLInputElement).value.trim();
    const companyVal = (document.getElementById('companie') as HTMLInputElement).value.trim();
    const emailVal = (document.getElementById('email') as HTMLInputElement).value.trim();
    const phoneVal = (document.getElementById('telefon') as HTMLInputElement).value.trim();
    const selectEl = document.getElementById('canal') as HTMLSelectElement;
    const channelLabel = selectEl.options[selectEl.selectedIndex]?.text || selectEl.value;
    const messageVal = messageInput?.value.trim() || '';

    const emailBody = [
      `Nume: ${nameVal}`,
      `Companie: ${companyVal}`,
      `Email: ${emailVal}`,
      `Telefon: ${phoneVal || '-'}`,
      `Canal: ${channelLabel}`,
      `Detalii: ${messageVal || '-'}`,
    ].join('\r\n');
    const emailParams = new URLSearchParams({
      subject: `Solicitare demonstrație DIGIX — ${companyVal}`,
      body: emailBody,
    });

    window.location.href = `mailto:lycorispossess@outlook.com?${emailParams.toString()}`;

    lastSubmittedData = { name: nameVal, company: companyVal, channel: channelLabel };
    successText.textContent = TRANSLATIONS[currentLang].successMessage(
      nameVal,
      companyVal,
      channelLabel
    );
    form.hidden = true;
    successBox.hidden = false;
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    lastSubmittedData = null;
    if (charCount) charCount.textContent = '0 / 400';
    ['nume', 'companie', 'email', 'telefon', 'canal'].forEach((id) => setFieldError(id, ''));
    successBox.hidden = true;
    form.hidden = false;
    (document.getElementById('nume') as HTMLInputElement | null)?.focus();
  });
}

/* --------------------------------------------------------------------------
   8. Language Switcher (RO / RU / EN)
   -------------------------------------------------------------------------- */
function applyLanguage(lang: SupportedLang, animateChat = false): void {
  currentLang = lang;
  const t = TRANSLATIONS[lang];

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors.
  }

  document.documentElement.lang = t.htmlLang;
  document.title = t.metaTitle;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.metaTitle);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute('content', t.metaDescription);

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof typeof t | undefined;
    if (!key) return;
    const val = t[key];
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder as keyof typeof t | undefined;
    if (!key) return;
    const val = t[key];
    if (typeof val === 'string') {
      el.placeholder = val;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria as keyof typeof t | undefined;
    if (!key) return;
    const val = t[key];
    if (typeof val === 'string') {
      el.setAttribute('aria-label', val);
    }
  });

  const langNames: Record<SupportedLang, string> = {
    ro: 'RO · Română',
    ru: 'RU · Русский',
    en: 'EN · English',
  };

  const langCurrent = document.getElementById('lang-current');
  if (langCurrent) {
    langCurrent.textContent = lang.toUpperCase();
  }

  document.querySelectorAll<HTMLElement>('[data-lang-current-label]').forEach((el) => {
    el.textContent = langNames[lang];
  });

  document.querySelectorAll<HTMLButtonElement>('.lang-option').forEach((opt) => {
    const active = opt.dataset.lang === lang;
    opt.classList.toggle('is-active', active);
    opt.setAttribute('aria-selected', String(active));
  });

  renderHeroSlide(activeHeroSlideIndex);
  renderChannelDemo(activeChannel, animateChat);
  renderProcessStep(activeProcessStepIndex);

  if (lastSubmittedData) {
    const successText = document.getElementById('form-success-text');
    if (successText) {
      successText.textContent = t.successMessage(
        lastSubmittedData.name,
        lastSubmittedData.company,
        lastSubmittedData.channel
      );
    }
  }

  // Refresh any visible validation error messages into the newly chosen language.
  const errorMap: Record<string, string> = {
    nume: t.errName,
    companie: t.errCompany,
    email: t.errEmail,
    telefon: t.errPhone,
    canal: t.errChannel,
  };
  Object.entries(errorMap).forEach(([id, msg]) => {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(`error-${id}`);
    if (input?.getAttribute('aria-invalid') === 'true' && errorEl) {
      errorEl.textContent = msg;
    }
  });
}

function initLanguageSwitcher(): void {
  const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('.lang-dropdown'));

  const closeAllDropdowns = () => {
    dropdowns.forEach((dd) => {
      dd.classList.remove('is-open');
      dd.querySelector<HTMLButtonElement>('.lang-trigger')?.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector<HTMLButtonElement>('.lang-trigger');
    trigger?.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAllDropdowns();
      if (willOpen) {
        dd.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.lang-option').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const lang = btn.dataset.lang as SupportedLang | undefined;
      if (lang && (lang === 'ro' || lang === 'ru' || lang === 'en')) {
        applyLanguage(lang, true);
        closeAllDropdowns();
      }
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (!dropdowns.some((dd) => dd.contains(target))) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllDropdowns();
    }
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot(): void {
  initMobileMenu();
  initHeroParallax();
  initHeroSheenCanvas();
  initHeroControls();
  initConversationDemo();
  initProcessTimeline();
  initScrollBehaviors();
  initContactForm();
  initLanguageSwitcher();
  applyLanguage(currentLang, true);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
