/* =============================================
   NEXUS STUDY — resumo/js/resumo-reader.js
   Tudo relacionado ao modo de leitura (reader):
   índice de seções (TOC), sistema de scroll-spy +
   navegação programática, persistência do accordion,
   construção do corpo do reader, abrir/fechar o
   modal e copiar aula para clipboard.
   ============================================= */

import { playSound } from '../../shared/js/audio/audio-api.js';
import { State, esc, parseInline, smoothScrollTo } from './resumo-utils.js';
import { imgBase, imgBasePasta, encodePath } from './media-config.js';
import { registrarLeitura } from './resumo-continuar.js';

/* Instância ativa do sistema de leitura (scroll-spy + navegação
   programática) — ver initReadingScrollSystem. Usada só dentro deste
   módulo (buildTOC lê para navegar, abrirModal/abrirModalResumao/
   fecharModal criam e limpam), por isso fica local aqui em vez de
   exportada como estado global. */
let _readerScroll = null;

/* ══════════════════════════════════════════════
   TOC — ÍNDICE DE SEÇÕES
══════════════════════════════════════════════ */
export function buildTOC(secoes) {
  // Conteúdo unido (Formatador → Juntar conteúdos): a seção `divisor`
  // abre um grupo no índice (rótulo sem número, como no corpo da leitura)
  // e as seguintes ficam sob ele até o próximo divisor. Conteúdos sem
  // divisor não entram nesse ramo: a marcação é a mesma de sempre.
  const lista = secoes ?? [];
  const modoAulas = lista.some(sec => sec.continuo);   // leitura contínua
  let emGrupo = false;
  let aulaAtual = -1;
  // Quantas seções cada aula tem (para o "3 seções" do cabeçalho).
  const contagem = {};
  if (modoAulas) {
    let k = -1;
    lista.forEach(sec => { if (sec.continuo) { k++; contagem[k] = 0; } else if (k >= 0) contagem[k]++; });
  }
  const items = lista.map((sec, i) => {
    if (modoAulas) {
      // Leitura contínua: cada aula é um grupo recolhível (só a aula em
      // leitura fica aberta). Os tópicos não levam número global — o número
      // já faz parte do título ("1.1 Conceitos…") e o índice 02/03/04
      // era só ruído.
      if (sec.continuo) {
        aulaAtual++;
        const c = sec.continuo;
        const n = c.numero != null ? String(c.numero).padStart(2, '0') : String(aulaAtual + 1).padStart(2, '0');
        const q = contagem[aulaAtual];
        return `
    <li class="rm-toc__item rm-toc__item--grupo rm-toc__aula" data-sec="${i}" data-aula="${aulaAtual}">
      <div class="rm-toc__aula-row">
        <button class="rm-toc__link rm-toc__aula-btn" data-sec="${i}" aria-label="Ir para a aula ${n}: ${esc(c.titulo)}">
          <span class="rm-toc__aula-num">${n}</span>
          <span class="rm-toc__aula-txt">
            <span class="rm-toc__title">${esc(c.titulo)}</span>
            <span class="rm-toc__aula-meta">${q} ${q === 1 ? 'seção' : 'seções'}</span>
          </span>
        </button>
        <button class="rm-toc__aula-toggle" type="button" data-aula="${aulaAtual}" aria-expanded="false" aria-label="Mostrar ou esconder os tópicos da aula ${n}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
    </li>`;
      }
      return `
    <li class="rm-toc__item rm-toc__sub" data-sec="${i}" data-aula="${aulaAtual}">
      <button class="rm-toc__link" data-sec="${i}">
        <span class="rm-toc__title">${esc(sec.titulo)}</span>
      </button>
    </li>`;
    }
    if (sec.divisor) {
      emGrupo = true;
      // "Conteúdo 1 — Título": o rótulo vira uma etiqueta pequena e o título
      // ganha a linha inteira (títulos unidos são longos). Sem esse formato,
      // cai no título inteiro, como antes.
      const m = String(sec.titulo ?? '').match(/^((?:Conteúdo|Aula)\s+[\d\/]+)\s+—\s+([\s\S]+)$/);
      return `
    <li class="rm-toc__item rm-toc__item--grupo" data-sec="${i}">
      <button class="rm-toc__link" data-sec="${i}">
        ${m ? `<span class="rm-toc__grupo-tag">${esc(m[1])}</span>` : ''}
        <span class="rm-toc__title">${esc(m ? m[2] : sec.titulo)}</span>
      </button>
    </li>`;
    }
    return `
    <li class="rm-toc__item${emGrupo ? ' rm-toc__item--em-grupo' : ''}" data-sec="${i}">
      <button class="rm-toc__link" data-sec="${i}">
        <span class="rm-toc__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="rm-toc__title">${esc(sec.titulo)}</span>
      </button>
    </li>`;
  }).join('');

  const listDesktop = document.getElementById('rm-toc-list');
  const listMobile  = document.getElementById('rm-toc-list-mobile');
  if (listDesktop) listDesktop.innerHTML = items;
  if (listMobile)  listMobile.innerHTML  = items;
  [listDesktop, listMobile].forEach(l => l?.classList.toggle('rm-toc__list--aulas', modoAulas));
  _tocPinned.clear(); _tocFechada.clear(); _tocAulaAtual = null;
  _montarControlesAulas(modoAulas);
  if (modoAulas) _idsAulas().forEach(a => _tocPinned.add(a));   // começa tudo aberto
  if (modoAulas) _sincronizarTocAulas(0);

  document.querySelectorAll('.rm-toc__link').forEach(btn => {
    btn.addEventListener('click', () => {
      playSound('select', 'resumos');
      // Toda a lógica de navegação (fixar seleção, abrir seção,
      // rolar, e devolver o controle ao scroll-spy no fim) vive em
      // _readerScroll.navigateTo — única fonte de verdade, para não
      // haver duas implementações de scroll competindo pelo controle.
      _readerScroll?.navigateTo(Number(btn.dataset.sec));
    });
  });

  _atualizarBotaoToggle();
}

// Leitura contínua: cada aula do índice abre/fecha. Regras:
// - a aula em leitura abre sozinha (e a anterior fecha, se você não a fixou);
// - o chevron de cada aula abre/fecha só ela (abrir = fixar);
// - o botão do topo abre/fecha todas.
const _tocPinned  = new Set();   // aulas abertas à mão
const _tocFechada = new Set();   // aulas fechadas à mão (só vale p/ a aula atual)
let   _tocAulaAtual = null;

function _idsAulas() {
  return [...document.querySelectorAll('#rm-toc-list .rm-toc__aula')].map(li => li.dataset.aula);
}

function _sincronizarTocAulas(idx) {
  const alvo = document.querySelector(`.rm-toc__item[data-sec="${idx}"][data-aula]`);
  if (!alvo) return;
  if (alvo.dataset.aula !== _tocAulaAtual) {
    _tocAulaAtual = alvo.dataset.aula;
    _tocFechada.clear();
  }
  _aplicarTocAulas();
}

function _aplicarTocAulas() {
  const abertas = new Set(_idsAulas().filter(a => (a === _tocAulaAtual && !_tocFechada.has(a)) || _tocPinned.has(a)));
  document.querySelectorAll('.rm-toc__item[data-aula]').forEach(li => {
    const a = li.dataset.aula;
    if (li.classList.contains('rm-toc__sub')) { li.hidden = !abertas.has(a); return; }
    li.classList.toggle('rm-toc__aula--atual', a === _tocAulaAtual);
    li.classList.toggle('rm-toc__aula--aberta', abertas.has(a));
    li.querySelector('.rm-toc__aula-toggle')?.setAttribute('aria-expanded', String(abertas.has(a)));
  });
  const todas = _idsAulas();
  const tudo = todas.length > 0 && todas.every(a => abertas.has(a));
  document.querySelectorAll('.rm-toc__action--aulas').forEach(btn => {
    btn.dataset.state = tudo ? 'open' : 'closed';
    const tip = btn.querySelector('.rm-toc__action-tip');
    const txt = tudo ? 'Recolher todas as aulas' : 'Expandir todas as aulas';
    if (tip) tip.textContent = txt;
    btn.setAttribute('aria-label', txt);
  });
}

