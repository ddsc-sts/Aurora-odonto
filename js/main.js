// Número ilustrativo: +55, DDD 99 e telefone 99999-9999.
const TELEFONE = '5599999999999';

document.querySelectorAll('[data-whats]').forEach((link) => {
  link.href = `https://wa.me/${TELEFONE}?text=${encodeURIComponent(link.dataset.whats)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('.menu-btn');

function alternarMenu(aberto) {
  menu.classList.toggle('aberto', aberto);
  menuBtn.setAttribute('aria-expanded', String(aberto));
  menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
}

menuBtn.addEventListener('click', () => {
  alternarMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => alternarMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
    alternarMenu(false);
    menuBtn.focus();
  }
});

const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementosRevelados = [...document.querySelectorAll('[data-reveal]')];

if (!movimentoReduzido && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -28px 0px' });

  elementosRevelados.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
    observer.observe(element);
  });
}
