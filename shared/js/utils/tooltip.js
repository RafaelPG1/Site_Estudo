/* =============================================
   NEXUS STUDY — shared/js/utils/tooltip.js  (v27)
   Tooltip visual para o site inteiro (home, resumos, ...).
   - Troca o title="" do navegador (feio, lento, sem estilo) por um
     tooltip próprio: o atributo vira data-tt e o title é removido.
   - Botões só com ícone (sem texto) usam o aria-label como tooltip.
   - Vale também para o que o JS cria depois (MutationObserver).
   Visual: shared/css/utils/tooltip.css. Elementos com data-tip (índice,
   formatador) têm tooltip próprio e ficam de fora.
   Para ligar numa página: <link> do tooltip.css + este arquivo como
   <script type="module"> (ele se inicia sozinho, uma vez).
   ============================================= */
const MOUSE  = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
const ATRASO = 320;   // ms até aparecer no hover (foco por teclado: imediato)
const MARGEM = 8;
const FOLGA  = 8;

const FORA = '[data-tip], .fmt, .rm-toc__action, .hero-continuo-btn';
// title em iframe/link/style etc. não é dica visual (iframe usa como nome acessível).
const IGNORAR_TAG = /^(IFRAME|LINK|STYLE|OBJECT|EMBED|SCRIPT|META|HTML|BODY|ABBR)$/;

function _converter(el) {
  if (!el.hasAttribute?.('title') || IGNORAR_TAG.test(el.tagName) || el.closest(FORA)) return;
  const t = el.getAttribute('title');
  if (!t) return;
  el.dataset.tt = t;
  el.removeAttribute('title');
  if (!el.hasAttribute('aria-label') && !el.textContent.trim()) el.setAttribute('aria-label', t);
}

function _auto(el) {
  if (el.dataset.tt || el.closest(FORA)) return;
  if (el.getAttribute('aria-label') && !el.textContent.trim()) el.dataset.ttAuto = '1';
}

function _varrer(raiz) {
  if (raiz.nodeType !== 1) return;
  [raiz, ...raiz.querySelectorAll('[title]')].forEach(_converter);
  [raiz, ...raiz.querySelectorAll('button[aria-label], a[aria-label]')]
    .filter(e => e.matches('button, a')).forEach(_auto);
}

function _texto(el) {
  return el.dataset.tt || (el.dataset.ttAuto ? el.getAttribute('aria-label') : '');
}

export function iniciarTooltips() {
  if (document.documentElement.dataset.ttReady) return;
  document.documentElement.dataset.ttReady = '1';

  let tip = null, seta = null, alvo = null, timer = 0;

  const criar = () => {
    tip = document.createElement('div');
    tip.className = 'nx-tip';
    tip.id = 'nx-tip';
    tip.setAttribute('role', 'tooltip');
    seta = document.createElement('span');
    seta.className = 'nx-tip__seta';
    tip.append(document.createElement('span'), seta);
    document.body.appendChild(tip);
  };

  const esconder = () => {
    clearTimeout(timer);
    alvo?.removeAttribute('aria-describedby');
    alvo = null;
    tip?.classList.remove('is-on');
  };

  const mostrar = el => {
    const texto = _texto(el);
    if (!texto) return;
    if (!tip) criar();
    alvo = el;
    el.setAttribute('aria-describedby', tip.id);
    tip.firstChild.textContent = texto;

    // Mesma calibração do tooltip do formatador: mede a origem/escala reais
    // do position:fixed (a página usa zoom) para posicionar com exatidão.
    tip.style.transition = 'none'; tip.style.transform = 'none'; tip.style.bottom = 'auto';
    tip.style.left = '0px'; tip.style.top = '0px';
    const o0 = tip.getBoundingClientRect();
    tip.style.left = '100px'; tip.style.top = '100px';
    const o1 = tip.getBoundingClientRect();
    tip.style.transition = ''; tip.style.transform = '';
    const escala = (o1.left - o0.left) / 100 || 1;

    const r = el.getBoundingClientRect();
    const w = o0.width, h = o0.height;
    const vw = document.documentElement.clientWidth;
    const cabeEmCima = r.top - h - FOLGA >= MARGEM;
    const centro = r.left + r.width / 2;
    const left = Math.min(Math.max(centro - w / 2, MARGEM), Math.max(MARGEM, vw - w - MARGEM));
    const top = cabeEmCima ? r.top - h - FOLGA : r.bottom + FOLGA;

    tip.dataset.lado = cabeEmCima ? 'cima' : 'baixo';
    tip.style.left = Math.round((left - o0.left) / escala) + 'px';
    tip.style.top  = Math.round((top  - o0.top)  / escala) + 'px';
    tip.style.setProperty('--seta-x', Math.round(Math.min(Math.max(centro - left, 14), w - 14) / escala) + 'px');
    tip.classList.add('is-on');
  };

  const achar = e => e.target.closest?.('[data-tt], [data-tt-auto]');

  document.addEventListener('mouseover', e => {
    if (!MOUSE?.matches) return;
    const el = achar(e);
    if (!el || el === alvo) return;
    clearTimeout(timer);
    if (tip?.classList.contains('is-on')) mostrar(el);   // já aberto: troca sem atraso
    else timer = setTimeout(() => mostrar(el), ATRASO);
  });
  document.addEventListener('mouseout', e => {
    const el = achar(e);
    if (!el || el.contains(e.relatedTarget)) return;
    esconder();
  });
  document.addEventListener('focusin', e => {
    const el = achar(e);
    if (el && el.matches(':focus-visible')) { clearTimeout(timer); mostrar(el); }
  });
  document.addEventListener('focusout', esconder);
  document.addEventListener('click', esconder);
  window.addEventListener('scroll', esconder, true);
  window.addEventListener('blur', esconder);
  window.addEventListener('resize', esconder);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') esconder(); });

  _varrer(document.body);
  new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'attributes') _converter(m.target);
      else m.addedNodes.forEach(_varrer);
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['title'] });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarTooltips, { once: true });
else iniciarTooltips();