function _alternarAula(a) {
  const aberta = document.querySelector(`#rm-toc-list .rm-toc__sub[data-aula="${a}"]`)?.hidden === false;
  if (aberta) {
    _tocPinned.delete(a);
    if (a === _tocAulaAtual) _tocFechada.add(a);
  } else {
    _tocPinned.add(a);
    _tocFechada.delete(a);
  }
  _aplicarTocAulas();
}

function _alternarTodasAulas() {
  const btn = document.querySelector('.rm-toc__action--aulas');
  const ids = _idsAulas();
  if (btn?.dataset.state === 'open') { _tocPinned.clear(); ids.forEach(a => _tocFechada.add(a)); }
  else { ids.forEach(a => _tocPinned.add(a)); _tocFechada.clear(); }
  _aplicarTocAulas();
}

const _ICON_AULAS_FECHAR = '<svg ' + _SVG_ATTRS_AULAS() + '><path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/></svg>';
const _ICON_AULAS_ABRIR  = '<svg ' + _SVG_ATTRS_AULAS() + '><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>';
function _SVG_ATTRS_AULAS() {
  return 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
}

function _montarControlesAulas(ativo) {
  const head = document.querySelector('#rm-toc .rm-toc__head');
  if (!head) return;
  head.querySelector('.rm-toc__action--aulas')?.remove();
  head.classList.toggle('rm-toc__head--aulas', ativo);
  if (!ativo) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rm-toc__action rm-toc__action--aulas';
  btn.innerHTML =
    `<span class="rm-toc__action-icon rm-toc__action-icon--collapse">${_ICON_AULAS_FECHAR}</span>` +
    `<span class="rm-toc__action-icon rm-toc__action-icon--expand">${_ICON_AULAS_ABRIR}</span>` +
    '<span class="rm-toc__action-tip" role="tooltip"></span>';
  btn.addEventListener('click', _alternarTodasAulas);
  head.insertBefore(btn, head.querySelector('#rm-toc-collapse-all'));
  document.querySelectorAll('.rm-toc__aula-toggle').forEach(t =>
    t.addEventListener('click', () => _alternarAula(t.dataset.aula)));
}

function _abrirTocSheet() {
  document.getElementById('rm-toc-sheet')?.classList.add('rm-toc-sheet--open');
  document.getElementById('rm-toc-trigger')?.setAttribute('aria-expanded', 'true');
}
function _fecharTocSheet() {
  document.getElementById('rm-toc-sheet')?.classList.remove('rm-toc-sheet--open');
  document.getElementById('rm-toc-trigger')?.setAttribute('aria-expanded', 'false');
}

/* ══════════════════════════════════════════════
   BOTÃO "RECOLHER / EXPANDIR TODOS OS MÓDULOS"
   Um único botão alterna todos os módulos de uma vez:
   - se TODOS estão abertos → recolhe todos
   - caso contrário         → expande todos
   O ícone e o tooltip sempre mostram a PRÓXIMA ação, e o
   botão acompanha qualquer mudança feita por fora (clique
   num módulo, busca, navegação pelo índice) via
   MutationObserver.
══════════════════════════════════════════════ */
const _TOC_TOGGLE_IDS = ['rm-toc-collapse-all', 'rm-toc-collapse-all-mobile'];
let _accordionKeyAtual = null;   // chave de localStorage da aula aberta
let _tocToggleObs      = null;

const _SVG_ATTRS = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const _ICON_COLLAPSE = `<svg ${_SVG_ATTRS}><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
const _ICON_EXPAND   = `<svg ${_SVG_ATTRS}><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;

function _montarBotaoToggle(btn) {
  if (btn.dataset.ready) return;
  btn.dataset.ready = '1';
  btn.innerHTML =
    `<span class="rm-toc__action-icon rm-toc__action-icon--collapse">${_ICON_COLLAPSE}</span>` +
    `<span class="rm-toc__action-icon rm-toc__action-icon--expand">${_ICON_EXPAND}</span>` +
    `<span class="rm-toc__action-tip" role="tooltip"></span>`;
}

function _atualizarBotaoToggle() {
  const secs       = Array.from(document.querySelectorAll('.rm-collapse'));
  const tudoAberto = secs.length > 0 && secs.every(sec => sec.classList.contains('rm-collapse--open'));
  const texto      = tudoAberto ? 'Recolher todos os módulos' : 'Expandir todos os módulos';

  _TOC_TOGGLE_IDS.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    _montarBotaoToggle(btn);
    btn.disabled = secs.length === 0;
    btn.dataset.state = tudoAberto ? 'open' : 'closed';
    btn.setAttribute('aria-label', texto);
    btn.removeAttribute('title');            // o tooltip próprio substitui o nativo
    const tip = btn.querySelector('.rm-toc__action-tip');
    if (tip) tip.textContent = texto;
  });
}

function _toggleAllSections() {
  const sections = Array.from(document.querySelectorAll('.rm-collapse'));
  if (!sections.length) return;

  const abrir = !sections.every(sec => sec.classList.contains('rm-collapse--open'));
  playSound('select', 'resumos');

  sections.forEach(sec => {
    sec.classList.toggle('rm-collapse--open', abrir);
    sec.querySelector('.rm-collapse__trigger')?.setAttribute('aria-expanded', String(abrir));
  });

  if (_accordionKeyAtual) _salvarEstadoAccordion(_accordionKeyAtual);
  _atualizarBotaoToggle();
}

function _observarAcordeons() {
  if (_tocToggleObs) return;
  let raf = 0;
  _tocToggleObs = new MutationObserver(muts => {
    if (!muts.some(m => m.target.classList?.contains('rm-collapse'))) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(_atualizarBotaoToggle);
  });
  _tocToggleObs.observe(document.body, {
    subtree: true, attributes: true, attributeFilter: ['class'],
  });
}

export function bindTocChrome() {
  document.getElementById('rm-toc-trigger')?.addEventListener('click', () => {
    playSound('click', 'resumos');
    _abrirTocSheet();
  });
  document.getElementById('rm-toc-sheet-backdrop')?.addEventListener('click', _fecharTocSheet);
  document.getElementById('rm-toc-top')?.addEventListener('click', () => {
    playSound('click', 'resumos');
    document.getElementById('read-modal-panel')?.classList.remove('reader__bar--compact');
    smoothScrollTo(document.getElementById('rm-body-wrapper'), 0);
  });
  _TOC_TOGGLE_IDS.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    _montarBotaoToggle(btn);
    btn.addEventListener('click', _toggleAllSections);
  });
  _atualizarBotaoToggle();
  _observarAcordeons();
}

