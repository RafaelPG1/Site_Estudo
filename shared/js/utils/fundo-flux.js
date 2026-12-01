/* =============================================
   NEXUS STUDY — shared/js/utils/fundo-flux.js
   Liga o fundo animado (FluxLines) na página.

   - Procura <div id="flux-bg"> dentro de .bg-lines (index.html).
   - Opções = as MESMAS do nexus-preview (cores, opacity 0.12, etc.).
   - Configurações → "Animações": desligado (<html class="sem-animacoes">)
     destrói o fundo; ligado, ele volta na hora.
   - Reduzir movimento do sistema (prefers-reduced-motion): a própria
     biblioteca já respeita.
   - Tema claro: recria o fundo com lightMode (ver OPCOES_CLARO).
   ============================================= */

import { FluxLines } from './flux-lines.js';

const OPCOES = {
  colors: ['#3dd8af', '#6aaee8', '#a78bfa'],   // teal, blue, violet do site
  glow: 1,
  rimWidth: 0.2,
  lineWidth: 1,
  flowDirection: 'down',
  mouseInteraction: true,
  clickSwirl: true,
  speed: 0.5,
  scale: 1.6,
  turbulence: 1,
  fluidity: 0.1,
  sharpness: 2.5,
  shimmer: 1.5,
  mouseStrength: 1,
  mouseRadius: 0.35,
  intro: true,
  lightMode: false,
  opacity: 0.12,
};

/* Tema claro: mesmas formas, só ajusta modo e força (cores mais escuras sobre fundo claro). */
const OPCOES_CLARO = { lightMode: true, opacity: 0.12 };

const html = document.documentElement;
let flux = null;
let temaUsado = null;

const semAnimacoes = () => html.classList.contains('sem-animacoes');
const temaClaro = () => html.dataset.tema === 'light';

function desligar() {
  if (!flux) return;
  try { flux.destroy(); } catch (_) {}
  flux = null; temaUsado = null;
}

function ligar() {
  const el = document.getElementById('flux-bg');
  if (!el || semAnimacoes()) return;
  const claro = temaClaro();
  if (flux && temaUsado === claro) return;          // já está certo
  desligar();
  try {
    flux = FluxLines(el, claro ? { ...OPCOES, ...OPCOES_CLARO } : OPCOES);
    temaUsado = claro;
  } catch (e) { console.warn('[fundo-flux] não iniciou:', e); }
}

function sincronizar() { semAnimacoes() ? desligar() : ligar(); }

function iniciar() {
  sincronizar();
  new MutationObserver(sincronizar).observe(html, {
    attributes: true, attributeFilter: ['class', 'data-tema'],
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
else iniciar();
