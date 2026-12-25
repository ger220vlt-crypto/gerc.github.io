/**
 * High Five Coffee (Сергиев Посад, ул. Вознесенская, 32А)
 * Реальное меню кофейни, выезд карты слева из Hero-карточки, табы и мобильные слайдеры
 */

(() => {
  'use strict';

  // Реальные позиции меню и цены кофейни High Five Coffee (Сергиев Посад, Вознесенская, 32А)
  const MENU_DATA = {
    classic: [
      {
        title: 'Капучино',
        volumes: '300 мл • <strong>280 ₽</strong>',
        orderLabel: 'Капучино (300 мл — 280 ₽)',
        image: 'assets/images/menu-cappuccino.jpg',
        alt: 'Капучино на спешелти-зерне Бразилия',
        desc: 'Эспрессо на спешелти-зерне Бразилия с бархатным молоком и глянцевой микропеной.'
      },
      {
        title: 'Двойной эспрессо',
        volumes: '40 мл • <strong>180 ₽</strong>',
        orderLabel: 'Двойной эспрессо (40 мл — 180 ₽)',
        image: 'assets/images/menu-americano.jpg',
        alt: 'Двойной эспрессо на классическом или альтернативном зерне',
        desc: 'Шоколадно-ореховая Бразилия или яркое зерно второй кофемолки: Эфиопия, Кения, Перу.'
      },
      {
        title: 'Американо',
        volumes: '250 мл • <strong>180 ₽</strong>',
        orderLabel: 'Американо (250 мл — 180 ₽)',
        image: 'assets/images/novelty-caramel.jpg',
        alt: 'Американо свежей обжарки',
        desc: 'Двойной эспрессо, разбавленный горячей водой — чистый и сбалансированный профиль.'
      },
      {
        title: 'Флэт Уайт',
        volumes: '200 мл • <strong>270 ₽</strong>',
        orderLabel: 'Флэт Уайт (200 мл — 270 ₽)',
        image: 'assets/images/menu-flatwhite.jpg',
        alt: 'Флэт уайт с рисунком розетта',
        desc: 'Двойной эспрессо с небольшим количеством вспененного молока для яркого кофейного вкуса.'
      }
    ],
    raf: [
      {
        title: 'Раф «Малина и ваниль»',
        volumes: '350 мл • <strong>340 ₽</strong>',
        orderLabel: 'Раф «Малина и ваниль» (350 мл — 340 ₽)',
        image: 'assets/images/novelty-raspberry.jpg',
        alt: 'Раф Малина и ваниль с ягодной крошкой',
        desc: 'Самый любимый раф наших гостей: нежные сливки, спешелти-эспрессо, ваниль и яркая малина.'
      },
      {
        title: 'Раф «Инжир и лаванда»',
        volumes: '350 мл • <strong>340 ₽</strong>',
        orderLabel: 'Раф «Инжир и лаванда» (350 мл — 340 ₽)',
        image: 'assets/images/novelty-lavender.jpg',
        alt: 'Раф Инжир и лаванда в стиле Прованс',
        desc: 'Авторский раф в стиле Прованс: бархатные сливки, медовый инжир и тонкий аромат лаванды.'
      },
      {
        title: 'Латте макиато',
        volumes: '350 мл • <strong>270 ₽</strong>',
        orderLabel: 'Латте макиато (350 мл — 270 ₽)',
        image: 'assets/images/menu-latte.jpg',
        alt: 'Нежный молочно-кофейный латте макиато',
        desc: 'Классический нежный молочно-кофейный напиток с воздушной сливочной пенкой.'
      },
      {
        title: 'Классический раф',
        volumes: '350 мл • <strong>310 ₽</strong>',
        orderLabel: 'Классический ванильный раф (350 мл — 310 ₽)',
        image: 'assets/images/menu-raf.jpg',
        alt: 'Классический ванильный раф',
        desc: 'Эспрессо, взбитый со сливками и бурбонской ванилью до текстуры нежного воздушного крема.'
      }
    ],
    signature: [
      {
        title: 'Фильтр-кофе',
        volumes: '250 мл • <strong>230 ₽</strong>',
        orderLabel: 'Фильтр-кофе дня (250 мл — 230 ₽)',
        image: 'assets/images/menu-americano.jpg',
        alt: 'Фильтр-кофе от обжарщиков Сова, QQ и Harvest',
        desc: 'Сорта обновляются ежедневно: Кения, Эфиопия, Руанда, Бурунди, анаэробная Бразилия.'
      },
      {
        title: 'Анчан матча-латте Кокос',
        volumes: '350 мл • <strong>320 ₽</strong>',
        orderLabel: 'Анчан матча-латте Кокос (350 мл — 320 ₽)',
        image: 'assets/images/novelty-anchan.jpg',
        alt: 'Цветочный голубой Анчан матча-латте Кокос',
        desc: 'Цветочный голубой анчан-латте с кокосовой водой и нежной домашней солёной карамелью.'
      },
      {
        title: 'Матча-латте',
        volumes: '300 мл • <strong>250 ₽</strong>',
        orderLabel: 'Матча-латте (300 мл — 250 ₽)',
        image: 'assets/images/novelty-pistachio.jpg',
        alt: 'Японский зелёный чай матча-латте',
        desc: 'Японский зелёный чай матча, взбитый с классическим или растительным молоком на выбор.'
      },
      {
        title: 'Какао',
        volumes: '300 мл • <strong>230 ₽</strong>',
        orderLabel: 'Какао (300 мл — 230 ₽)',
        image: 'assets/images/menu-latte.jpg',
        alt: 'Согревающий шоколадный какао',
        desc: 'Насыщенный согревающий какао с глубоким шоколадным вкусом и мягкой молочной шапкой.'
      }
    ],
    cold: [
      {
        title: 'Бамбл на свежем соке',
        volumes: '450 мл • <strong>440 ₽</strong>',
        orderLabel: 'Бамбл на свежевыжатом соке (450 мл — 440 ₽)',
        image: 'assets/images/novelty-tea.jpg',
        alt: 'Бамбл на натуральном свежевыжатом апельсиновом соке',
        desc: 'Готовим круглый год на натуральном свежевыжатом апельсиновом фреше со льдом и эспрессо.'
      },
      {
        title: 'Колдбрю',
        volumes: '250 мл • <strong>260 ₽</strong>',
        orderLabel: 'Колдбрю (250 мл — 260 ₽)',
        image: 'assets/images/menu-americano.jpg',
        alt: 'Кофе холодного заваривания Колдбрю',
        desc: 'Кофе длительного холодного заваривания с чистым, сладким ягодно-шоколадным профилем.'
      },
      {
        title: 'Кофе-тоник с грейпфрутом',
        volumes: '450 мл • <strong>360 ₽</strong>',
        orderLabel: 'Кофе-тоник с грейпфрутовым соком (450 мл — 360 ₽)',
        image: 'assets/images/novelty-caramel.jpg',
        alt: 'Освежающий кофе-тоник с грейпфрутовым соком',
        desc: 'Игристый тоник со льдом, натуральным грейпфрутовым соком и ярким шотом спешелти-эспрессо.'
      },
      {
        title: 'Оранж-кофе',
        volumes: '350 мл • <strong>280 ₽</strong>',
        orderLabel: 'Оранж-кофе (350 мл — 280 ₽)',
        image: 'assets/images/novelty-tea.jpg',
        alt: 'Холодный цитрусовый Оранж-кофе',
        desc: 'Бодрящий прохладительный микс апельсинового сока, льда и свежесваренного эспрессо.'
      }
    ]
  };

  // --- 1. АНИМАЦИЯ HERO: Клик «Как нас найти» сдвигает квадрат вправо и выдвигает карту слева ---
  const heroShowcase = document.getElementById('heroShowcase');
  const heroMapPanel = document.getElementById('heroMapPanel');
  const heroMapCanvas = document.getElementById('heroMapCanvas');
  const mapViewport = document.getElementById('interactiveMapViewport');
  const mapZoomIn = document.getElementById('mapZoomIn');
  const mapZoomOut = document.getElementById('mapZoomOut');
  const toggleHeroMapBtn = document.getElementById('toggleHeroMapBtn');
  const toggleHeroMapText = document.getElementById('toggleHeroMapText');
  const closeHeroMapBtn = document.getElementById('closeHeroMapBtn');

  let mapScale = 1;
  let mapPanX = 0;
  let mapPanY = 0;

  function applyMapTransform() {
    if (!heroMapCanvas) return;
    const maxOffset = (mapScale - 1) * 140;
    mapPanX = Math.max(-maxOffset, Math.min(maxOffset, mapPanX));
    mapPanY = Math.max(-maxOffset, Math.min(maxOffset, mapPanY));
    heroMapCanvas.style.transform = `translate(${mapPanX}px, ${mapPanY}px) scale(${mapScale})`;
  }

  if (mapZoomIn) {
    mapZoomIn.addEventListener('click', () => {
      mapScale = Math.min(2.2, +(mapScale + 0.35).toFixed(2));
      applyMapTransform();
    });
  }

  if (mapZoomOut) {
    mapZoomOut.addEventListener('click', () => {
      mapScale = Math.max(1, +(mapScale - 0.35).toFixed(2));
      if (mapScale === 1) {
        mapPanX = 0;
        mapPanY = 0;
      }
      applyMapTransform();
    });
  }

  if (mapViewport && heroMapCanvas) {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    mapViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.hero-map-zoom')) return;
      dragging = true;
      startX = e.clientX - mapPanX;
      startY = e.clientY - mapPanY;
      heroMapCanvas.classList.add('is-dragging');
      mapViewport.setPointerCapture(e.pointerId);
    });

    mapViewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (mapScale <= 1.02) mapScale = 1.3;
      mapPanX = e.clientX - startX;
      mapPanY = e.clientY - startY;
      applyMapTransform();
    });

    const stopDrag = () => {
      dragging = false;
      heroMapCanvas.classList.remove('is-dragging');
    };
    mapViewport.addEventListener('pointerup', stopDrag);
    mapViewport.addEventListener('pointercancel', stopDrag);
  }

  function setHeroMapState(isOpen) {
    if (!heroShowcase || !heroMapPanel || !toggleHeroMapBtn) return;
    heroShowcase.classList.toggle('is-map-open', isOpen);
    heroMapPanel.setAttribute('aria-hidden', String(!isOpen));
    toggleHeroMapBtn.setAttribute('aria-expanded', String(isOpen));
    if (toggleHeroMapText) {
      toggleHeroMapText.textContent = isOpen ? 'Скрыть карту' : 'Как нас найти';
    }
  }

  if (toggleHeroMapBtn) {
    toggleHeroMapBtn.addEventListener('click', () => {
      const willOpen = !heroShowcase.classList.contains('is-map-open');
      setHeroMapState(willOpen);
    });
  }

  if (closeHeroMapBtn) {
    closeHeroMapBtn.addEventListener('click', () => {
      setHeroMapState(false);
    });
  }

  document.querySelectorAll('.js-scroll-to-map').forEach((link) => {
    link.addEventListener('click', () => {
      setHeroMapState(true);
    });
  });

  // --- 2. Фиксированная шапка и мобильное бургер-меню ---
  const header = document.querySelector('.site-header');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  const closeMobileMenu = () => {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  };

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = burgerBtn.classList.toggle('is-open');
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a, .js-open-preorder').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  // --- 3. Контроллер мобильных горизонтальных слайдеров ---
  function initHorizontalSlider({ trackId, prevId, nextId, dotsId, itemSelector }) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const dotsWrap = document.getElementById(dotsId);
    if (!track) return { syncDots: () => {}, scrollToIndex: () => {} };

    const getItems = () => Array.from(track.querySelectorAll(itemSelector));

    const getActiveIndex = () => {
      const items = getItems();
      if (!items.length) return 0;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;
      let closestIdx = 0;
      let minDelta = Infinity;
      items.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const delta = Math.abs(itemCenter - trackCenter);
        if (delta < minDelta) {
          minDelta = delta;
          closestIdx = idx;
        }
      });
      return closestIdx;
    };

    const syncDots = () => {
      if (!dotsWrap) return;
      const items = getItems();
      if (dotsWrap.children.length !== items.length) {
        dotsWrap.innerHTML = items
          .map((_, i) => `<span class="slider-dot${i === 0 ? ' is-active' : ''}" data-slide="${i}"></span>`)
          .join('');
      }
      const activeIdx = getActiveIndex();
      Array.from(dotsWrap.children).forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeIdx);
      });
    };

    const scrollToIndex = (targetIdx) => {
      const items = getItems();
      if (!items.length) return;
      const count = items.length;
      const safeIdx = ((targetIdx % count) + count) % count;
      const target = items[safeIdx];
      const trackRect = track.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const delta = (targetRect.left - trackRect.left) - (trackRect.width - targetRect.width) / 2;
      track.scrollTo({ left: Math.max(0, track.scrollLeft + delta), behavior: 'smooth' });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => scrollToIndex(getActiveIndex() - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => scrollToIndex(getActiveIndex() + 1));
    }
    if (dotsWrap) {
      dotsWrap.addEventListener('click', (e) => {
        const dot = e.target.closest('.slider-dot');
        if (!dot) return;
        const idx = Number(dot.dataset.slide);
        if (!Number.isNaN(idx)) scrollToIndex(idx);
      });
    }

    let ticking = false;
    track.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            syncDots();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', syncDots);
    syncDots();

    return { syncDots, scrollToIndex };
  }

  initHorizontalSlider({
    trackId: 'noveltiesTrack',
    prevId: 'novPrev',
    nextId: 'novNext',
    dotsId: 'novDots',
    itemSelector: '.novelty-pair'
  });

  const menuSlider = initHorizontalSlider({
    trackId: 'menuGrid',
    prevId: 'menuPrev',
    nextId: 'menuNext',
    dotsId: 'menuDots',
    itemSelector: '.drink-card'
  });

  // --- 4. Интерактивное переключение вкладок реального меню ---
  const menuGrid = document.getElementById('menuGrid');
  const tabButtons = document.querySelectorAll('.menu-tab');

  function renderMenuCategory(categoryKey) {
    const items = MENU_DATA[categoryKey];
    if (!menuGrid || !items) return;

    menuGrid.classList.add('is-switching');

    window.setTimeout(() => {
      menuGrid.innerHTML = items
        .map(
          (item) => `
            <article class="drink-card">
              <div class="drink-card__media">
                <img src="${item.image}" alt="${item.alt}" loading="lazy" />
              </div>
              <div class="drink-card__body">
                <h3 class="drink-card__title">${item.title}</h3>
                <p class="drink-card__desc">${item.desc}</p>
                <div class="drink-card__footer">
                  <span class="drink-card__volumes">${item.volumes}</span>
                  <button type="button" class="drink-card__order js-open-preorder" data-drink="${item.orderLabel}">Заказать</button>
                </div>
              </div>
            </article>
          `
        )
        .join('');

      menuGrid.scrollTo({ left: 0, behavior: 'auto' });
      menuSlider.syncDots();
      menuGrid.classList.remove('is-switching');
    }, 160);
  }

  function activateTab(categoryKey) {
    tabButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === categoryKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    renderMenuCategory(categoryKey);
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      if (cat && !btn.classList.contains('is-active')) {
        activateTab(cat);
      }
    });
  });

  document.querySelectorAll('[data-select-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.getAttribute('data-select-tab');
      if (cat) activateTab(cat);
    });
  });

  // --- 5. Модальное окно быстрого предзаказа ---
  const modal = document.getElementById('preorderModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const orderDrinkInput = document.getElementById('orderDrink');
  const preorderForm = document.getElementById('preorderForm');
  const preorderStatus = document.getElementById('preorderStatus');

  const openModal = (drinkTitle) => {
    if (!modal) return;
    if (orderDrinkInput && drinkTitle) {
      orderDrinkInput.value = drinkTitle;
    }
    if (preorderStatus) {
      preorderStatus.textContent = '';
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.js-open-preorder');
    if (trigger) {
      e.preventDefault();
      openModal(trigger.getAttribute('data-drink') || 'Капучино (300 мл — 280 ₽)');
      return;
    }
    if (modal && e.target === modal) {
      closeModal();
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
      setHeroMapState(false);
    }
  });

  if (preorderForm) {
    preorderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById('orderName')?.value || 'Гость').trim();
      const timeVal = document.getElementById('orderTime')?.value || 'Через 10 минут';
      if (preorderStatus) {
        preorderStatus.textContent = `Спасибо, ${nameVal}! Ждём вас на Вознесенской, 32А (${timeVal.toLowerCase()}). Дай пять!`;
      }
      window.setTimeout(() => {
        closeModal();
        preorderForm.reset();
      }, 2200);
    });
  }

  // --- 6. Подписка в подвале ---
  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeEmail = document.getElementById('subscribeEmail');
  const subscribeMsg = document.getElementById('subscribeMsg');

  if (subscribeForm && subscribeEmail && subscribeMsg) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = subscribeEmail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        subscribeMsg.textContent = 'Укажите корректный e-mail.';
        subscribeMsg.classList.add('is-error');
        return;
      }
      subscribeMsg.classList.remove('is-error');
      subscribeMsg.textContent = 'Вы подписаны на новости High Five Coffee!';
      subscribeEmail.value = '';
    });
  }

  // --- 7. Плавное появление при скролле ---
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