/* ══════════════════════════════════════════════
   SISTEMA DE LEITURA — arquitetura de autoridade
   Duas fontes tentavam decidir a seção ativa ao
   mesmo tempo: o scroll-spy (posição real do
   scroll) e o clique no índice (que só empurrava o
   scroll e torcia para o spy "concordar" no fim).
   Como o spy reage à posição a cada frame, uma
   viagem longa (ex.: índice 3 → índice 24) o fazia
   ativar cada seção pela qual o scroll passava no
   caminho — o clique nunca tinha a palavra final.

   Esta versão dá ao clique autoridade EXPLÍCITA e
   temporária: `programmatic` fica true do momento do
   clique até a animação terminar (por conclusão OU
   por interrupção manual — nunca por um temporizador
   fixo, ver smoothScrollTo). Enquanto isso, update()
   simplesmente não recalcula a seção ativa a partir
   da posição — a seleção já foi fixada no clique. Ao
   terminar, o controle volta ao scroll-spy, que
   resincroniza com a posição real (o que também
   corrige a seleção se o usuário interrompeu no meio
   do caminho).
══════════════════════════════════════════════ */
function _initReadingScrollSystem(scrollEl) {
  if (!scrollEl) return null;
  const bar   = document.getElementById('read-modal-panel');
  const fill  = document.getElementById('reader-progress-fill');
  const label = document.getElementById('rm-active-section-label');

  const getSections = () => Array.from(document.querySelectorAll('.rm-collapse'));

  let lastTop   = scrollEl.scrollTop;
  let ticking   = false;

  // v18 — anti-tremor do header: encolher/expandir o header muda a altura
  // da área de rolagem, o que faz o navegador reajustar o scrollTop e
  // inverter a "direção" detectada → o header alternava sem parar.
  // Correções: (1) desliga o scroll anchoring desta área; (2) só troca de
  // estado após rolar uma distância mínima na mesma direção (histerese);
  // (3) trava novas trocas até a transição de altura terminar.
  scrollEl.style.overflowAnchor = 'none';
  let barLockUntil = 0;
  let barAcc       = 0;   // deslocamento acumulado na direção atual (px)
  const BAR_DOWN_PX = 28, BAR_UP_PX = 48, BAR_LOCK_MS = 450;
  let activeIdx = -1;

  // Autoridade da seleção: true = um clique no índice está no controle
  // (scroll-spy suspenso); false = o scroll manual decide normalmente.
  let programmatic = false;
  // Função para interromper a animação em curso, se houver — usada
  // quando uma nova navegação substitui uma anterior ainda ativa.
  let stopCurrentScroll = null;

  function setActive(idx) {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const sections = getSections();
    const current = sections[idx];

    document.querySelectorAll('.rm-toc__item').forEach(li => {
      li.classList.toggle('rm-toc__item--active', Number(li.dataset.sec) === idx);
    });
    sections.forEach(sec => sec.classList.toggle('rm-collapse--current', sec === current));
    _sincronizarTocAulas(idx);

    const titulo = current?.querySelector('.rm-collapse__trigger .rm-toc__title, .rm-collapse__trigger span, .rm-collapse__divisor-label')?.textContent;
    if (label) {
      label.style.opacity = '0';
      setTimeout(() => {
        label.textContent = titulo ?? '';
        requestAnimationFrame(() => { label.style.opacity = '1'; });
      }, 90);
    }

    document.querySelector(`.rm-toc__item[data-sec="${idx}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }

  // Escolhe a seção com maior ÁREA VISÍVEL dentro do viewport do
  // container de leitura (interseção do retângulo da seção com o
  // retângulo do scroll), não a "primeira que cruzou uma linha" —
  // é o que faz uma seção que domina a tela vencer uma que só
  // aparece numa fatia no topo/fim do viewport.
  function recomputeActiveFromPosition() {
    const sections = getSections();
    if (!sections.length) return;

    const viewTop    = scrollEl.getBoundingClientRect().top;
    const viewBottom = scrollEl.getBoundingClientRect().bottom;

    const visibilities = sections.map(sec => {
      const r = sec.getBoundingClientRect();
      const visibleTop    = Math.max(r.top, viewTop);
      const visibleBottom = Math.min(r.bottom, viewBottom);
      return Math.max(0, visibleBottom - visibleTop);
    });

    let bestIdx = 0;
    let bestVisible = -1;
    visibilities.forEach((v, i) => {
      if (v > bestVisible) { bestVisible = v; bestIdx = i; }
    });

    // Histerese: só troca de seção ativa quando a candidata tem
    // presença visual claramente maior (>=15%) que a seção ativa
    // atual — evita a sidebar "piscando" entre duas seções durante
    // a transição de rolagem, quando as áreas visíveis ficam
    // próximas uma da outra.
    if (activeIdx !== -1 && bestIdx !== activeIdx) {
      const currentVisible = visibilities[activeIdx] ?? 0;
      if (bestVisible < currentVisible * 1.15) return;
    }

    setActive(bestIdx);
  }

  function update() {
    ticking = false;
    const top   = scrollEl.scrollTop;
    const delta = top - lastTop;
    lastTop = top;
    // acumula só movimento na mesma direção; inverteu → recomeça
    barAcc = (delta !== 0 && Math.sign(delta) !== Math.sign(barAcc)) ? delta : barAcc + delta;

    if (fill) {
      const total = scrollEl.scrollHeight - scrollEl.clientHeight;
      fill.style.width = (total > 0 ? Math.min(100, (top / total) * 100) : 0) + '%';
    }

    // O header cheio/compacto continua reagindo à posição do scroll
    // mesmo durante navegação programática — isso é intencional e
    // preserva o comportamento já corrigido do header inteligente.
    if (bar && performance.now() >= barLockUntil) {
      const compacto = bar.classList.contains('reader__bar--compact');
      let mudou = false;
      if (top < 32) {
        if (compacto) { bar.classList.remove('reader__bar--compact'); mudou = true; }
      } else if (!compacto && top > 140 && barAcc >= BAR_DOWN_PX) {
        bar.classList.add('reader__bar--compact'); mudou = true;
      } else if (compacto && barAcc <= -BAR_UP_PX) {
        bar.classList.remove('reader__bar--compact'); mudou = true;
      }
      if (mudou) { barLockUntil = performance.now() + BAR_LOCK_MS; barAcc = 0; }
    }

    // Só a SELEÇÃO (qual item do índice está ativo) fica suspensa
    // durante a navegação programática — o resto do sistema de scroll
    // roda normalmente.
    if (programmatic) return;

    recomputeActiveFromPosition();
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  scrollEl.addEventListener('scroll', onScroll, { passive: true });
  update();

  // API pública: navegar para uma seção por clique no índice. O
  // clique manda IMEDIATAMENTE (a seleção muda antes mesmo do scroll
  // começar) e continua mandando até a animação terminar de verdade
  // ou ser interrompida por um input manual do usuário.
  function navigateTo(idx, { scrollTarget } = {}) {
    const sections = getSections();
    const target = sections[idx];
    if (!target) return;

    // Uma navegação nova sempre vence uma anterior ainda em curso.
    // Encerra a anterior silenciosamente (sem disparar seu onCancel,
    // que devolveria o controle por um instante síncrono antes de
    // tomarmos ele de volta de novo na linha seguinte) — evita os
    // dois sistemas disputando o scrollTop ao mesmo tempo.
    stopCurrentScroll?.(true);

    programmatic = true;
    setActive(idx);

    document.getElementById('read-modal-panel')?.classList.remove('reader__bar--compact');
    _fecharTocSheet();

    const body = target.querySelector('.rm-collapse__body');
    const wasClosed = !target.classList.contains('rm-collapse--open');

    if (wasClosed) {
      // Abre sem transição e força um reflow síncrono antes de medir
      // a posição — evita que a animação do accordion (max-height)
      // ainda em curso desloque o alvo do scroll no meio do caminho.
      body?.classList.add('rm-collapse__body--instant');
      target.classList.add('rm-collapse--open');
      target.querySelector('.rm-collapse__trigger')?.setAttribute('aria-expanded', 'true');
      void target.offsetHeight;
    }

    // Por padrão, rola até o topo da própria seção. Quando um elemento
    // específico dela é passado (ex.: o primeiro trecho destacado por
    // uma busca, ver abrirResultadoBusca), centraliza nesse elemento
    // em vez do topo — o usuário cai exatamente onde o termo está.
    const elAlvo    = scrollTarget && target.contains(scrollTarget) ? scrollTarget : null;
    const rectAlvo  = (elAlvo ?? target).getBoundingClientRect();
    const rectScroll = scrollEl.getBoundingClientRect();
    const targetTop = elAlvo
      ? rectAlvo.top - rectScroll.top + scrollEl.scrollTop - (scrollEl.clientHeight / 2) + (rectAlvo.height / 2)
      : rectAlvo.top - rectScroll.top + scrollEl.scrollTop - 16;

    const releaseControl = () => {
      programmatic = false;
      stopCurrentScroll = null;
      // Resincroniza com a posição real: é um no-op se chegamos ao
      // alvo, e corrige a seleção se o usuário interrompeu o scroll
      // no meio do caminho (a posição real passa a mandar de novo).
      recomputeActiveFromPosition();
    };

    stopCurrentScroll = smoothScrollTo(scrollEl, Math.max(0, targetTop), {
      onComplete: releaseControl,
      onCancel:   releaseControl,
    });

    if (wasClosed) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => body?.classList.remove('rm-collapse__body--instant'));
      });
    }
  }

  return {
    navigateTo,
    cleanup() {
      scrollEl.removeEventListener('scroll', onScroll);
      stopCurrentScroll?.(true);
      if (fill) fill.style.width = '0%';
      bar?.classList.remove('reader__bar--compact');
      activeIdx = -1;
      programmatic = false;
    },
  };
}

/* ══════════════════════════════════════════════
   ACCORDION — persistência do estado das seções
══════════════════════════════════════════════ */
function _storageKeyAccordion(aulaId) {
  const disc = State.disciplina?.id ?? 'unknown';
  const sem  = State.semestre    ?? 'unknown';
  const safe = String(aulaId).replace(/[^a-zA-Z0-9_\-\.]/g, '_');
  return `nexus_accordion__${sem}__${disc}__${safe}`;
}

function _lerEstadoAccordion(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function _salvarEstadoAccordion(key) {
  try {
    const estado = {};
    document.querySelectorAll('.rm-collapse').forEach(sec => {
      const idx = sec.dataset.sec;
      if (idx !== undefined) {
        estado[idx] = sec.classList.contains('rm-collapse--open');
      }
    });
    localStorage.setItem(key, JSON.stringify(estado));
  } catch (_) {}
}

function _restaurarEstadoAccordion(key) {
  const estado = _lerEstadoAccordion(key);
  if (!estado) return;
  document.querySelectorAll('.rm-collapse').forEach(sec => {
    const idx = sec.dataset.sec;
    if (idx !== undefined && estado[idx] !== undefined) {
      sec.classList.toggle('rm-collapse--open', estado[idx]);
      const trigger = sec.querySelector('.rm-collapse__trigger');
      if (trigger) trigger.setAttribute('aria-expanded', String(estado[idx]));
    }
  });
}

function _bindReaderAccordion(storageKey) {
  _accordionKeyAtual = storageKey;
  _restaurarEstadoAccordion(storageKey);

  document.querySelectorAll('.rm-collapse__trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.closest('.rm-collapse');
      if (!section) return;
      const isOpen = section.classList.contains('rm-collapse--open');
      section.classList.toggle('rm-collapse--open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      playSound('select', 'resumos');
      _salvarEstadoAccordion(storageKey);
    });
  });
}

/* ══════════════════════════════════════════════
   CORPO DO READER — hero + seções + blocos
══════════════════════════════════════════════ */
function _buildReaderBody(aula, idx) {
  const secoes  = aula.secoes ?? [];
  const aulaStr = aula.aula ?? '';
  const m       = aulaStr.match(/^(Aula\s*[\d\/]+)\s*[—–-]\s*(.+)$/i);
  const aulaNum = m ? m[1] : aulaStr;
  const aulaTit = m ? m[2] : '';
  // Fallback: quando o título não traz "Aula N —" (regex não casa),
  // usa a posição real da aula na lista (idx) em vez de deixar o
  // número grande simplesmente sumir. Number.isInteger(idx) cobre o
  // caso de _buildReaderBody ser chamado sem idx (compatibilidade).
  const aulaNumero = aulaNum.replace(/\D/g, '') || (Number.isInteger(idx) ? String(idx + 1 + (State.aulaOffset || 0)) : '');

  // Título do resumo — conteúdo principal desta tela.
  const tituloResumo = aulaTit || aulaStr;
  // Disciplina — o contexto. Vem direto do estado real da aplicação
  // (State.disciplina), nunca hardcoded: se a disciplina mudar, o
  // eyebrow muda junto.
  const discNome = State.disciplina?.nome ?? '';
  // "Aula N" deixou de ser o eyebrow (isso duplicava o título quando
  // o dado não tinha o prefixo "Aula N — "). Quando é informação real
  // e distinta do título, vira um chip de metadado junto de "seções"
  // e "professor" — não mais um segundo título competindo com o
  // principal.
  const aulaNumLabel = (aulaNum && aulaNum !== tituloResumo) ? aulaNum : null;

  let html = `
    <div class="reader__hero">
      ${aulaNumero ? `<div class="reader__hero-number">${esc(aulaNumero)}</div>` : ''}
      ${discNome ? `<div class="reader__hero-eyebrow">${esc(discNome)}</div>` : ''}
      <h1 class="reader__hero-title">${esc(tituloResumo)}</h1>
      <div class="hero-divider"></div>
      <div class="reader__hero-meta">
        ${aulaNumLabel ? `<span class="reader__hero-chip reader__hero-chip--num">${esc(aulaNumLabel)}</span>` : ''}
        <span class="reader__hero-chip">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          ${aula._continuo
            ? `${aula._continuo.aulas} aulas · ${aula._continuo.secoes} seç${aula._continuo.secoes !== 1 ? 'ões' : 'ão'}`
            : `${secoes.length} seç${secoes.length !== 1 ? 'ões' : 'ão'}`}
        </span>
        ${aula.professor ? `<span class="reader__hero-chip">👤 ${esc(aula.professor)}</span>` : ''}
      </div>
    </div>`;

  if (aula.ideia_central) {
    html += `<div class="reader__ideia rm-ideia-central">
      <span class="rm-ideia-icon">💡</span>
      <span>${parseInline(aula.ideia_central)}</span>
    </div>`;
  }

  secoes.forEach((sec, i) => {
    // Leitura contínua: cabeçalho de cada aula (ver abrirLeituraContinua).
    // Mantém as classes rm-collapse/--divisor e data-sec para o índice e o
    // scroll-spy tratarem como qualquer divisor.
    if (sec.divisor && sec.continuo) {
      const c = sec.continuo;
      html += `
        <div class="rm-collapse rm-collapse--divisor rm-collapse--aula rm-collapse--open" data-sec="${i}">
          <span class="rm-aula-head__num" aria-hidden="true">${esc(c.numero)}</span>
          <div class="rm-aula-head__eyebrow">Parte ${c.n} de ${c.total} · ${c.secoes} seç${c.secoes !== 1 ? 'ões' : 'ão'}</div>
          <h2 class="rm-aula-head__title">${esc(c.titulo)}</h2>
          ${c.ideia ? `<p class="rm-aula-head__ideia">${parseInline(c.ideia)}</p>` : ''}
        </div>`;
      return;
    }
    // Divisor de junção (ver formatador.js/juntarAulas): marca onde
    // cada metade de um conteúdo unido começa. Ocupa um índice de
    // seção como qualquer outra (mantém o índice do TOC e do
    // scroll-spy alinhado 1:1 com a lista real), mas é exibido só
    // como um título com régua, sem número, seta nem abrir/fechar —
    // reaproveita a tipografia de rótulo já usada em
    // .rm-topico__titulo/.rm-exemplo__titulo, não cria estilo novo.
    if (sec.divisor) {
      html += `
        <div class="rm-collapse rm-collapse--divisor" data-sec="${i}">
          <hr />
          <div class="rm-topico__titulo rm-collapse__divisor-label">${esc(sec.titulo)}</div>
        </div>`;
      return;
    }
    html += `
      <div class="rm-collapse${aula._continuo ? ' rm-collapse--open' : ''}" data-sec="${i}">
        <button class="rm-collapse__trigger" aria-expanded="${aula._continuo ? 'true' : 'false'}">
          <span class="rm-collapse__icon">${String(i + 1).padStart(2,'0')}</span>
          <span style="flex:1;text-align:left;font-size:0.9rem;font-weight:600;color:inherit;line-height:1.35">${esc(sec.titulo)}</span>
          <svg class="rm-collapse__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div class="rm-collapse__body">
          <div class="rm-collapse__body-inner">
            <div class="rm-collapse__body-content">
              ${(sec.blocos ?? []).map(b => _renderBloco(b)).join('')}
            </div>
          </div>
        </div>
      </div>`;
  });

  return html;
}

function _imgBase() {
  return imgBase(State.disciplina?.arquivo, State.semestre);
}

function _renderBloco(b) {
  switch (b.tipo) {
    case 'topico': {
      const base = _imgBase();
      let html = `<div class="rm-topico">`;
      html += `<div class="rm-topico__titulo">${parseInline(b.titulo ?? '')}</div>`;
      if (b.texto)  html += `<p class="rm-topico__texto">${parseInline(b.texto)}</p>`;
      if (b.imagem) html += `
        <figure class="rm-topico__fig">
          <img class="rm-topico__img" src="${esc(base + encodePath(b.imagem.src))}" alt="${esc(b.imagem.alt)}" loading="lazy" />
          <figcaption class="rm-topico__fig-caption">${esc(b.imagem.alt)}</figcaption>
        </figure>`;
      if (b.lista)  html += `<ul class="rm-lista">${b.lista.map(i => `<li><span>${parseInline(i)}</span></li>`).join('')}</ul>`;
      if (b.codigo) html += `<pre class="rm-codigo"><code>${esc(b.codigo)}</code></pre>`;
      html += `</div>`;
      return html;
    }
    case 'imagem': {
      const base = b.pasta ? imgBasePasta(b.pasta, State.semestre) : _imgBase();
      const num  = b.num ? `<span class="rm-fig__num">Figura ${b.num}</span>` : '';
      return `
        <figure class="rm-fig">
          ${num}
          <img class="rm-fig__img" src="${esc(base + encodePath(b.src))}" alt="${esc(b.alt ?? '')}" loading="lazy" />
          <figcaption class="rm-fig__caption"><span class="rm-fig__caption-text">${esc(b.alt ?? '')}</span></figcaption>
        </figure>`;
    }
    case 'lista': {
      let html = '';
      if (b.titulo) html += `<p class="rm-lista-titulo">${parseInline(b.titulo)}</p>`;
      html += `<ul class="rm-lista">${(b.itens ?? []).map(i => `<li><span>${parseInline(i)}</span></li>`).join('')}</ul>`;
      return html;
    }
    case 'texto':
      return `<p class="rm-topico__texto" style="margin-bottom:0.85rem">${parseInline(b.texto ?? '')}</p>`;
    case 'subtitulo':
      return `<div class="rm-subtitulo">${parseInline(b.texto ?? '')}</div>`;
    case 'exemplo':
      return `<div class="rm-exemplo">
        <p class="rm-exemplo__texto">${parseInline(b.texto ?? '')}</p>
        ${b.detalhe ? `<span class="rm-exemplo__detalhe">${parseInline(b.detalhe)}</span>` : ''}
        <div class="rm-exemplo__titulo">${esc(b.titulo ?? '')}</div>
      </div>`;
    case 'tabela': {
      const cols = b.colunas ?? [];
      const rows = b.linhas  ?? [];
      return `
        ${b.titulo ? `<div class="rm-topico__titulo">${parseInline(b.titulo)}</div>` : ''}
        <div class="rm-tabela-wrap">
          <table class="rm-tabela">
            <thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${parseInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>`;
    }
    case 'codigo':
      return `<pre class="rm-codigo"><code>${esc(b.codigo ?? '')}</code></pre>`;
    case 'destaque':
      return `<div class="rm-destaque">${parseInline(b.texto ?? '')}</div>`;
    case 'citacao':
      return `<div class="rm-citacao"><span class="rm-citacao__texto">${parseInline(b.texto ?? '')}</span>${b.autor ? `<span class="rm-citacao__autor">${parseInline(b.autor)}</span>` : ''}</div>`;
    default:
      return '';
  }
}

/* ══════════════════════════════════════════════
   MODAL — abrir/fechar o modo de leitura
══════════════════════════════════════════════ */
export function abrirModalResumao(res, idx) {
  registrarLeitura('resumao', idx, res);
  playSound('click', 'resumos');
  playSound('openModal', 'resumos');

  // Modo de leitura aberto: o botão de 3 barras (abre a sidebar
  // principal) não deve competir com o botão de voltar do reader.
  // A regra que esconde ".sidebar-toggle" quando esta classe está
  // presente vive em css/sidebar.css — aqui só avisamos o estado.
  document.body.classList.add('reader-open');

  const discLabel = document.getElementById('rm-disc-label');
  if (discLabel) discLabel.textContent = State.disciplina?.nome ?? '';

  const aulaLabel = document.getElementById('rm-aula-label');
  if (aulaLabel) aulaLabel.textContent = res.aula ?? '';

  const badge = document.getElementById('rm-tipo-badge');
  if (badge) {
    badge.textContent = 'Resumão';
    badge.className   = 'reader__bar-badge badge--resumao';
  }

  const body = document.getElementById('rm-body');
  if (body) body.innerHTML = _buildReaderBody(res, idx);

  const _accordionKey = _storageKeyAccordion((res.aula ?? String(Date.now())) + '__resumao');
  _bindReaderAccordion(_accordionKey);
  buildTOC(res.secoes ?? []);

  document.getElementById('read-modal').classList.add('read-modal--open');
  document.body.style.overflow = 'hidden';
  document.getElementById('read-modal-panel')?.focus();

  _readerScroll?.cleanup();
  const scrollEl = document.getElementById('rm-body-wrapper');
  _readerScroll = _initReadingScrollSystem(scrollEl);
}

export function abrirModalProfessor(prof, idx) {
  registrarLeitura('professor', idx, prof);
  playSound('click', 'resumos');
  playSound('openModal', 'resumos');

  // Mesma lógica de abrirModal/abrirModalResumao (ver comentário lá).
  document.body.classList.add('reader-open');

  const discLabel = document.getElementById('rm-disc-label');
  if (discLabel) discLabel.textContent = State.disciplina?.nome ?? '';

  const aulaLabel = document.getElementById('rm-aula-label');
  if (aulaLabel) aulaLabel.textContent = prof.aula ?? '';

  const badge = document.getElementById('rm-tipo-badge');
  if (badge) {
    badge.textContent = 'Nota do Professor';
    badge.className   = 'reader__bar-badge badge--professor';
  }

  const body = document.getElementById('rm-body');
  if (body) body.innerHTML = _buildReaderBody(prof, idx);

  const _accordionKey = _storageKeyAccordion((prof.aula ?? String(Date.now())) + '__professor');
  _bindReaderAccordion(_accordionKey);
  buildTOC(prof.secoes ?? []);

  document.getElementById('read-modal').classList.add('read-modal--open');
  document.body.style.overflow = 'hidden';
  document.getElementById('read-modal-panel')?.focus();

  _readerScroll?.cleanup();
  const scrollEl = document.getElementById('rm-body-wrapper');
  _readerScroll = _initReadingScrollSystem(scrollEl);
}

export function bindModal() {
  document.getElementById('read-modal-close')?.addEventListener('click', () => {
    playSound('closeModal', 'resumos');
    fecharModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('rm-toc-sheet')?.classList.contains('rm-toc-sheet--open')) {
        _fecharTocSheet();
        return;
      }
      if (document.getElementById('read-modal')?.classList.contains('read-modal--open')) {
        playSound('closeModal', 'resumos');
      }
      fecharModal();
    }
  });
}

export function fecharModal() {
  document.getElementById('read-modal')?.classList.remove('read-modal--open');
  document.body.style.overflow = '';
  // Devolve o botão de 3 barras da sidebar principal ao estado normal.
  document.body.classList.remove('reader-open');
  _fecharTocSheet();
  document.getElementById('read-modal-panel')?.classList.remove('reader__bar--compact');
  if (_readerScroll) {
    _readerScroll.cleanup();
    _readerScroll = null;
  }
}

export function buildModalBody(aula, idx) { return _buildReaderBody(aula, idx); }
export function ativarSecao() {}

export function abrirModal(aula, idx) {
  registrarLeitura(State.modo === 'sintese' ? 'sintese' : 'completo', idx, aula);
  playSound('click', 'resumos');
  playSound('openModal', 'resumos');

  // Modo de leitura aberto: mesma lógica de abrirModalResumao acima
  // (ver comentário lá) — mantém as duas entradas do reader consistentes.
  document.body.classList.add('reader-open');

  const discLabel = document.getElementById('rm-disc-label');
  if (discLabel) discLabel.textContent = State.disciplina?.nome ?? '';

  const aulaLabel = document.getElementById('rm-aula-label');
  if (aulaLabel) aulaLabel.textContent = aula.aula ?? '';

  const badge = document.getElementById('rm-tipo-badge');
  if (badge) {
    const isSintese = State.modo === 'sintese';
    badge.textContent = isSintese ? 'Síntese' : 'Resumo';
    badge.className   = 'reader__bar-badge badge--conceito';
  }

  const body = document.getElementById('rm-body');
  if (body) body.innerHTML = _buildReaderBody(aula, idx);

  const _accordionKey = _storageKeyAccordion(aula.aula ?? aula.id ?? String(Date.now()));
  _bindReaderAccordion(_accordionKey);
  buildTOC(aula.secoes ?? []);

  document.getElementById('read-modal').classList.add('read-modal--open');
  document.body.style.overflow = 'hidden';
  document.getElementById('read-modal-panel')?.focus();

  _readerScroll?.cleanup();
  const scrollEl = document.getElementById('rm-body-wrapper');
  _readerScroll = _initReadingScrollSystem(scrollEl);
}

/* ══════════════════════════════════════════════
   BUSCA → LEITOR: isolamento de seção + highlight
   Usados só por abrirResultadoBusca abaixo. Não
   participam do algoritmo de busca (isso mora em
   resumo-busca.js) — aqui só reagimos ao resultado
   já calculado: abrir/fechar seções e marcar o texto
   já renderizado no DOM.
══════════════════════════════════════════════ */
const _RE_ALNUM_BUSCA = /[\p{L}\p{N}]/u;

function _normalizarBusca(str) {
  let out = '';
  const s = String(str ?? '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch.charCodeAt(0) < 128) { out += ch.toLowerCase(); continue; }
    const b = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    out += b.length === 1 ? b : ch;
  }
  return out;
}

// Normaliza a lista de termos buscados (mesma função usada para
// comparar o texto) e remove duplicados/vazios — usada tanto para
// decidir quais seções abrir (_secoesQueContemTermos) quanto para
// destacar o texto (_destacarTermosBusca).
function _normalizarTermosBusca(termos) {
  return [...new Set((termos ?? []).map(_normalizarBusca).filter(Boolean))];
}

function _secaoContemTermos(texto, termosValidos) {
  const normalizado = _normalizarBusca(texto);
  return termosValidos.every(t => {
    let pos = normalizado.indexOf(t);
    while (pos !== -1) {
      if (pos === 0 || !_RE_ALNUM_BUSCA.test(normalizado[pos - 1])) return true;
      pos = normalizado.indexOf(t, pos + 1);
    }
    return false;
  });
}

// Varre todas as seções (.rm-collapse) já renderizadas nesta aula e
// devolve os índices das que contêm TODOS os termos buscados — mesma
// regra de casamento da busca (início de palavra, sem diferenciar
// maiúsculas/acentos), aplicada ao texto inteiro do tópico (título +
// corpo), não só ao trecho onde a busca encontrou o resultado.
function _secoesQueContemTermos(termosValidos) {
  const idxs = [];
  document.querySelectorAll('.rm-collapse').forEach(sec => {
    if (_secaoContemTermos(sec.textContent || '', termosValidos)) {
      idxs.push(Number(sec.dataset.sec));
    }
  });
  return idxs;
}

// Abre TODAS as seções em `secoesAbrir` (os tópicos que contêm o termo
// buscado) e fecha as demais, sem transição (mesmo truque de reflow
// síncrono que navigateTo usa, pra não deixar a animação do accordion
// desalinhar o scroll calculado depois). A seção `secIdxClicado` — o
// resultado exato em que o usuário clicou — recebe a classe
// .topic-target-highlight (borda inteira, ver resumo-reader.css) pra
// se diferenciar das outras que abriram só por também conterem o
// termo. Não mexe no localStorage: é só o estado desta abertura vinda
// da busca — da próxima vez que a aula for aberta normalmente, o
// accordion volta a obedecer o estado salvo de sempre.
function _isolarSecoesBusca(secoesAbrir, secIdxClicado) {
  const sections = document.querySelectorAll('.rm-collapse');
  if (!sections.length) return;
  const abrirSet = new Set(secoesAbrir);

  sections.forEach(sec => {
    const idx = Number(sec.dataset.sec);
    const deveAbrir = abrirSet.has(idx);
    if (sec.classList.contains('rm-collapse--open') !== deveAbrir) {
      sec.querySelector('.rm-collapse__body')?.classList.add('rm-collapse__body--instant');
      sec.classList.toggle('rm-collapse--open', deveAbrir);
      sec.querySelector('.rm-collapse__trigger')?.setAttribute('aria-expanded', String(deveAbrir));
    }
    sec.classList.toggle('topic-target-highlight', idx === secIdxClicado);
  });

  void document.getElementById('rm-body')?.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.rm-collapse__body--instant')
        .forEach(b => b.classList.remove('rm-collapse__body--instant'));
    });
  });
}

function _limparDestaquesAnteriores(root) {
  root.querySelectorAll('.highlight-search').forEach(span => {
    span.replaceWith(document.createTextNode(span.textContent));
  });
  root.normalize();
}

// Reaproveita a MESMA regra de casamento da busca (início de palavra,
// sem diferenciar maiúsculas/acentos — ver _ocorrencias em
// resumo-busca.js) pra o destaque bater exatamente com o que a busca
// achou. `termos` já chega normalizado de lá; normalizamos de novo
// aqui só por segurança (função idempotente).
function _destacarTermosBusca(termos) {
  const root = document.getElementById('rm-body');
  if (!root) return;
  _limparDestaquesAnteriores(root);

  const termosValidos = _normalizarTermosBusca(termos);
  if (!termosValidos.length) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const tag = node.parentElement?.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE') return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nos = [];
  let no;
  while ((no = walker.nextNode())) nos.push(no);

  nos.forEach(n => {
    const texto = n.nodeValue;
    const normalizado = _normalizarBusca(texto);
    const ocorrencias = [];

    termosValidos.forEach(t => {
      let pos = normalizado.indexOf(t);
      while (pos !== -1) {
        if (pos === 0 || !_RE_ALNUM_BUSCA.test(normalizado[pos - 1])) {
          ocorrencias.push({ ini: pos, fim: pos + t.length });
        }
        pos = normalizado.indexOf(t, pos + 1);
      }
    });
    if (!ocorrencias.length) return;

    ocorrencias.sort((a, b) => a.ini - b.ini || b.fim - a.fim);
    const mescladas = [];
    ocorrencias.forEach(o => {
      const ult = mescladas[mescladas.length - 1];
      if (ult && o.ini < ult.fim) ult.fim = Math.max(ult.fim, o.fim);
      else mescladas.push({ ...o });
    });

    const frag = document.createDocumentFragment();
    let cursor = 0;
    mescladas.forEach(o => {
      if (o.ini > cursor) frag.appendChild(document.createTextNode(texto.slice(cursor, o.ini)));
      const span = document.createElement('span');
      span.className = 'highlight-search';
      span.textContent = texto.slice(o.ini, o.fim);
      frag.appendChild(span);
      cursor = o.fim;
    });
    if (cursor < texto.length) frag.appendChild(document.createTextNode(texto.slice(cursor)));

    n.parentNode.replaceChild(frag, n);
  });
}

/* ══════════════════════════════════════════════
   ABRIR A PARTIR DE UM RESULTADO DE BUSCA
   Reaproveita os três abrir*() existentes (nenhuma lógica de
   leitura nova) e acrescenta só o que a busca precisa:
   - o selo do tipo (abrirModal decide "Síntese" olhando
     State.modo, que aqui pode ser outro — a busca cobre os 4
     tipos independentemente do modo da sidebar);
   - rolar até o tópico onde o termo foi achado (secIdx >= 0),
     via a mesma navigateTo() usada pelo índice de seções.
══════════════════════════════════════════════ */
export function abrirResultadoBusca({ tipo, conteudo, idx, secIdx = -1, termos = [] }) {
  if (tipo === 'resumao')        abrirModalResumao(conteudo, idx);
  else if (tipo === 'professor') abrirModalProfessor(conteudo, idx);
  else                           abrirModal(conteudo, idx);

  if (tipo === 'completo' || tipo === 'sintese') {
    const badge = document.getElementById('rm-tipo-badge');
    if (badge) badge.textContent = tipo === 'sintese' ? 'Síntese' : 'Resumo';
  }

  const termosValidos = _normalizarTermosBusca(termos);

  // Isolamento: abre TODOS os tópicos desta aula que contêm o termo
  // buscado (não só o resultado clicado) e fecha os demais. O tópico
  // exato clicado ganha .topic-target-highlight pra se diferenciar
  // visualmente dos outros que abriram só por também conterem o
  // termo (ver _isolarSecoesBusca / _secoesQueContemTermos).
  if (secIdx >= 0) {
    const secoesComTermo = termosValidos.length ? _secoesQueContemTermos(termosValidos) : [];
    if (!secoesComTermo.includes(secIdx)) secoesComTermo.push(secIdx);
    _isolarSecoesBusca(secoesComTermo, secIdx);
  }

  // Highlight: destaca as ocorrências do termo pesquisado no texto já
  // renderizado, em TODOS os tópicos que abriram (ver _destacarTermosBusca).
  _destacarTermosBusca(termos);

  // O destaque "atual" (pulso visual + alvo do scroll) é o primeiro
  // encontrado DENTRO do tópico clicado — não o primeiro do documento,
  // que pode estar num outro tópico que só abriu por também bater com o termo.
  const secaoClicada  = secIdx >= 0 ? document.querySelector(`.rm-collapse[data-sec="${secIdx}"]`) : null;
  const destaqueAlvo  = secaoClicada?.querySelector('.highlight-search')
                      ?? document.querySelector('.highlight-search');
  destaqueAlvo?.classList.add('highlight-search--atual');

  if (secIdx >= 0) {
    // Scroll automático: navega até a seção clicada e, havendo
    // destaque dentro dela, centraliza nele (ver navigateTo).
    _readerScroll?.navigateTo(secIdx, { scrollTarget: destaqueAlvo });
  } else if (destaqueAlvo) {
    destaqueAlvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* ══════════════════════════════════════════════
   COPIAR AULA INTEIRA — extrai só o texto real do
   conteúdo (#rm-body), nunca sidebar/header/índice/
   botões. Pseudo-elementos (::before/::after) nunca
   entram aqui porque não existem no DOM. Ícones
   decorativos com texto real (chip de número da
   seção, emoji da ideia central) são removidos
   explicitamente antes de extrair o texto.
══════════════════════════════════════════════ */
function _cleanInlineText(el) {
  const clone = el.cloneNode(true);
  clone.querySelectorAll('svg, .rm-collapse__icon, .rm-ideia-icon').forEach(n => n.remove());
  return clone.textContent.replace(/\s+/g, ' ').trim();
}

/* `root` é opcional: sem argumento, extrai a aula aberta (#rm-body) —
   comportamento original do "Copiar aula". "Copiar tudo" passa o
   DocumentFragment de um <template> renderizado por _buildReaderBody,
   reaproveitando exatamente o mesmo extrator (mesmo formato de texto). */
function _extractAulaText(root = document.getElementById('rm-body')) {
  if (!root) return '';

  const SELECTOR = [
    '.reader__hero-eyebrow', '.reader__hero-title', '.reader__hero-chip',
    '.rm-ideia-central',
    '.rm-collapse__trigger',
    '.rm-subtitulo',
    '.rm-topico__titulo', '.rm-topico__texto', '.rm-topico__fig-caption',
    '.rm-lista-titulo', '.rm-lista li',
    '.rm-exemplo__titulo', '.rm-exemplo__texto', '.rm-exemplo__detalhe',
    '.rm-destaque',
    '.rm-citacao__texto', '.rm-citacao__autor',
    '.rm-fig__num', '.rm-fig__caption-text',
    '.rm-codigo code',
    '.rm-tabela',
  ].join(', ');

  const linhas = [];
  root.querySelectorAll(SELECTOR).forEach(el => {
    if (el.tagName === 'CODE') {
      const codigo = el.textContent.replace(/\n+$/, '');
      if (codigo.trim()) linhas.push(codigo);
      return;
    }
    if (el.classList.contains('rm-tabela')) {
      const rows = Array.from(el.querySelectorAll('tr'))
        .map(tr => Array.from(tr.children).map(c => _cleanInlineText(c)).join(' | '));
      if (rows.length) linhas.push(rows.join('\n'));
      return;
    }
    if (el.classList.contains('rm-collapse__trigger')) {
      const texto = _cleanInlineText(el);
      if (texto) linhas.push(`## ${texto}`);
      return;
    }
    if (el.classList.contains('reader__hero-title')) {
      const texto = _cleanInlineText(el);
      if (texto) linhas.push(`# ${texto}`);
      return;
    }
    const texto = _cleanInlineText(el);
    if (texto) linhas.push(texto);
  });

  return linhas.join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function _copiarParaClipboard(texto) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (_) { /* segue pro fallback abaixo */ }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (_) {
    return false;
  }
}

