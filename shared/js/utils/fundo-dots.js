// Pontinhos do fundo dos jogos de entretenimento: visual igual ao antigo (discretos),
// com a animação do DotGrid ao passar o mouse / clicar.
import { DotGrid } from './dot-grid.js';

const CORES = {
  dark:  { baseColor: '#14151b', activeColor: '#ffffff' },
  light: { baseColor: '#d3cdbd', activeColor: '#5b4bd6' }
};
const root = document.documentElement;
const tema = () => (root.dataset.tema === 'light' ? 'light' : 'dark');
const calmo = () => root.classList.contains('sem-animacoes');

const arena = document.querySelector('.arena');
if (arena) {
  if (/rgb\(13, 22, 56\)/.test(getComputedStyle(arena).backgroundImage)) arena.classList.add('dot-host--elipse');
  arena.classList.add('dot-host');
  const el = document.createElement('div');
  el.id = 'dot-bg';
  el.setAttribute('aria-hidden', 'true');
  arena.prepend(el);

  const dg = DotGrid(el, {
    ...CORES[tema()],
    dotSize: 1.6, gap: 20.4,         // pontos de 2px a cada 22px, como antes
    intro: false,                 // sem animação de entrada: só reage ao mouse
    mouseInteraction: !calmo(), clickShock: !calmo()
  });
  const aplicar = () => dg.update({ ...CORES[tema()], mouseInteraction: !calmo(), clickShock: !calmo() });
  new MutationObserver(aplicar).observe(root, { attributes: true, attributeFilter: ['data-tema', 'class'] });
}
