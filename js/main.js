// Troque pelo número da clínica: 55 + DDD + número
const TELEFONE = '5500000000000';

const abrirWhats = (msg) =>
  window.open(`https://wa.me/${TELEFONE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');

document.querySelectorAll('[data-whats]').forEach((el) => {
  el.href = `https://wa.me/${TELEFONE}?text=${encodeURIComponent(el.dataset.whats)}`;
  el.target = '_blank';
  el.rel = 'noopener';
});

const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('.menu-btn');
const alternarMenu = (abrir) => {
  menu.classList.toggle('aberto', abrir);
  menuBtn.setAttribute('aria-expanded', abrir);
};
menuBtn.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', () => alternarMenu(false));

const trilho = document.querySelector('.trilho');
document.querySelectorAll('.seta').forEach((seta) =>
  seta.addEventListener('click', () =>
    trilho.scrollBy({ left: seta.dataset.dir * 276, behavior: 'smooth' })));

document.querySelector('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const { nome, servico, data } = Object.fromEntries(new FormData(e.target));
  const dia = data.split('-').reverse().join('/');
  abrirWhats(`Olá! Sou ${nome} e quero agendar: ${servico}, no dia ${dia}.`);
});