/* ══════════════════════════════════════════════
   COPIAR TUDO — todas as aulas do MODO ATUAL
   A fonte de verdade do modo é State.modo (a mesma que
   renderGrid usa para decidir o que mostrar); cada modo tem
   seu próprio array em State, alinhado por índice com
   State.aulas. Um modo nunca lê o array de outro.
   O critério "tem conteúdo" é o mesmo de renderGrid
   (resumo-ui.js), para o texto copiado bater com os cards.
   O filtro de professor da sidebar NÃO é aplicado: "tudo"
   = todas as aulas do modo.
══════════════════════════════════════════════ */
const _MODO_LABEL = {
  completo:  'Resumo',
  sintese:   'Síntese',
  resumao:   'Resumão',
  professor: 'Revisão do professor',
};

function _temConteudoReal(c) {
  return !!(c && (c.ideia_central || (c.secoes ?? []).length > 0));
}

function _conteudosDoModoAtual() {
  const modo  = State.modo in _MODO_LABEL ? State.modo : 'completo';
  const itens = [];
  // Título de fallback: se o item do modo não traz .aula, usa o da
  // aula correspondente (mesmo idx) — só na cópia, sem mutar o State.
  const comTitulo = (c, idx) => c.aula ? c : { ...c, aula: State.aulas[idx]?.aula ?? '' };

  if (modo === 'sintese') {
    State.aulas.forEach((_, idx) => {
      const c = State.simplificado[idx];
      if (_temConteudoReal(c)) itens.push({ conteudo: comTitulo(c, idx), idx });
    });
  } else if (modo === 'resumao' || modo === 'professor') {
    (modo === 'resumao' ? State.resumao : State.professor).forEach((c, idx) => {
      if (_temConteudoReal(c)) itens.push({ conteudo: comTitulo(c, idx), idx });
    });
  } else {
    State.aulas.forEach((c, idx) => itens.push({ conteudo: c, idx }));
  }
  return { modo, itens };
}

