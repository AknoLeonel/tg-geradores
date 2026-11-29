/* =========================================================
   TG Geradores — interações
   ========================================================= */
(() => {
  const WHATSAPP = '5561995992494';
  const CONVERSION_ID = 'AW-17648210471/ULNbCLGY5sobEKekqd9B';
  const root = document.documentElement;

  /* ---------- Conversão Google Ads (não bloqueia a navegação) ---------- */
  function trackConversion() {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', { send_to: CONVERSION_ID, transport_type: 'beacon' });
    }
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-conversion]')) trackConversion();
  });

  /* ---------- Menu mobile ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const menuIcon = menuBtn.querySelector('i');

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuIcon.className = open ? 'ri-close-line' : 'ri-menu-line';
  }

  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Tema claro/escuro ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  themeToggle.addEventListener('click', () => {
    const light = root.getAttribute('data-theme') !== 'light';
    if (light) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* armazenamento indisponível */ }
  });

  /* ---------- Animação de entrada ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Carrossel de depoimentos ---------- */
  if (typeof window.Swiper === 'function') {
    new window.Swiper('.reviews', {
      rewind: true,
      spaceBetween: 16,
      slidesPerView: 1,
      grabCursor: true,
      autoplay: { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: '.swiper-pagination', clickable: true },
      a11y: { prevSlideMessage: 'Depoimento anterior', nextSlideMessage: 'Próximo depoimento', paginationBulletMessage: 'Ir para o depoimento {{index}}' },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 20 },
        1100: { slidesPerView: 3, spaceBetween: 24 },
      },
    });
  }

  /* ---------- Formulário de orçamento → WhatsApp ---------- */
  const form = document.getElementById('quote-form');
  const formError = document.getElementById('form-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const required = [form.elements.nome, form.elements.uso];
    let firstInvalid = null;

    required.forEach((field) => {
      const invalid = !field.value.trim();
      field.setAttribute('aria-invalid', String(invalid));
      if (invalid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      formError.hidden = false;
      firstInvalid.focus();
      return;
    }
    formError.hidden = true;

    const date = data.data ? new Date(`${data.data}T12:00:00`).toLocaleDateString('pt-BR') : '';
    const lines = [
      'Olá! Gostaria de um orçamento de gerador.',
      `*Nome:* ${data.nome.trim()}`,
      `*Uso:* ${data.uso}`,
      date && `*Data prevista:* ${date}`,
      data.local && data.local.trim() && `*Local:* ${data.local.trim()}`,
      data.mensagem && data.mensagem.trim() && `*Detalhes:* ${data.mensagem.trim()}`,
    ].filter(Boolean);

    trackConversion();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    const link = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener' });
    link.click();
  });

  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
      e.target.setAttribute('aria-invalid', 'false');
    }
  });

  /* ---------- Ano no rodapé ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
