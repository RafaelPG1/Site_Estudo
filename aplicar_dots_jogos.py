# Liga o fundo DotGrid nos jogos de entretenimento que tinham fundo de pontinhos.
# Uso (na raiz do projeto):  python aplicar_dots_jogos.py --teste   (só mostra)
#                            python aplicar_dots_jogos.py           (aplica)
import sys, pathlib
teste = '--teste' in sys.argv
raiz = pathlib.Path(__file__).resolve().parent
base = raiz / 'games' / 'jogos' / 'entretenimento'
pulados = set()
feitos = 0
for h in sorted(base.glob('*/*/*.html')):
    if h.stem in pulados: continue
    t = h.read_text(encoding='utf-8')
    if 'dot-grid.css' in t:
        print('já ok   ', h.relative_to(raiz)); continue
    prof = len(h.relative_to(raiz).parts) - 1
    up = '../' * prof
    css = f'  <link rel="stylesheet" href="{up}shared/css/utils/dot-grid.css" />\n'
    js = f'  <script type="module" src="{up}shared/js/utils/fundo-dots.js"></script>\n'
    if '</head>' not in t or '</body>' not in t:
        print('PULADO (sem head/body)', h); continue
    t = t.replace('</head>', css + '</head>', 1).replace('</body>', js + '</body>', 1)
    print('aplicado', h.relative_to(raiz))
    feitos += 1
    if not teste: h.write_text(t, encoding='utf-8')
print(f'{feitos} arquivo(s)', '(teste, nada gravado)' if teste else 'alterados')