function _extractTudoDoModoAtual() {
  const { modo, itens } = _conteudosDoModoAtual();
  const blocos = itens
    .map(({ conteudo, idx }) => {
      // <template>: o conteúdo fica inerte (imagens não são baixadas).
      const tpl = document.createElement('template');
      tpl.innerHTML = _buildReaderBody(conteudo, idx);
      return _extractAulaText(tpl.content);
    })
    .filter(Boolean);

  if (!blocos.length) return { texto: '', total: 0, modo };

  const disc = State.disciplina?.nome;
  const cab  = `${_MODO_LABEL[modo]}${disc ? ` — ${disc}` : ''} · ${blocos.length} aula${blocos.length !== 1 ? 's' : ''}`;
  return { texto: `${cab}\n\n---\n\n${blocos.join('\n\n---\n\n')}`, total: blocos.length, modo };
}

export function bindCopyButton() {
  const btn   = document.getElementById('rm-copy-btn');
  const label = document.getElementById('rm-copy-btn-label');
  if (!btn || !label) return;

  let resetTimer = null;

  btn.addEventListener('click', async () => {
    playSound('click', 'resumos');
    const texto = _extractAulaText();
    if (!texto) return;

    const ok = await _copiarParaClipboard(texto);
    clearTimeout(resetTimer);

    btn.classList.toggle('reader__copy-btn--done', ok);
    label.textContent = ok ? '✓ Aula copiada' : 'Não foi possível copiar';

    resetTimer = setTimeout(() => {
      btn.classList.remove('reader__copy-btn--done');
      label.textContent = 'Copiar aula';
    }, 2200);
  });

  _bindCopyAllButton();
}

