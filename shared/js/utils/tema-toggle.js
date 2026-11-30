/**
 * Botão sol/lua que acompanha o tema do site.
 * - o ícone troca sozinho quando o tema muda (Configurações ou clique);
 * - o clique alterna só esta tela, sem gravar nada (nem no Firebase).
 * Uso: import { iniciarTemaToggle } from '../shared/js/utils/tema-toggle.js';
 *      iniciarTemaToggle(document.getElementById('btn-quiz-tema'));
 */
const CSS = `
:where(.tema-toggle){display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px;padding:0;border-radius:8px;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface,rgba(255,255,255,.04));color:var(--text-2,#a8a49c);cursor:pointer;transition:color .2s,background .2s,border-color .2s}
:where(.tema-toggle):hover{color:var(--amber,#e8c97a)}
.tema-toggle,.tema-toggle.cfg-btn{width:auto;height:32px;gap:7px;padding:0 12px 0 10px;font:600 .72rem/1 'Inter','DM Sans',system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap;color:var(--text-1,#f0ede6);border-color:rgba(var(--amber-rgb,232,201,122),.45);background:rgba(var(--amber-rgb,232,201,122),.10)}
.tema-toggle:hover,.tema-toggle.cfg-btn:hover{transform:none;color:var(--text-1,#f0ede6);background:rgba(var(--amber-rgb,232,201,122),.20);border-color:rgba(var(--amber-rgb,232,201,122),.8)}
.tema-toggle svg{flex:none}
/* Escuro: tom violeta, igual ao selo da disciplina (o âmbar do claro destoava do ciano do semestre) */
html:not([data-tema="light"]) .tema-toggle,html:not([data-tema="light"]) .tema-toggle.cfg-btn{border-radius:8px;color:#dcd8ff;border-color:rgba(139,124,255,.38);background:rgba(139,124,255,.10)}
html:not([data-tema="light"]) .tema-toggle:hover,html:not([data-tema="light"]) .tema-toggle.cfg-btn:hover{color:#fff;border-color:rgba(166,153,255,.7);background:rgba(139,124,255,.20)}
html:not([data-tema="light"]) .tema-toggle .icon-moon{color:#b3a8ff}
@media (max-width:560px){.tema-toggle .tema-toggle__txt{display:none}.tema-toggle,.tema-toggle.cfg-btn{padding:0;width:32px}}
.tema-toggle .icon-sun{display:none}
.tema-toggle .icon-moon{display:inline-block}
.tema-toggle.is-light .icon-sun{display:inline-block}
.tema-toggle.is-light .icon-moon{display:none}`;

export function iniciarTemaToggle(btn) {
  if (!btn) return;
  const root = document.documentElement;
  if (!document.getElementById('tema-toggle-css')) {
    const st = document.createElement('style');
    st.id = 'tema-toggle-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  let txt = btn.querySelector('.tema-toggle__txt');
  if (!txt) { txt = document.createElement('span'); txt.className = 'tema-toggle__txt'; btn.appendChild(txt); }
  const aplicar = () => {
    const claro = root.dataset.tema === 'light';
    txt.textContent = claro ? 'Modo escuro' : 'Modo claro';
    btn.classList.toggle('is-light', claro);
    btn.setAttribute('aria-pressed', String(claro));
    btn.title = claro ? 'Mudar para modo escuro' : 'Mudar para modo claro';
    btn.setAttribute('aria-label', btn.title);
  };
  btn.addEventListener('click', () => {
    root.dataset.tema = root.dataset.tema === 'light' ? 'dark' : 'light';
  });
  new MutationObserver(aplicar).observe(root, { attributes: true, attributeFilter: ['data-tema'] });
  aplicar();
}
