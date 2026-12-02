/* Troca o <select> nativo por uma lista própria (o select original continua
   existindo, escondido, guardando o valor e disparando "change"). */
export function melhorarSelect(sel) {
  if (!sel || sel.dataset.sc) return;
  sel.dataset.sc = '1';
  const wrap = document.createElement('div');
  wrap.className = 'sc';
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.classList.add('sc__nativo');
  sel.tabIndex = -1;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sc__btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  const lista = document.createElement('ul');
  lista.className = 'sc__lista';
  lista.setAttribute('role', 'listbox');
  wrap.append(btn, lista);

  const lbl = sel.id && document.querySelector(`label[for="${sel.id}"]`);
  if (lbl) btn.setAttribute('aria-label', lbl.textContent.trim());

  [...sel.options].forEach((o, i) => {
    const li = document.createElement('li');
    li.className = 'sc__op';
    li.setAttribute('role', 'option');
    li.dataset.i = i;
    li.innerHTML = '<span></span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
    li.firstChild.textContent = o.textContent;
    lista.appendChild(li);
  });

  const ops = () => [...lista.children];
  function marcar() {
    btn.textContent = sel.options[sel.selectedIndex]?.textContent || '';
    ops().forEach((li, i) => li.setAttribute('aria-selected', i === sel.selectedIndex));
  }
  function abrir(v) {
    wrap.classList.toggle('sc--aberto', v);
    btn.setAttribute('aria-expanded', v);
  }
  function escolher(i) {
    if (i !== sel.selectedIndex) {
      sel.selectedIndex = i;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    marcar(); abrir(false); btn.focus();
  }

  btn.addEventListener('click', () => abrir(!wrap.classList.contains('sc--aberto')));
  lista.addEventListener('click', e => {
    const li = e.target.closest('.sc__op');
    if (li) escolher(+li.dataset.i);
  });
  wrap.addEventListener('keydown', e => {
    const aberto = wrap.classList.contains('sc--aberto');
    if (e.key === 'Escape' && aberto) { e.stopPropagation(); abrir(false); btn.focus(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = sel.options.length;
      escolher((sel.selectedIndex + (e.key === 'ArrowDown' ? 1 : -1) + n) % n);
      abrir(true);
    }
  });
  document.addEventListener('pointerdown', e => { if (!wrap.contains(e.target)) abrir(false); });
  marcar();
}