/* Botão "Copiar tudo" da HOME (criado por renderHeroStats em
   resumo-ui.js, com [data-copy-all]). Como ele é recriado a cada troca
   de disciplina, o listener fica no container fixo #hero-stats
   (delegação) — mesmo padrão do modo-list/professor-list em resumo.js.
   Fica fora do leitor de propósito: dentro da leitura só existe o
   "Copiar aula". */
function _bindCopyAllButton() {
  const host = document.getElementById('hero-stats');
  if (!host) return;

  const LABEL_PADRAO = 'Copiar tudo';
  let resetTimer = null;

  // Tooltip reflete o modo atual (State.modo muda sem recriar o botão).
  const atualizarTitulo = e => {
    const btn = e.target.closest?.('[data-copy-all]');
    if (!btn) return;
    const { modo, itens } = _conteudosDoModoAtual();
    btn.title = `Copiar todas as aulas de ${_MODO_LABEL[modo]} (${itens.length})`;
  };
  host.addEventListener('mouseover', atualizarTitulo);
  host.addEventListener('focusin', atualizarTitulo);

  host.addEventListener('click', async e => {
    const btn   = e.target.closest('[data-copy-all]');
    const label = btn?.querySelector('.hero-copy-btn__label');
    if (!btn || !label) return;

    playSound('click', 'resumos');
    const { texto, total } = _extractTudoDoModoAtual();
    clearTimeout(resetTimer);

    let ok = false;
    let msg = 'Nada para copiar';
    if (texto) {
      ok  = await _copiarParaClipboard(texto);
      msg = ok ? `✓ ${total} aula${total !== 1 ? 's' : ''} copiada${total !== 1 ? 's' : ''}` : 'Não foi possível copiar';
    }

    btn.classList.toggle('hero-copy-btn--done', ok);
    label.textContent = msg;

    resetTimer = setTimeout(() => {
      btn.classList.remove('hero-copy-btn--done');
      label.textContent = LABEL_PADRAO;
    }, 2200);
  });
}

