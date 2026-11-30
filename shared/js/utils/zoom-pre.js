/* =============================================
   NEXUS STUDY — shared/js/utils/zoom-pre.js  (v29)
   Aplica o zoom da página ANTES da primeira pintura.
   Problema: zoom.js é módulo e só roda depois do HTML aparecer; a página
   surgia em 100% e "recuava" para o zoom da área.
   Como funciona: zoom.js grava o zoom que aplicou em
   localStorage.nexus_zoom_aplicado ({ área: valor }); este arquivo (script
   comum, no <head>, roda antes de pintar) lê esse valor e aplica na hora.
   Nenhum número de zoom fica aqui: para mudar, edite ZOOM_POR_AREA em
   zoom.js (vale a partir da próxima visita àquela área).
   O mapa rota → área abaixo precisa ser igual ao _AREA_MAP de zoom.js.
   Na primeiríssima visita (sem valor guardado) não há o que aplicar.
   ============================================= */
(function () {
  try {
    var rotas = [
      [/\/quiz\//, 'quiz'], [/\/resumo\//, 'resumos'], [/\/games?\//, 'game'],
      [/\/dashboard\//, 'perfil'], [/\/admin\//, 'inicial'], [/\/atlas\//, 'atlas']
    ];
    var area = 'inicial';
    for (var i = 0; i < rotas.length; i++) {
      if (rotas[i][0].test(location.pathname)) { area = rotas[i][1]; break; }
    }
    var c = JSON.parse(localStorage.getItem('nexus_zoom_aplicado') || 'null');
    if (c && typeof c[area] === 'number') { document.documentElement.style.zoom = c[area] + '%'; document.documentElement.style.setProperty('--nx-zoom', String(c[area] / 100)); }
  } catch (e) {}
})();
