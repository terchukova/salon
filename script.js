/* ============================================================
   САЛОН «МИРАМАР» — основной скрипт (ТОП-5 версия)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. ПРЕЛОАДЕР ---------- */
  window.addEventListener('load', () => {
    const pre = document.getElementById('preloader');
    if (pre) setTimeout(() => pre.classList.add('preloader--hidden'), 1200);
  });

  /* ---------- 2. КАСТОМНЫЙ КУРСОР ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    });
    (function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    })();
    document.querySelectorAll('a, button, input, textarea, select, summary, img, label')
      .forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
  }

  /* ---------- 3. МОБИЛЬНОЕ МЕНЮ ---------- */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      menu.classList.toggle('open');
      burger.textContent = menu.classList.contains('open') ? '✕' : '☰';
    });
    menu.addEventListener('click', e => {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        burger.textContent = '☰';
      }
    });
  }

  /* ---------- 4. СТАТУС РАБОТЫ ---------- */
  const statusEl = document.getElementById('workStatus');
  if (statusEl) {
    const updateStatus = () => {
      const hour = new Date().getHours();
      const isOpen = hour >= 9 && hour < 21;
      statusEl.textContent = isOpen ? '🟢 Открыто' : '🔴 Закрыто';
      statusEl.style.color = isOpen ? '#2e7d32' : '#c62828';
    };
    updateStatus();
    setInterval(updateStatus, 60000);
  }

  /* ---------- 5. АКЦИЯ ДНЯ ---------- */
  const specialOfDay = document.getElementById('specialOfDay');
  const specials = [
    { name: 'Стрижка + укладка',   desc: 'Скидка 20% для новых клиентов',     price: '1 200 ₽' },
    { name: 'Маникюр + педикюр',   desc: 'Комплекс со скидкой 15%',           price: '2 200 ₽' },
    { name: 'Окрашивание в блонд', desc: 'Бесплатная консультация колориста', price: 'от 3 500 ₽' },
    { name: 'Уход для лица',       desc: 'Подарок к любой процедуре',         price: '2 500 ₽' },
    { name: 'Ламинирование ресниц',desc: 'Скидка 10% по вторникам',           price: '1 800 ₽' },
    { name: 'SPA-ритуал',          desc: 'Расслабляющая программа 90 минут',  price: '3 500 ₽' },
    { name: 'Укладка + макияж',    desc: 'Вечерний образ под ключ',           price: '2 800 ₽' },
  ];
  if (specialOfDay) {
    const item = specials[new Date().getDay() % specials.length];
    specialOfDay.innerHTML = `
      <p>Специальное предложение сегодня:</p>
      <strong>${item.name}</strong>
      <p>${item.desc}</p>
      <p class="special-price">${item.price}</p>
    `;
  }

  /* ---------- 6. ЛАЙТБОКС ГАЛЕРЕИ ---------- */
  const galleryImgs = document.querySelectorAll('.gallery img');
  if (galleryImgs.length) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.innerHTML = '<span class="lightbox__close">✕</span>';
    document.body.appendChild(overlay);
    const overlayImg = document.createElement('img');
    overlay.appendChild(overlayImg);

    galleryImgs.forEach(img => {
      img.addEventListener('click', () => {
        overlayImg.src = img.src;
        overlayImg.alt = img.alt;
        overlay.classList.add('lightbox--active');
        document.body.style.overflow = 'hidden';
      });
    });
    const closeLightbox = () => {
      overlay.classList.remove('lightbox--active');
      document.body.style.overflow = '';
    };
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.classList.contains('lightbox__close')) closeLightbox();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  }

  /* ---------- 7. АНИМАЦИЯ СЧЁТЧИКОВ ---------- */
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const animateCounter = el => {
      const target = +el.dataset.target;
      const step = target / (1600 / 16);
      let current = 0;
      const tick = () => {
        current += step;
        if (current < target) { el.textContent = Math.floor(current); requestAnimationFrame(tick); }
        else el.textContent = target;
      };
      tick();
    };
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounter(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => obs.observe(c));
  }

  /* ---------- 8. КНОПКА «ВВЕРХ» ---------- */
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.textContent = '↑';
  toTop.setAttribute('aria-label', 'Наверх');
  document.body.appendChild(toTop);
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('to-top--visible', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 9. ТЁМНАЯ ТЕМА ---------- */
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('miramar-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  if (themeBtn) {
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('miramar-theme', isDark ? 'dark' : 'light');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
  }

  /* ---------- 10. ПЛАВНЫЙ СКРОЛЛ ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- 11. ПОЯВЛЕНИЕ СЕКЦИЙ ---------- */
  const revealEls = document.querySelectorAll(
    '.section__title, .card, .team-card, .review, .steps li, .about__img, .about__text, .calc__item, .pricelist li, .quiz__option, .booking__step, .ba-slider'
  );
  revealEls.forEach(el => el.classList.add('reveal'));
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObs.observe(el));

  /* ---------- 12. ТЕНЬ ШАПКИ + ПРОГРЕСС ---------- */
  const header = document.getElementById('header');
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (window.scrollY / h) * 100 + '%';
    }
  }, { passive: true });

  /* ---------- 13. ПАРАЛЛАКС HERO ---------- */
  const hero = document.querySelector('.hero');
  if (hero && window.matchMedia('(min-width: 769px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        hero.style.backgroundPosition = `center ${y * 0.4}px`;
        const content = hero.querySelector('.hero__content');
        if (content) {
          content.style.transform = `translateY(${y * 0.25}px)`;
          content.style.opacity = Math.max(0, 1 - y / 600);
        }
      }
    }, { passive: true });
  }

  /* ---------- 14. СЛАЙДЕР ОТЗЫВОВ ---------- */
  const slider = document.getElementById('reviewSlider');
  if (slider) {
    const track = slider.querySelector('.slider__track');
    const slides = track.querySelectorAll('.review');
    const dotsWrap = document.getElementById('reviewDots');
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    let current = 0, autoplayId;

    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('span');

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }
    function startAutoplay() { autoplayId = setInterval(() => goTo(current + 1), 5000); }
    function stopAutoplay()  { clearInterval(autoplayId); }
    prevBtn.addEventListener('click', () => { goTo(current - 1); stopAutoplay(); startAutoplay(); });
    nextBtn.addEventListener('click', () => { goTo(current + 1); stopAutoplay(); startAutoplay(); });
    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 50) goTo(diff < 0 ? current + 1 : current - 1);
      startAutoplay();
    });
    startAutoplay();
  }

  /* ---------- 15. КАЛЬКУЛЯТОР ---------- */
  const calcItems = document.querySelectorAll('.calc__item input');
  const calcTotal = document.getElementById('calcTotal');
  const calcDiscount = document.getElementById('calcDiscount');
  function updateCalc() {
    let total = 0, count = 0;
    calcItems.forEach(item => { if (item.checked) { total += +item.dataset.price; count++; } });
    let discountPercent = 0;
    if (count >= 5) discountPercent = 15;
    else if (count >= 3) discountPercent = 10;
    const final = Math.round(total * (1 - discountPercent / 100));
    calcTotal.textContent = final.toLocaleString('ru-RU') + ' ₽';
    if (discountPercent > 0) {
      calcDiscount.textContent = `🎉 Скидка ${discountPercent}% (экономия ${(total - final).toLocaleString('ru-RU')} ₽)`;
    } else calcDiscount.textContent = '';
  }
  calcItems.forEach(item => item.addEventListener('change', updateCalc));

  /* ---------- 16. КУПОН ---------- */
  const coupon = document.getElementById('coupon');
  const couponClose = document.getElementById('couponClose');
  const couponUse = document.getElementById('couponUse');
  const copyBtn = document.getElementById('copyCode');
  const couponCode = document.getElementById('couponCode');
  if (coupon && !localStorage.getItem('couponShown')) {
    setTimeout(() => { coupon.classList.add('coupon--active'); localStorage.setItem('couponShown', '1'); }, 15000);
  }
  const closeCoupon = () => coupon && coupon.classList.remove('coupon--active');
  if (couponClose) couponClose.addEventListener('click', closeCoupon);
  if (couponUse) couponUse.addEventListener('click', closeCoupon);
  if (coupon) coupon.addEventListener('click', e => { if (e.target === coupon) closeCoupon(); });
  if (copyBtn && couponCode) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(couponCode.textContent);
      copyBtn.textContent = '✅';
      setTimeout(() => copyBtn.textContent = '📋', 2000);
    });
  }

  /* ---------- 17. ЧАСТИЦЫ ---------- */
  const particlesWrap = document.createElement('div');
  particlesWrap.className = 'particles';
  document.body.appendChild(particlesWrap);
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = Math.random() * 12 + 4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 15 + 12) + 's';
    p.style.animationDelay = (Math.random() * 15) + 's';
    particlesWrap.appendChild(p);
  }

  /* ---------- 18. СЛАЙДЕР ДО/ПОСЛЕ ---------- */
  const baSlider = document.getElementById('baSlider');
  if (baSlider) {
    const afterWrap = baSlider.querySelector('.ba-slider__after-wrap');
    let dragging = false;

    const setPos = clientX => {
      const rect = baSlider.getBoundingClientRect();
      let x = (clientX - rect.left) / rect.width;
      x = Math.max(0.02, Math.min(0.98, x));
      afterWrap.style.width = (x * 100) + '%';
    };

    baSlider.addEventListener('mousedown', e => { dragging = true; setPos(e.clientX); });
    window.addEventListener('mouseup', () => dragging = false);
    baSlider.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
    baSlider.addEventListener('touchstart', e => { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', () => dragging = false);
    baSlider.addEventListener('touchmove', e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
  }

  /* ---------- 19. КВИЗ «ПОДБЕРИ УСЛУГУ» ---------- */
  const quiz = document.getElementById('quiz');
  if (quiz) {
    const steps = quiz.querySelectorAll('.quiz__step');
    const progress = document.getElementById('quizProgress');
    const result = document.getElementById('quizResult');
    const answers = {};
    let currentStep = 0;

    const recommendations = {
      'hair-classic': { name: 'Стрижка + укладка', desc: 'Классическая стрижка с уходом и укладкой от топ-стилиста.', price: '2 500 ₽' },
      'hair-experiment': { name: 'Окрашивание balayage', desc: 'Модное окрашивание с плавным переходом цвета.', price: 'от 6 000 ₽' },
      'hair-special': { name: 'Вечерняя причёска', desc: 'Сложная укладка и макияж для особого события.', price: 'от 4 500 ₽' },
      'nails-classic': { name: 'Маникюр с покрытием', desc: 'Аппаратный маникюр + гель-лак любого цвета.', price: '1 800 ₽' },
      'nails-experiment': { name: 'Дизайн ногтей', desc: 'Маникюр + авторский дизайн от Ирины.', price: '2 800 ₽' },
      'nails-special': { name: 'Маникюр + педикюр', desc: 'Комплексный уход с премиальными покрытиями.', price: '3 600 ₽' },
      'face-classic': { name: 'Чистка лица', desc: 'Глубокое очищение и уход по типу кожи.', price: '3 000 ₽' },
      'face-experiment': { name: 'Пилинг + массаж', desc: 'Обновление кожи и лифтинг-массаж.', price: '4 500 ₽' },
      'face-special': { name: 'SPA-ритуал для лица', desc: '90 минут полного релакса и ухода.', price: '5 000 ₽' },
    };

    function updateQuiz() {
      progress.style.width = ((currentStep + 1) / 3 * 100) + '%';
    }
    updateQuiz();

    steps.forEach((step, idx) => {
      step.querySelectorAll('.quiz__option').forEach(btn => {
        btn.addEventListener('click', () => {
          answers[idx] = btn.dataset.value;
          step.style.display = 'none';
          currentStep++;
          if (currentStep < steps.length) {
            steps[currentStep].style.display = 'block';
            updateQuiz();
          } else {
            showResult();
          }
        });
      });
    });

    function showResult() {
      progress.style.width = '100%';
      const key = answers[0] + '-' + answers[1];
      const rec = recommendations[key] || { name: 'Индивидуальная консультация', desc: 'Мастер подберёт услугу под ваш запрос.', price: 'бесплатно' };
      document.getElementById('quizRecName').textContent = rec.name;
      document.getElementById('quizRecDesc').textContent = rec.desc;
      document.getElementById('quizRecPrice').textContent = rec.price;
      result.style.display = 'block';
    }

    document.getElementById('quizRestart').addEventListener('click', () => {
      currentStep = 0;
      Object.keys(answers).forEach(k => delete answers[k]);
      steps.forEach((s, i) => s.style.display = i === 0 ? 'block' : 'none');
      result.style.display = 'none';
      updateQuiz();
    });
  }

  /* ---------- 20. КАЛЕНДАРЬ БРОНИРОВАНИЯ ---------- */
  const bookingDates = document.getElementById('bookingDates');
  const bookingTimes = document.getElementById('bookingTimes');
  const bookingService = document.getElementById('bookingService');
  const bookingForm = document.getElementById('bookingForm');
  const bookingNote = document.getElementById('bookingNote');
  let selectedDate = null;
  let selectedTime = null;

  if (bookingDates) {
    const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const btn = document.createElement('button');
      btn.className = 'booking__date';
      btn.innerHTML = `<span class="booking__date-day">${days[d.getDay()]}</span><span class="booking__date-num">${d.getDate()}</span>`;
      btn.dataset.date = d.toISOString().split('T')[0];
      btn.addEventListener('click', () => {
        bookingDates.querySelectorAll('.booking__date').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDate = btn.dataset.date;
        selectedTime = null;
        renderTimes();
      });
      bookingDates.appendChild(btn);
    }
  }

  function renderTimes() {
    if (!selectedDate) return;
    bookingTimes.innerHTML = '';
    const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
    const busy = ['11:00', '14:00', '16:00']; // демо: занятые слоты
    times.forEach(t => {
      const b = document.createElement('button');
      b.className = 'booking__time';
      b.textContent = t;
      if (busy.includes(t)) { b.disabled = true; }
      else {
        b.addEventListener('click', () => {
          bookingTimes.querySelectorAll('.booking__time').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          selectedTime = t;
        });
      }
      bookingTimes.appendChild(b);
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = bookingForm.bName.value.trim();
      const phone = bookingForm.bPhone.value.trim();
      if (!bookingService.value) return bookNote('❌ Выберите услугу', 'error');
      if (!selectedDate) return bookNote('❌ Выберите дату', 'error');
      if (!selectedTime) return bookNote('❌ Выберите время', 'error');
      if (name.length < 2) return bookNote('❌ Введите имя', 'error');
      if (phone.replace(/\D/g, '').length < 10) return bookNote('❌ Введите корректный телефон', 'error');
      bookNote(`✅ ${name}, вы записаны на ${selectedDate} в ${selectedTime}. Ждём вас!`, 'success');
      bookingForm.reset();
      setTimeout(() => { bookNote.textContent = ''; bookNote.className = 'form__note'; }, 6000);
    });
  }
  function bookNote(text, type) {
    bookingNote.textContent = text;
    bookingNote.className = 'form__note ' + type;
    setTimeout(() => { bookingNote.textContent = ''; bookingNote.className = 'form__note'; }, 6000);
  }

  /* ---------- 21. ВСПЛЫВАШКИ «ТОЛЬКО ЧТО ЗАПИСАЛИСЬ» ---------- */
  const names = ['Анна', 'Мария', 'Ольга', 'Екатерина', 'Дарья', 'Елена', 'Наталья', 'Ирина'];
  const services = ['стрижку', 'окрашивание', 'маникюр', 'педикюр', 'чистку лица', 'укладку'];
  function showToast() {
    const toast = document.createElement('div');
    toast.className = 'toast';
    const name = names[Math.floor(Math.random() * names.length)];
    const service = services[Math.floor(Math.random() * services.length)];
    const min = Math.floor(Math.random() * 25) + 1;
    toast.innerHTML = `
      <div class="toast__icon">✨</div>
      <p><strong>${name}</strong> только что записалась на ${service}<br><small>${min} минут назад</small></p>
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('toast--visible'), 100);
    setTimeout(() => {
      toast.classList.remove('toast--visible');
      setTimeout(() => toast.remove(), 600);
    }, 5000);
  }
  setTimeout(showToast, 8000);
  setInterval(showToast, 25000);

  /* ---------- 22. ЧАТ-БОТ МИЯ ---------- */
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatQuick = document.getElementById('chatQuick');

  if (chatToggle && chatWindow) {
    chatToggle.addEventListener('click', () => {
      chatWindow.classList.toggle('open');
      const badge = chatToggle.querySelector('.chat__badge');
      if (badge) badge.style.display = 'none';
    });
    chatClose.addEventListener('click', () => chatWindow.classList.remove('open'));

    const botReplies = {
      'сколько стоит стрижка': 'Женская стрижка — 1 800 ₽, мужская — 1 200 ₽. В стоимость входит мытьё, укладка и консультация. Записать вас?',
      'как записаться': 'Вы можете записаться через форму на сайте (раздел «Онлайн-запись»), позвонить по телефону +7 (999) 123-45-67 или написать нам в WhatsApp. Как удобнее?',
      'где вы находитесь': 'Мы в центре Москвы: ул. Арбат, 25. 5 минут от метро «Арбатская». Работаем ежедневно с 9:00 до 21:00.',
      'какие у вас акции': 'Сейчас действует скидка 15% на первый визит по промокоду MIRAMAR15! А ещё каждую 5-ю стрижку дарим бесплатно.',
      'цены': 'Стрижка — от 1 500 ₽, окрашивание — от 3 500 ₽, маникюр — 1 800 ₽, чистка лица — 3 000 ₽. Полный прайс — в разделе «Прайс-лист».',
      'маникюр': 'Маникюр с покрытием — 1 800 ₽, педикюр — 2 200 ₽. Работаем с CND и премиальными гель-лаками. Записать вас?',
      'привет': 'Привет! 👋 Чем могу помочь? Расскажу про услуги, цены или помогу записаться.',
    };

    function getBotReply(text) {
      const lower = text.toLowerCase();
      for (const key in botReplies) {
        if (lower.includes(key)) return botReplies[key];
      }
      return 'Интересный вопрос! Передам его администратору. А пока можете записаться через форму на сайте или позвонить нам: +7 (999) 123-45-67.';
    }

    function addMessage(text, isUser = false) {
      const msg = document.createElement('div');
      msg.className = 'chat__msg ' + (isUser ? 'chat__msg--user' : 'chat__msg--bot');
      msg.textContent = text;
      chatMessages.appendChild(msg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function sendMessage(text) {
      if (!text.trim()) return;
      addMessage(text, true);
      chatInput.value = '';
      setTimeout(() => {
        addMessage(getBotReply(text));
      }, 600);
    }

    chatForm.addEventListener('submit', e => {
      e.preventDefault();
      sendMessage(chatInput.value);
    });
    chatQuick.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => sendMessage(btn.dataset.q));
    });
  }

  /* ---------- 23. ФОРМА (общая) ---------- */
  // оставлена на случай, если преподаватель захочет вернуть старую форму
  const form = document.getElementById('orderForm');
  const note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      if (name.length < 2) return showNote('❌ Введите имя', 'error');
      if (phone.replace(/\D/g, '').length < 10) return showNote('❌ Введите корректный телефон', 'error');
      showNote(`✅ Спасибо, ${name}! Мы перезвоним в течение 15 минут.`, 'success');
      form.reset();
    });
  }
  function showNote(text, type) {
    if (!note) return;
    note.textContent = text;
    note.className = 'form__note ' + type;
    setTimeout(() => { note.textContent = ''; note.className = 'form__note'; }, 7000);
  }

});