/* ══════════════════════════════════════════════
   MODO CLARO — alterna a classe ".reader--light" no
   próprio #read-modal (cores em resumo-reader.css).
   Afeta só a área de leitura: nenhum outro elemento
   do site recebe essa classe, então nada fora do
   reader muda. Preferência persistida em
   localStorage (mesmo padrão já usado para o estado
   do accordion, ver _lerEstadoAccordion acima) e
   restaurada assim que o binding roda — não precisa
   esperar o reader abrir pela primeira vez.
══════════════════════════════════════════════ */
const READER_THEME_KEY = 'nexus:resumo:reader-theme';

function _lerTemaClaro() {
  // v34: o leitor sempre começa no tema do site (Configurações); a escolha
  // antiga guardada neste botão é apagada para não "travar" o tema.
  try { localStorage.removeItem(READER_THEME_KEY); } catch (_) {}
  return document.documentElement.dataset.tema === 'light';
}

function _aplicarTemaLeitura(claro) {
  const modal = document.getElementById('read-modal');
  const btn   = document.getElementById('rm-theme-toggle');
  if (!modal) return;
  modal.classList.toggle('reader--light', claro);
  if (btn) {
    btn.setAttribute('aria-pressed', String(claro));
    btn.title = claro ? 'Mudar para modo escuro' : 'Mudar para modo claro';
  }
}

export function bindThemeToggle() {
  _aplicarTemaLeitura(_lerTemaClaro());

  // Mudou o tema em Configurações (ou em qualquer lugar): o leitor acompanha.
  new MutationObserver(() => {
    _aplicarTemaLeitura(document.documentElement.dataset.tema === 'light');
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  const btn = document.getElementById('rm-theme-toggle');
  if (!btn) return;

  // O botão alterna só a visão do leitor (não grava nada); ao trocar o tema
  // nas Configurações, ele volta a seguir a configuração.
  btn.addEventListener('click', () => {
    playSound('click', 'resumos');
    const claro = !document.getElementById('read-modal')?.classList.contains('reader--light');
    _aplicarTemaLeitura(claro);
  });
}

/* ══════════════════════════════════════════════
   LEITURA CONTÍNUA — junta várias aulas numa única tela de rolagem.
   Reaproveita o leitor inteiro (índice agrupado por aula, scroll-spy,
   barra de progresso, copiar): monta UMA aula sintética em que cada
   aula real vira um cabeçalho (`divisor` + `continuo`) seguido das
   suas seções, todas já abertas. `itens`: [{ conteudo, titulo, idx }].
   Não grava "Continuar lendo" (isso é por aula).
══════════════════════════════════════════════ */
export function abrirLeituraContinua(itens) {
  if (!itens?.length) return;
  playSound('click', 'resumos');
  playSound('openModal', 'resumos');

  const off = State.aulaOffset || 0;
  const pad = n => String(n).padStart(2, '0');
  const secoes = [];
  let totalSecoes = 0;

  itens.forEach(({ conteudo, titulo, idx }, n) => {
    const bruto = String(titulo ?? conteudo.aula ?? '');
    const m = bruto.match(/^Aula\s*([\d\/]+)\s*[—–-]\s*(.+)$/i);
    const numero = m ? (/^\d+$/.test(m[1]) ? pad(m[1]) : m[1]) : pad(idx + 1 + off);
    const tit = m ? m[2] : bruto;
    const reais = conteudo.secoes ?? [];
    totalSecoes += reais.length;
    secoes.push({
      divisor: true,
      titulo: `Aula ${numero} — ${tit}`,
      continuo: { n: n + 1, total: itens.length, numero, titulo: tit, secoes: reais.length, ideia: conteudo.ideia_central || '' },
    });
    secoes.push(...reais);
  });

  const aula = {
    aula: 'Leitura contínua',
    secoes,
    _continuo: { aulas: itens.length, secoes: totalSecoes },
  };

  document.body.classList.add('reader-open');

  const discLabel = document.getElementById('rm-disc-label');
  if (discLabel) discLabel.textContent = State.disciplina?.nome ?? '';
  const aulaLabel = document.getElementById('rm-aula-label');
  if (aulaLabel) aulaLabel.textContent = `${itens.length} aulas`;
  const badge = document.getElementById('rm-tipo-badge');
  if (badge) {
    badge.textContent = 'Leitura contínua';
    badge.className   = 'reader__bar-badge badge--conceito';
  }

  const body = document.getElementById('rm-body');
  if (body) body.innerHTML = _buildReaderBody(aula);

  // Sempre começa tudo aberto: descarta qualquer estado salvo de visita anterior.
  const _accordionKey = _storageKeyAccordion('__leitura_continua__');
  try { localStorage.removeItem(_accordionKey); } catch (_) {}
  _bindReaderAccordion(_accordionKey);
  buildTOC(secoes);

  document.getElementById('read-modal').classList.add('read-modal--open');
  document.body.style.overflow = 'hidden';
  document.getElementById('read-modal-panel')?.focus();

  _readerScroll?.cleanup();
  const scrollEl = document.getElementById('rm-body-wrapper');
  if (scrollEl) scrollEl.scrollTop = 0;
  _readerScroll = _initReadingScrollSystem(scrollEl);
}
